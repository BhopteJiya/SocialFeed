import { useEffect, useState } from "react";

const images = [
  "/loginpage.jpg",
  "/loginpage2.jpg",
  "/loginpage3.jpg",
"/loginpage4.jpg",
"/loginpage5.jpg",
"/loginpage6.jpg",


];

export default function LoginImageSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-h-screen overflow-hidden">
      
      {/* TEXT ON TOP */}
      <h1 className="absolute m-6 z-10
                     text-center text-lg md:text-xl font-bold
                     bg-gradient-to-r from-gray-800 via-slate-900 to-amber-800
                     bg-clip-text text-transparent">
        More than just a feed — it’s
        your space to laugh,<br />
        share, inspire, and belong
      </h1>

      {/* IMAGE */}
      <img
        src={images[current]}
        alt="Login"
        className="w-full object-cover rounded-xl
                   transition-opacity duration-700 ease-in-out"
      />
    </div>
  );
}
