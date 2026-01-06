import { motion } from "framer-motion";
import { FaPlane } from "react-icons/fa";
import { useEffect, useState } from "react";
import SendIcon from '@mui/icons-material/Send';
import AirplaneTrail from "./AirplaneTrail";

export default function AirplaneAnimation() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({
        x: e.clientX - 20, // center plane
        y: e.clientY - 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <motion.div
      animate={{
        x: position.x,
        y: position.y,
      }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 20,
      }}
      className="fixed top-0 left-0 z-0 text-blue-300 opacity-30 text-4xl pointer-events-none"
    >
      {/* <FaPlane /> */}
   <img src="/paper-plane.png" alt="" 
   className="h-20 w-20 "/>
   {/* <AirplaneTrail></AirplaneTrail> */}
    </motion.div>
  );
}
