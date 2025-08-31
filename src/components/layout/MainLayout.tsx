import { Outlet } from "react-router-dom";
import TopNavigationMenu from "./TopNavigationMenu";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      <TopNavigationMenu />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;