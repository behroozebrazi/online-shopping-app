import React from "react";

import Header from "@/components/shared/header";
import Footer from "@/components/footer";
import SectionNav from "@/components/shared/sectionNav";

const links = [
  { href: "/admin/overview", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/users", label: "Users" },
];

function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="container flex-1 space-y-4 p-8 pt-6 mx-auto">
        <SectionNav links={links} />
        {children}
      </div>
      <Footer />
    </div>
  );
}

export default AdminLayout;
