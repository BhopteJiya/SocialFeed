import { Link, useNavigate } from "react-router-dom";
import { socket } from "../socket";



export const Logout=()=>{
const navigate = useNavigate();

function logout() {

const user = JSON.parse(localStorage.getItem("user"));

  // Tell backend user is offline
  if (socket.connected) {
    socket.emit("force-logout", user.id);
    socket.disconnect();
  }

    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/logout");
  }



    return(
<div>
<button onClick={logout} className="text-red-500 font-medium hover:text-red-700">
Logout
</button>
</div>
    )}