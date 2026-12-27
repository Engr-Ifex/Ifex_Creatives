import React from "react";
import { Outlet } from "react-router-dom";
import SideNav from "./SideNav";
import TopActions from "./TopActions";

const MainLayout = () => {
  return (
    <div className="relative min-h-screen bg-black text-white light:bg-white light:text-black">
      <SideNav />
      <TopActions />

      {/* Between lg and xl the side nav sits close to the content, so keep a gutter for it. */}
      <main className="lg:max-xl:px-20">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;