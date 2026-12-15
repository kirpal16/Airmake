import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { getNavCategories } from "@/lib/categoryTree";

export default async function SiteShell({ children }) {
  const categories = await getNavCategories();

  return (
    <>
      <Navbar categories={categories} />
      <main className="flex-1">{children}</main>
      <Footer categories={categories} />
    </>
  );
}
