import { NavLink } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";
import { Logout } from "./Logout";
import { useState, useEffect } from "react";


const menuItems = [
  { name: "Home", path: "/feed" },
  { name: "Create Post", path: "/create" },
  { name: "Messages", path: "/messages" },
  { name: "Friends", path: "/friends" },
  { name: "Profile", path: "/profile" },
  { name: "Nortification", path: "/nortification" },
  { name: "ExploreMap", path: "/exploremap" },


];

export default function Sidebar({
  open,
  onClose,

}) {

  const [requestAlert, setRequestAlert] = useState(false);
  const [requestMessage, setRequestMessage] = useState("");

 
  const [notificationCount, setNotificationCount] = useState(
    Number(localStorage.getItem("notificationCount") || 0)
  );

  useEffect(() => {
    const update = () => {
      setNotificationCount(
        Number(localStorage.getItem("notificationCount") || 0)
      );
    };

    window.addEventListener("notification-update", update);
    return () => window.removeEventListener("notification-update", update);
  }, []);



  return (
    <>
      {/* OVERLAY (Mobile) */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed top-16 left-0 w-64 h-[calc(100vh-4rem)] bg-white border-r z-50
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0 md:block
        `}
      >
        {/* CLOSE BUTTON (Mobile) */}
        <button
          onClick={onClose}
          className="md:hidden absolute top-3 right-3"
        >
          <CloseIcon />
        </button>

        <nav className="w-full h-full">
          <div className="flex flex-col h-full justify-between">

            {/*  TOP MENU ITEMS */}
            <div className="p-4 flex flex-col gap-3">
              {menuItems.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `relative px-4 py-2 rounded-lg transition ${isActive
                      ? "bg-blue-100 text-blue-600 font-semibold"
                      : "text-gray-600 hover:bg-gray-100"
                    }`
                  }
                >
                  {item.name}

                  {/* 🔴 RED DOT */}
                  {item.name === "Nortification" && notificationCount > 0 && (
                    <span className="absolute top-2 right-3 w-2.5 h-2.5 bg-red-600 rounded-full"></span>
                  )}
                </NavLink>
              ))}

            </div>

            {/*  BOTTOM BUTTONS */}
            <div className="p-4 flex flex-col gap-3 mt-auto">
              <div className="bg-gray-300 text-center p-2 rounded-md">
                <Logout />
              </div>

              <button className="bg-gray-300 text-center p-2 rounded-md">
                Setting
              </button>
            </div>

          </div>
        </nav>

      </aside>
    </>
  );
}
