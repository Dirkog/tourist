import Link from "next/link";
import { getTours } from "@/services";
import { StatusBadge } from "@/components/admin/Tours/ToursList";

export default async function AdminToursPage() {
  const tours = await getTours({ status: undefined });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-ocean-500">Туры</h1>
        <Link
          href="/admin/tours/new"
          className="btn-primary"
        >
          + Новый тур
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Название</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Страна</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Цена</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Статус</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Бейджи</th>
                <th className="text-right px-6 py-4 text-sm font-semibold text-gray-700">Действия</th>
              </tr>
            </thead>
            <tbody>
              {tours.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    Туры ещё не созданы. Нажмите «Новый тур» чтобы добавить первый.
                  </td>
                </tr>
              ) : (
                tours.map((tour) => (
                  <tr key={tour.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-medium text-ocean-500">{tour.title.ru}</div>
                      <div className="text-xs text-gray-400">/{tour.slug}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{tour.country}</td>
                    <td className="px-6 py-4 text-sm font-medium">
                      {tour.price.toLocaleString("ru-RU")} {tour.currency}
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={tour.status} />
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-1">
                        {tour.isHot && <span className="px-2 py-0.5 rounded bg-coral-500 text-white text-xs">HOT</span>}
                        {tour.isNew && <span className="px-2 py-0.5 rounded bg-turquoise-500 text-white text-xs">NEW</span>}
                        {tour.isPremium && <span className="px-2 py-0.5 rounded bg-ocean-500 text-white text-xs">VIP</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/admin/tours/${tour.id}`}
                          className="px-3 py-1.5 rounded-lg text-sm text-ocean-500 hover:bg-ocean-50 transition-colors"
                        >
                          Редактировать
                        </Link>
                        <Link
                          href={`/admin/tours/${tour.id}/preview`}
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
