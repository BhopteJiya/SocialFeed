import React, { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";
import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate';
import ImageIcon from '@mui/icons-material/Image';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BookIcon from '@mui/icons-material/Book';

export default function CreatePost() {
  const navigate = useNavigate();
  const [caption, setCaption] = useState("");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  
  
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    try {
      const data = new FormData();
      data.append("caption", caption);

      images.forEach((file) => {
      data.append("images", file);
    });

      await API.post("/posts/create", data);

      navigate("/feed");
    } catch (err) {
      console.error(err);
      alert("Failed to create post");
    }
    setLoading(false);
  }

  return (
    <div className="w-[80%] min-h-fit mx-auto mt-10 bg-white p-6 rounded shadow">
      <h1 className="text-xl font-bold mb-4">Create Post</h1>

      <div className="mb-5 flex gap-4"> <img
            src={user.profileImage}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div>
            <h2 className="font-bold text-lg">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-xs text-gray-500">
             Posting Publically
            </p>
          </div></div>

<form id="create-post-form" onSubmit={handleSubmit} className="space-y-6">

  <div className="flex gap-4 items-stretch">

    {/* TEXTAREA BOX */}
    <div className="flex-1 min-h-[220px] ">
      <textarea
        rows={6}
        placeholder="Write something here..."
        className="w-full h-full p-4 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
        />
        <div className="text-gray-500 flex gap-3">

        <ImageIcon></ImageIcon>
        <BookIcon></BookIcon>
        <LocationOnIcon></LocationOnIcon>
        </div>
    </div>

    {/* UPLOAD BOX */}
    <label className="w-56 min-h-[220px] border-2 border-dashed border-gray-300 rounded-lg flex flex-col justify-center items-center text-gray-500 cursor-pointer hover:border-blue-500 hover:text-blue-600 transition">

      <AddPhotoAlternateIcon style={{ fontSize: 40 }} />
      <p className="text-sm mt-2 text-center">
        Drag & Drop photos <br /> or click to upload
      </p>

      <input
        type="file"
        multiple
        className="hidden"
        onChange={(e) => {
          const newFiles = Array.from(e.target.files);
          setImages((prev) => [...prev, ...newFiles]);
        }}
      />
    </label>

  </div>


</form>
  {/* SUBMIT BUTTON */}
  <div className="flex justify-end">

      <button
    disabled={loading}
    form="create-post-form"
    className="mt-10 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg  disabled:opacity-50"
    >
    {loading ? "Posting..." : "Create Post"}
  </button>
    </div>

    </div>
  );
}
