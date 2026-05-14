import Link from "next/link";
import { getArticles } from "@/services";
import { StatusBadge } from "@/components/admin/Tours/ToursList";

export default async function AdminArticlesPage() {
  const articles = await getArticles({ status: undefined });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-ocean-500">Статьи</h1>
        <Link href="/admin/articles/new" className="btn-primary">
          + Новая статья
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Заголовок</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Категория</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Автор</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Статус</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Просмотры</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-gray-700">Действия</th>
              </tr>
            </thead>
            <tbody>
              {articles.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    Статьи ещё не созданы. Нажмите «Новая статья» чтобы добавить первую.
                  </td>
                </tr>
              ) : (
                articles.map((article) => (
                  <tr key={article.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-ocean-500">{article.title.ru}</div>
                      <div className="text-xs text-gray-400">/{article.slug}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full bg-sunset-50 text-sunset-500 text-xs font-medium">
                        {article.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{article.author?.name || "—"}</td>
                    <td className="px-6 py-4">
                      <StatusBadge status={article.status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{article.views}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/articles/${article.id}`}
                          className="px-3 py-1.5 rounded-lg text-sm text-ocean-500 hover:bg-ocean-50 transition-colors"
                        >
                          Редактировать
                        </Link>
                        <Link
                          href={`/admin/articles/${article.id}/preview`}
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
