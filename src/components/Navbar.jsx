import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaUserFriends, FaEnvelope } from "react-icons/fa";
import API from "../api";
import { socket } from "../socket";
import { FaBars } from "react-icons/fa";
import toast from "react-hot-toast";

export default function Navbar({onMenuClick}){
  const navigate = useNavigate();
  const [unreadTotal, setUnreadTotal] = useState(0);
  const [requestsCount, setRequestsCount] = useState(0);

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const token = localStorage.getItem("token");
  const myId = user?.id || user?._id;

  // ------------------------------
  // LOAD UNREAD COUNT FROM API
  // ------------------------------
  async function loadUnread() {
    try {
      const res = await API.get("/messages/unread-count");
      setUnreadTotal(res?.data?.unreadUsers ?? 0);
    } catch (err) {
      console.error("Unread fetch failed:", err);
    }
  }

  // ------------------------------
  // LOAD FRIEND REQUEST COUNT
  // ------------------------------
  async function loadRequests() {
    try {
      const res = await API.get("/user/me");
      setRequestsCount(res?.data?.receivedRequestsCount ?? 0);
    } catch (err) { }
  }



  // ------------------------------
  // INITIAL LOAD + SOCKET SETUP
  // ------------------------------
  useEffect(() => {
  if (!token || !myId) return;

  if (!socket.connected) {
    socket.auth = { token }; // ✅ REQUIRED
    socket.connect();
  }

  socket.emit("user-online", myId);

  socket.on("friend-request", (data) => {
    toast.success(`${data.fromUser.firstName} sent you a friend request`);

    const prev = Number(localStorage.getItem("notificationCount") || 0);
    localStorage.setItem("notificationCount", prev + 1);

    window.dispatchEvent(new Event("notification-update"));
  });

  return () => {
    socket.off("friend-request");
  };
}, [token, myId]);


  return (
    <nav className=" bg-white shadow-sm sticky top-0 z-50 w-full">
      <div className="max-w-4xl mx-auto mx-2  py-3 flex justify-between items-center">

        {/* LOGO */}
        <div className="flex items-center gap-5">
          {/* ☰ MENU ICON (MOBILE ONLY) */}
          <button
            className="md:hidden text-2xl text-gray-700"
            onClick={onMenuClick}
          >
            <FaBars />
          </button>

          {/* LOGO */}
          <Link to="/feed" className="text-2xl font-bold text-gray-800">
            <span className="text-blue-600">Social</span>Feed
          </Link>
        </div>


        <div className="flex items-center gap-6">
          {!token && (
            <>
              <Link to="/login" className="text-gray-700 hover:text-black font-medium">
                Login
              </Link>
              <Link to="/register" className="text-gray-700 hover:text-black font-medium">
                Register
              </Link>
            </>
          )}

          {token && (
            <>



              {/* PROFILE */}
              <Link to="/profile">
                <img
                  src={user?.profileImage}
                  className="w-10 h-10 rounded-full object-cover border-2 border-blue-500 shadow"
                  alt="profile"
                />
              </Link>

              {/* LOGOUT */}

            </>
          )}
        </div>
      </div>
    </nav>
  );
}
