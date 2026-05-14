import Link from "next/link";
import { getPages } from "@/services";
import { StatusBadge } from "@/components/admin/Tours/ToursList";

export default async function AdminPagesPage() {
  const pages = await getPages({});

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-ocean-500">Страницы</h1>
        <Link href="/admin/pages/new" className="btn-primary">
          + Новая страница
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Название</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">URL</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Шаблон</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Статус</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Системная</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-gray-700">Действия</th>
              </tr>
            </thead>
            <tbody>
              {pages.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    Страницы ещё не созданы. Нажмите «Новая страница» чтобы добавить первую.
                  </td>
                </tr>
              ) : (
                pages.map((page) => (
                  <tr key={page.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-ocean-500">{page.title.ru}</td>
                    <td className="px-6 py-4 text-sm text-gray-400">/{page.slug}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{page.templateId || "—"}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={page.status} />
                    </td>
                    <td className="px-6 py-4">
                      {page.isSystem ? (
                        <span className="px-2 py-1 rounded bg-ocean-50 text-ocean-500 text-xs">Да</span>
                      ) : (
                        <span className="text-gray-400 text-sm">Нет</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/pages/${page.id}`}
                          className="px-3 py-1.5 rounded-lg text-sm text-ocean-500 hover:bg-ocean-50 transition-colors"
                        >
                          Редактор
                        </Link>
                        <Link
                          href={`/admin/pages/${page.id}/preview`}
                          className="px-3 py-1.5 rounded-lg text-sm text-gray-500 hover:bg-gray-100 transition-colors"
                        >
                          Превью
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
