// src/App.jsx
import React, { useEffect, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import { socket } from "./socket";
import Layout from "./NewComponent/Layout";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Feed from "./pages/Feed";
import CreatePost from "./pages/CreatePost";
import PostDetail from "./pages/PostDetail";
import EditPost from "./pages/EditPost";
import ForgotPassword from "./pages/ForgotPassword";
import Profile from "./pages/Profile";
import LogoutPage from "./pages/LogoutPage";
import FriendsPage from "./pages/FriendsPage";
import Messages from "./pages/Messages";
import { Toaster } from "react-hot-toast";

import VideoCallModal from "./components/VideoCallModal";
import Nortification from "./NewComponent/Nortification";
import ExploreMap from "./NewComponent/ExploreMap";

function PrivateRoute({ children }) {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  //  GLOBAL CALL STATE
  const [callModalOpen, setCallModalOpen] = useState(false);
  const [isIncomingCall, setIsIncomingCall] = useState(false);
  const [incomingFrom, setIncomingFrom] = useState(null);
  const [callType, setCallType] = useState("video");

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const myId = user.id || user._id;

  //  GLOBAL SOCKET LISTENER (CALL RECEIVING)
  useEffect(() => {
    socket.on("incoming-call", ({ from, callType }) => {
      setIncomingFrom(from);
      setCallType(callType);
      setIsIncomingCall(true);
      setCallModalOpen(true);
    });

    socket.on("call-rejected", () => {
      setCallModalOpen(false);
    });

    socket.on("call-ended", () => {
      setCallModalOpen(false);
    });

    return () => {
      socket.off("incoming-call");
      socket.off("call-rejected");
      socket.off("call-ended");
    };
  }, []);

  return (
    <div className=" ">
    
     <Toaster position="top-right" />
      {/*  GLOBAL CALL MODAL (Always Mounted) */}
      <VideoCallModal
        open={callModalOpen}
        onClose={() => setCallModalOpen(false)}
        calleeId={incomingFrom}
        callerId={myId}
        incomingFrom={incomingFrom}
        callType={callType}
        isIncoming={isIncomingCall}
      />

      <div className="">
        <Routes>

  {/* PUBLIC ROUTES */}
  <Route path="/login" element={<Login />} />
  <Route path="/register" element={<Register />} />
  <Route path="/forgot" element={<ForgotPassword />} />
  <Route path="/logout" element={<LogoutPage />} />

  {/* PRIVATE ROUTES WITH LAYOUT */}
  <Route
    element={
      <PrivateRoute>
        <Layout />
      </PrivateRoute>
    }
  >
    {/* DEFAULT PAGE = FEED */}
    <Route index element={<Feed />} />

    <Route path="/feed" element={<Feed />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/messages" element={<Messages />} />
    <Route path="/nortification" element={<Nortification />} />
    <Route path="/friends" element={<FriendsPage />} />
    <Route path="/create" element={<CreatePost />} />
    <Route path="/exploremap" element={<ExploreMap />} />

    <Route path="/posts/:id" element={<PostDetail />} />
    <Route path="/posts/:id/edit" element={<EditPost />} />
  </Route>

</Routes>
      </div>
    </div>
  );
}
