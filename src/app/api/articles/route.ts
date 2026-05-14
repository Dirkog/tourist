import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { ArticleSchema } from "@/lib/validators/schemas";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || undefined;
    const tags = searchParams.getAll("tags");
    const status = searchParams.get("status") || undefined;
    const authorId = searchParams.get("authorId") || undefined;
    const page = Number(searchParams.get("page")) || 1;
    const limit = Number(searchParams.get("limit")) || 9;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (category) where.category = category;
    if (tags.length) where.tags = { hasSome: tags };
    if (status) where.status = status;
    if (authorId) where.authorId = authorId;

    const [articles, total] = await Promise.all([
      prisma.article.findMany({
        where,
        include: { template: true, seo: true, author: true },
        orderBy: { createdAt: "desc" },
        skip,
        take: limit,
      }),
      prisma.article.count({ where }),
    ]);

    return NextResponse.json({
      data: articles,
      meta: { total, page, limit, totalPages: Math.ceil(total / limit) },
    });
  } catch (error) {
    console.error("GET /api/articles error:", error);
    return NextResponse.json({ error: "Failed to fetch articles" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = ArticleSchema.parse(body);

    // TODO: get authorId from session
    const authorId = body.authorId || "system";

    const article = await prisma.article.create({
      data: {
        ...validated,
        authorId,
        publishedAt: validated.publishedAt ? new Date(validated.publishedAt) : undefined,
      } as any,
      include: { template: true, seo: true, author: true },
    });

    return NextResponse.json({ data: article }, { status: 201 });
  } catch (error: any) {
    console.error("POST /api/articles error:", error);
    if (error.name === "ZodError") {
      return NextResponse.json({ error: "Validation failed", details: error.errors }, { status: 400 });
    }
    return NextResponse.json({ error: "Failed to create article" }, { status: 500 });
  }
}
