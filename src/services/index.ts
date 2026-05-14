import { prisma } from "@/lib/db/prisma";
import {
  Tour,
  Article,
  Page,
  Template,
  Booking,
  Review,
  SiteSettings,
  TourInput,
  ArticleInput,
  PageInput,
  TemplateInput,
  BookingInput,
  ReviewInput,
  SiteSettingsInput,
  Status,
  BookingStatus,
  Locale,
} from "@/types";

// ==================== TOUR SERVICE ====================

export async function getTours(filters?: {
  country?: string;
  type?: string[];
  minPrice?: number;
  maxPrice?: number;
  duration?: number[];
  status?: Status;
  isHot?: boolean;
  lang?: Locale;
}): Promise<Tour[]> {
  const where: any = {};
  if (filters?.country) where.country = filters.country;
  if (filters?.type?.length) where.type = { hasSome: filters.type };
  if (filters?.minPrice !== undefined || filters?.maxPrice !== undefined) {
    where.price = {};
    if (filters.minPrice !== undefined) where.price.gte = filters.minPrice;
    if (filters.maxPrice !== undefined) where.price.lte = filters.maxPrice;
  }
  if (filters?.duration?.length) where.duration = { in: filters.duration };
  if (filters?.status) where.status = filters.status;
  if (filters?.isHot !== undefined) where.isHot = filters.isHot;

  const tours = await prisma.tour.findMany({
    where,
    include: { template: true, seo: true },
    orderBy: [{ isHot: "desc" }, { createdAt: "desc" }],
  });
  return tours as unknown as Tour[];
}

export async function getTourBySlug(slug: string): Promise<Tour | null> {
  const tour = await prisma.tour.findUnique({
    where: { slug },
    include: { template: true, seo: true },
  });
  return tour as unknown as Tour | null;
}

export async function createTour(data: TourInput): Promise<Tour> {
  const tour = await prisma.tour.create({
    data: {
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
    } as any,
    include: { template: true, seo: true },
  });
  return tour as unknown as Tour;
}

export async function updateTour(id: string, data: Partial<TourInput>): Promise<Tour> {
  const tour = await prisma.tour.update({
    where: { id },
    data: {
      ...data,
      startDate: data.startDate ? new Date(data.startDate) : undefined,
      endDate: data.endDate ? new Date(data.endDate) : undefined,
    } as any,
    include: { template: true, seo: true },
  });
  return tour as unknown as Tour;
}

export async function deleteTour(id: string): Promise<void> {
  await prisma.tour.delete({ where: { id } });
}

export async function duplicateTour(id: string): Promise<Tour> {
  const original = await prisma.tour.findUnique({ where: { id } });
  if (!original) throw new Error("Tour not found");
  const { id: _, slug, createdAt, updatedAt, ...rest } = original as any;
  const newSlug = `${slug}-copy-${Date.now()}`;
  const tour = await prisma.tour.create({
    data: { ...rest, slug: newSlug, status: "DRAFT" },
    include: { template: true, seo: true },
  });
  return tour as unknown as Tour;
}

// ==================== ARTICLE SERVICE ====================

export async function getArticles(filters?: {
  category?: string;
  tags?: string[];
  status?: Status;
  authorId?: string;
  lang?: Locale;
}): Promise<Article[]> {
  const where: any = {};
  if (filters?.category) where.category = filters.category;
  if (filters?.tags?.length) where.tags = { hasSome: filters.tags };
  if (filters?.status) where.status = filters.status;
  if (filters?.authorId) where.authorId = filters.authorId;

  const articles = await prisma.article.findMany({
    where,
    include: { template: true, seo: true, author: true },
    orderBy: { createdAt: "desc" },
  });
  return articles as unknown as Article[];
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { template: true, seo: true, author: true },
  });
  return article as unknown as Article | null;
}

export async function createArticle(data: ArticleInput & { authorId: string }): Promise<Article> {
  const article = await prisma.article.create({
    data: {
      ...data,
      publishedAt: data.publishedAt ? new Date(data.publishedAt) : undefined,
    } as any,
    include: { template: true, seo: true, author: true },
  });
  return article as unknown as Article;
}

export async function updateArticle(id: string, data: Partial<ArticleInput>): Promise<Article> {
  const article = await prisma.article.update({
    where: { id },
    data: {
      ...data,
      publishedAt: data.publishedAt ? new Date(data.publishedAt) : undefined,
    } as any,
    include: { template: true, seo: true, author: true },
  });
  return article as unknown as Article;
}

export async function deleteArticle(id: string): Promise<void> {
  await prisma.article.delete({ where: { id } });
}

export async function duplicateArticle(id: string): Promise<Article> {
  const original = await prisma.article.findUnique({ where: { id } });
  if (!original) throw new Error("Article not found");
  const { id: _, slug, createdAt, updatedAt, ...rest } = original as any;
  const newSlug = `${slug}-copy-${Date.now()}`;
  const article = await prisma.article.create({
    data: { ...rest, slug: newSlug, status: "DRAFT" },
    include: { template: true, seo: true, author: true },
  });
  return article as unknown as Article;
}

// ==================== PAGE SERVICE ====================

export async function getPages(filters?: { status?: Status; isSystem?: boolean }): Promise<Page[]> {
  const where: any = {};
  if (filters?.status) where.status = filters.status;
  if (filters?.isSystem !== undefined) where.isSystem = filters.isSystem;

  const pages = await prisma.page.findMany({
    where,
    include: { template: true, seo: true },
    orderBy: { createdAt: "desc" },
  });
  return pages as unknown as Page[];
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  const page = await prisma.page.findUnique({
    where: { slug },
    include: { template: true, seo: true },
  });
  return page as unknown as Page | null;
}

