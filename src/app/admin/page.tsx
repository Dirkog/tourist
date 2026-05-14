import { getDashboardStats } from "@/services";
import DashboardWidgets from "@/components/admin/Dashboard/DashboardWidgets";

export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-ocean-500">
          Дашборд
        </h1>
        <span className="text-sm text-gray-500">
          {new Date().toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" })}
        </span>
      </div>

      <DashboardWidgets stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Быстрые действия */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-xl font-playfair font-semibold text-ocean-500 mb-6">
            Быстрые действия
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <QuickActionCard
              href="/admin/tours/new"
              title="Новый тур"
              description="Создать тур с выбором шаблона"
              icon="Plane"
              color="bg-ocean-50 text-ocean-500"
            />
            <QuickActionCard
              href="/admin/articles/new"
              title="Новая статья"
              description="Написать статью в блог"
              icon="Newspaper"
              color="bg-sunset-50 text-sunset-500"
            />
            <QuickActionCard
              href="/admin/pages/new"
              title="Новая страница"
              description="Создать страницу в конструкторе"
              icon="FileText"
              color="bg-turquoise-50 text-turquoise-500"
            />
            <QuickActionCard
              href="/admin/templates"
              title="Шаблоны"
              description="Управление шаблонами оформления"
              icon="Palette"
              color="bg-coral-50 text-coral-500"
            />
          </div>
        </div>

        {/* Последние заявки */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-playfair font-semibold text-ocean-500">
              Последние заявки
            </h2>
            <a href="/admin/bookings" className="text-sm text-ocean-500 hover:underline">
              Все заявки
            </a>
          </div>
          <div className="space-y-4">
            <EmptyState text="Новых заявок пока нет" />
          </div>
        </div>
      </div>
    </div>
  );
}

function QuickActionCard({
  href,
  title,
  description,
  icon,
  color,
}: {
  href: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}) {
  return (
    <a
      href={href}
      className="group flex flex-col p-5 rounded-xl border border-gray-100 hover:border-ocean-200 hover:shadow-md transition-all duration-300"
    >
      <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center mb-3`}>
        <span className="text-lg font-bold">{icon[0]}</span>
      </div>
      <h3 className="font-semibold text-ocean-500 group-hover:text-ocean-600 transition-colors">
        {title}
      </h3>
      <p className="text-sm text-gray-500 mt-1">{description}</p>
    </a>
  );
}

function EmptyState({ text }: { text: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-gray-400">
      <svg className="w-12 h-12 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
      </svg>
      <p className="text-sm">{text}</p>
    </div>
  );
}
