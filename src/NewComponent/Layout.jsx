
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "./Sidebar";
import { useState } from "react";

export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);


  return (
    <div className=" min-w-screen min-h-screen   bg-gradient-to-r from-gray-800 via-slate-900 to-amber-800">

      {/* NAVBAR */}
         <Navbar onMenuClick={() => setSidebarOpen(true)} />

      <div className="flex">

        {/* SIDEBAR (ALWAYS SAME) */}
        <aside className="hidden md:block w-64 fixed top-16 left-0 h-[calc(100vh-4rem)] bg-white border-r">
          <Sidebar />
        </aside>

        {/* PAGE CONTENT */}
        <main className="flex-1 md:ml-64 p-4">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