export async function createPage(data: PageInput): Promise<Page> {
  const page = await prisma.page.create({
    data: data as any,
    include: { template: true, seo: true },
  });
  return page as unknown as Page;
}

export async function updatePage(id: string, data: Partial<PageInput>): Promise<Page> {
  const page = await prisma.page.update({
    where: { id },
    data: data as any,
    include: { template: true, seo: true },
  });
  return page as unknown as Page;
}

export async function deletePage(id: string): Promise<void> {
  await prisma.page.delete({ where: { id } });
}

// ==================== TEMPLATE SERVICE ====================

export async function getTemplates(type?: string): Promise<Template[]> {
  const where: any = {};
  if (type) where.type = type;

  const templates = await prisma.template.findMany({
    where,
    include: { versions: true },
    orderBy: { createdAt: "desc" },
  });
  return templates as unknown as Template[];
}

export async function getTemplateById(id: string): Promise<Template | null> {
  const template = await prisma.template.findUnique({
    where: { id },
    include: { versions: true },
  });
  return template as unknown as Template | null;
}

export async function createTemplate(data: TemplateInput): Promise<Template> {
  const template = await prisma.template.create({
    data: data as any,
    include: { versions: true },
  });
  return template as unknown as Template;
}

export async function updateTemplate(id: string, data: Partial<TemplateInput>): Promise<Template> {
  const template = await prisma.template.update({
    where: { id },
    data: data as any,
    include: { versions: true },
  });
  return template as unknown as Template;
}

export async function deleteTemplate(id: string): Promise<void> {
  await prisma.template.delete({ where: { id } });
}

export async function createTemplateVersion(templateId: string, config: any, styles: any, createdBy?: string) {
  return prisma.templateVersion.create({
    data: { templateId, config, styles, createdBy },
  });
}

// ==================== BOOKING SERVICE ====================

export async function getBookings(filters?: { status?: BookingStatus; tourId?: string }): Promise<Booking[]> {
  const where: any = {};
  if (filters?.status) where.status = filters.status;
  if (filters?.tourId) where.tourId = filters.tourId;

  const bookings = await prisma.booking.findMany({
    where,
    include: { tour: true },
    orderBy: { createdAt: "desc" },
  });
  return bookings as unknown as Booking[];
}

export async function getBookingById(id: string): Promise<Booking | null> {
  const booking = await prisma.booking.findUnique({
    where: { id },
    include: { tour: true },
  });
  return booking as unknown as Booking | null;
}

export async function createBooking(data: BookingInput): Promise<Booking> {
  const booking = await prisma.booking.create({
    data: data as any,
    include: { tour: true },
  });
  return booking as unknown as Booking;
}

export async function updateBookingStatus(id: string, status: BookingStatus): Promise<Booking> {
  const booking = await prisma.booking.update({
    where: { id },
    data: { status },
    include: { tour: true },
  });
  return booking as unknown as Booking;
}

export async function deleteBooking(id: string): Promise<void> {
  await prisma.booking.delete({ where: { id } });
}

// ==================== REVIEW SERVICE ====================

export async function getReviews(filters?: { isApproved?: boolean; tourId?: string }): Promise<Review[]> {
  const where: any = {};
  if (filters?.isApproved !== undefined) where.isApproved = filters.isApproved;
  if (filters?.tourId) where.tourId = filters.tourId;

  const reviews = await prisma.review.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });
  return reviews as unknown as Review[];
}

export async function createReview(data: ReviewInput): Promise<Review> {
  const review = await prisma.review.create({ data: data as any });
  return review as unknown as Review;
}

export async function approveReview(id: string): Promise<Review> {
  const review = await prisma.review.update({
    where: { id },
    data: { isApproved: true },
  });
  return review as unknown as Review;
}

export async function rejectReview(id: string): Promise<void> {
  await prisma.review.delete({ where: { id } });
}

// ==================== SETTINGS SERVICE ====================

export async function getSiteSettings(): Promise<SiteSettings | null> {
  const settings = await prisma.siteSettings.findFirst();
  return settings as unknown as SiteSettings | null;
}

export async function createOrUpdateSiteSettings(data: SiteSettingsInput): Promise<SiteSettings> {
  const existing = await prisma.siteSettings.findFirst();
  if (existing) {
    const updated = await prisma.siteSettings.update({
      where: { id: existing.id },
      data: data as any,
    });
    return updated as unknown as SiteSettings;
  }
  const created = await prisma.siteSettings.create({ data: data as any });
  return created as unknown as SiteSettings;
}

// ==================== STATS & ANALYTICS ====================

export async function getDashboardStats() {
  const [toursCount, articlesCount, bookingsCount, reviewsCount, pendingBookings] = await Promise.all([
    prisma.tour.count(),
    prisma.article.count(),
    prisma.booking.count(),
    prisma.review.count(),
    prisma.booking.count({ where: { status: "NEW" } }),
  ]);

  return {
    tours: toursCount,
    articles: articlesCount,
    bookings: bookingsCount,
    reviews: reviewsCount,
    pendingBookings,
  };
}

export async function incrementTourViews(id: string) {
  await prisma.tour.update({
    where: { id },
    data: { views: { increment: 1 } },
  });
}

export async function incrementArticleViews(id: string) {
  await prisma.article.update({
    where: { id },
    data: { views: { increment: 1 } },
  });
}
