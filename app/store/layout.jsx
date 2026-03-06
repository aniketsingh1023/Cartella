import StoreLayout from "@/components/store/StoreLayout";

export const metadata = {
  title: "Cartella. - Store Dashboard",
  description: "Cartella. - Store Dashboard",
};

export default function RootAdminLayout({ children }) {
  return (
    <>
      <StoreLayout>{children}</StoreLayout>
    </>
  );
}
