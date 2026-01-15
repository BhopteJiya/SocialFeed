import { motion, useTransform } from "framer-motion";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

import { FaHeart, FaRegHeart, FaCommentDots } from "react-icons/fa";
import { HiDotsVertical } from "react-icons/hi";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination } from "swiper/modules";

export default function PostCard({
  post,
  refresh,
  index,
  total,
  scrollYProgress,
}) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [liked, setLiked] = useState(post.likes.includes(user?.id));
  const [likesCount, setLikesCount] = useState(post.likes.length);

  const [menuOpen, setMenuOpen] = useState(false);
  const [likesPreview, setLikesPreview] = useState(post.lastFiveLikes || []);
  const [showLikesPopup, setShowLikesPopup] = useState(false);

  const [showLikesModal, setShowLikesModal] = useState(false);
  const [likesList, setLikesList] = useState([]);

  /* ===SCROLL-DRIVEN ANIMATION
     =============================== */
 const start = index / total;
const end = (index + 1) / total;

const y = useTransform(
  scrollYProgress,
  [start, end],
  ["0%", "-160%"]
);

const opacity = useTransform(
  scrollYProgress,
  [start, end],
  [1, 1]
);

const scale = useTransform(
  scrollYProgress,
  [start, end],
  [1, 0.95]
);


  /* ===============================
     API FUNCTIONS
     =============================== */

  async function deletePost() {
    if (!confirm("Are you sure you want to delete this post?")) return;
    try {
      await API.delete(`/posts/${post._id}`);
      refresh();
    } catch (err) {
      console.error(err);
    }
  }

  async function toggleLike(e) {
    e.stopPropagation();
    try {
      const res = await API.post(`/posts/${post._id}/like`);
      setLiked(res.data.result.liked);
      setLikesCount(res.data.result.likesCount);
      setLikesPreview(res.data.result.lastFiveLikes || []);
    } catch (err) {
      console.log(err);
    }
  }

  async function openLikesPopup() {
    try {
      const res = await API.get(`/posts/${post._id}/likes`);
      setLikesList(res.data.result);
      setShowLikesModal(true);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <motion.div
      style={{
        y,
        opacity,
        scale,
        zIndex: total - index, //  IMPORTT
        pointerEvents: "auto",
      }}
      className="
        absolute
        w-full max-w-2xl 
        bg-white rounded-xl shadow-sm border
      "
    >
      
      {/* HEADER */}
      <div className="flex items-center gap-3 p-4 relative">
        <img
          src={post.author.profileImage}
          className="w-11 h-11 rounded-full object-cover border"
        />

        <div className="flex-1">
          <p className="font-semibold text-gray-900">
            {post.author.firstName} {post.author.lastName}
          </p>
          <p className="text-xs text-gray-500">
            {new Date(post.createdAt).toLocaleDateString()}
          </p>
        </div>

        {user?.id === post.author._id && (
          <div className="relative">
            <HiDotsVertical
              className="text-2xl cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}
            />

            {menuOpen && (
              <div className="absolute right-0 top-8 bg-white shadow-lg border rounded w-28 z-20">
                <button
                  className="block w-full text-left px-3 py-2 hover:bg-gray-100 text-blue-600"
                  onClick={() => navigate(`/posts/${post._id}/edit`)}
                >
                  Edit
                </button>
                <button
                  className="block w-full text-left px-3 py-2 hover:bg-gray-100 text-red-600"
                  onClick={deletePost}
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* IMAGES */}
      {post.images.length === 1 ? (
        <div className="flex justify-center bg-black">
          <img
            src={post.images[0]}
            className="max-h-[500px] object-contain"
            onClick={() => navigate(`/posts/${post._id}`)}
          />
        </div>
      ) : (
        <Swiper modules={[Pagination]} pagination={{ clickable: true }}>
          {post.images.map((img, i) => (
            <SwiperSlide key={i}>
              <div className="flex justify-center bg-black">
                <img
                  src={img}
                  className="max-h-[500px] object-contain"
                  onClick={() => navigate(`/posts/${post._id}`)}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      {/* ACTIONS */}
      <div className="flex items-center gap-5 px-4 py-3">
        <div
          className="relative"
          onMouseEnter={() => setShowLikesPopup(true)}
          onMouseLeave={() => setShowLikesPopup(false)}
        >
          <button onClick={toggleLike}>
            {liked ? (
              <FaHeart className="text-2xl text-red-600" />
            ) : (
              <FaRegHeart className="text-2xl text-gray-700" />
            )}
          </button>

          {showLikesPopup && likesPreview.length > 0 && (
            <div className="absolute left-0 bottom-10 bg-white px-4 py-2 shadow border rounded text-sm z-20">
              {likesPreview.map((u, i) => (
                <p key={i}>{u.firstName} {u.lastName}</p>
              ))}
            </div>
          )}
        </div>

        <button onClick={() => navigate(`/posts/${post._id}`)}>
          <FaCommentDots className="text-2xl text-gray-700" />
        </button>
      </div>

      {/* LIKES COUNT */}
      <p
        className="px-4 -mt-2 font-semibold text-gray-800 cursor-pointer"
        onClick={openLikesPopup}
      >
        {likesCount} likes
      </p>

      {/* CAPTION */}
      <div className="px-4 pb-4">
        <p onClick={() => navigate(`/posts/${post._id}`)}>
          <span className="font-semibold mr-2">{post.author.firstName}</span>
          {post.caption.length > 200
            ? post.caption.slice(0, 200) + "..."
            : post.caption}
        </p>
      </div>
    </motion.div>
  
  );
}
