
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "./Sidebar";
import { useState } from "react";

export default function Layout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);


  return (
   <div className=" ">
      <div className="bg"></div>
  <div className="bg bg2"></div>
  <div className="bg bg3"></div>


  {/* NAVBAR */}
  <Navbar onMenuClick={() => setSidebarOpen(true)} />

  <div className="flex">

  {/* SIDEBAR */}
  <aside className="hidden md:block w-64 fixed top-12 left-0 h-[calc(100vh-4rem)] bg-white border-r z-40">
    <Sidebar />
  </aside>

  {/* MAIN CONTENT */}
  <main className="flex-1 p-4 md:ml-64">
    <Outlet />
  </main>

</div>

</div>

  );
}
