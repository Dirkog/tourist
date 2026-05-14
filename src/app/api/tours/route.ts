import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { TourSchema } from "@/lib/validators/schemas";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const country = searchParams.get("country") || undefined;
    const type = searchParams.getAll("type");
    const minPrice = searchParams.get("minPrice") ? Number(searchParams.get("minPrice")) : undefined;
    const maxPrice = searchParams.get("maxPrice") ? Number(searchParams.get("maxPrice")) : undefined;
    const status = searchParams.get("status") || undefined;
    const isHot = searchParams.get("isHot") === "true" ? true : undefined;
    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 12;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (country) where.country = country;
    if (type.length) where.type = { hasSome: type };
    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {};
      if (minPrice !== undefined) where.price.gte = minPrice;
      if (maxPrice !== undefined) where.price.lte = maxPrice;
    }
    if (status) where.status = status;
    if (isHot !== undefined) where.isHot = isHot;

    const [tours, total] = await Promise.all([
      prisma.tour.findMany({
        where,
        include: { template: true, seo: true },
        orderBy: [{ isHot: "desc" }, { createdAt: "desc" }],
        skip,
        take: limit,
      }),
      prisma.tour.count({ where }),
    ]);

    return NextResponse.json({
      data: tours,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("GET /api/tours error:", error);
    return NextResponse.json({ error: "Failed to fetch tours" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = TourSchema.parse(body);

    const tour = await prisma.tour.create({
      data: {
        ...validated,
        startDate: validated.startDate ? new Date(validated.startDate) : undefined,
        endDate: validated.endDate ? new Date(validated.endDate) : undefined,
      } as any,
      include: { template: true, seo: true },
    });

    return NextResponse.json({ data: tour }, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/tours error:", error);
    if (error.name === "ZodError") {
      return NextResponse.json({ error: "Validation failed", details: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create tour" }, { status: 500 });
  }
}
