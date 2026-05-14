import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import AdminShell from "@/components/admin/AdminLayout/AdminShell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const sessionToken = cookieStore.get("session-token")?.value;

  if (!sessionToken) {
    redirect("/admin/login");
  }

  // TODO: validate session with prisma
  // const session = await prisma.session.findUnique({ where: { token: sessionToken } });
  // if (!session || session.expiresAt < new Date()) redirect("/admin/login");

  return (
    <AdminShell>
      {children}
    </AdminShell>
  );
}
