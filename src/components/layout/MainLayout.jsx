import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import SideNav from "./SideNav";
import TopActions from "./TopActions";
import Footer from "./Footer";
import Loader from "../ui/Loader";
import { layouts } from "../../data/layout";
import { useLoader } from "../../hooks/useLoader";

const MainLayout = () => {
  const { loading } = useLoader();
  const { pathname } = useLocation();
  const { navItems, developerLinks, footerText } =
    layouts[pathname.split("/")[1].toLowerCase() || "home"];

  return (
    <div className="relative min-h-screen bg-black text-white light:bg-white light:text-black">
      {loading && <Loader />}
      <SideNav navItems={navItems} />
      <TopActions navItems={navItems} developerLinks={developerLinks} />

      {/* Between lg and xl the side nav sits close to the content, so keep a gutter for it. */}
      <main className="lg:max-xl:px-20">
        <Outlet />
        <Footer navItems={navItems} developerLinks={developerLinks} text={footerText} />
      </main>
    </div>
  );
};

export default MainLayout;
