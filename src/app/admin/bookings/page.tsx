import { getBookings } from "@/services";
import { BookingStatusBadge } from "@/components/admin/Bookings/BookingsTable";

export default async function AdminBookingsPage() {
  const bookings = await getBookings({});

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-playfair font-bold text-ocean-500">Заявки</h1>
        <button className="btn-secondary">Экспорт CSV</button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Имя</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Телефон</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Email</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Тур</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Статус</th>
                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-700">Дата</th>
              </tr>
            </thead>
            <tbody>
              {bookings.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    Заявок пока нет. Они появятся, когда клиенты заполнят форму на сайте.
                  </td>
                </tr>
              ) : (
                bookings.map((booking) => (
                  <tr key={booking.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-ocean-500">{booking.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{booking.phone}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{booking.email || "—"}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{booking.tour?.title.ru || "—"}</td>
                    <td className="px-6 py-4">
                      <BookingStatusBadge status={booking.status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {new Date(booking.createdAt).toLocaleDateString("ru-RU")}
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
