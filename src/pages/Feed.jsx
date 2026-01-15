import React, { useEffect, useRef, useState } from "react";
import API from "../api";
import PostCard from "../components/PostCard";
import { useScroll } from "framer-motion";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const containerRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    const res = await API.get("/posts/");
    setPosts(res.data.result);
  }

  return (
    <div className="max-w-xl mx-auto relative">
      {/* FAKE SCROLL SPACE */}
      <div
        ref={containerRef}
        className="relative"
        style={{ height: `${posts.length * 120}vh` }}
      >
        {/* STICKY STACK */}
        <div className="sticky top-24 h-[80vh] flex items-center justify-center">
          {posts.map((post, index) => (
            <PostCard
              key={post._id}
              post={post}
              refresh={loadPosts}
              index={index}
              total={posts.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
