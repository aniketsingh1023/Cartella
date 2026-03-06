import AdminLayout from "@/components/admin/AdminLayout";

export const metadata = {
  title: "Cartella. - Admin",
  description: "Cartella. - Admin",
};

export default function RootAdminLayout({ children }) {
  return (
    <>
      <AdminLayout>{children}</AdminLayout>
    </>
  );
}
