import React, { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";
import AirplaneAnimation from "../NewComponent/AirplaneAnimation";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Navbar from "../components/Navbar";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await API.post("/user/login", form);
      localStorage.setItem("token", res.data.result.token);
      localStorage.setItem("user", JSON.stringify(res.data.result.user));
      navigate("/feed");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  }

  return (<>
 <Navbar></Navbar>
<div className="relative min-h-screen overflow-hidden flex items-center justify-center px-4">
  {/*  BACKGROUND ANIMATION */}
  <AirplaneAnimation />

  {/*  MAIN CARD */}
  <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden">

    <div className="flex flex-col md:flex-row ">

      {/*  IMAGE SECTION */}
     <div className=" relative  md:w-1/2 bg-blue-50 flex flex-col items-center justify-center p-6 space-y-4">
  <h1 className="absolute text-start text-center text-lg md:text-xl font-semibold   bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
               bg-clip-text text-transparent ">
    More than just a feed — it’s <br />your space to laugh,<br /> share, inspire, and belong
  </h1>

  <img
    src="/loginpage.jpg"
    alt="Login"
    className="w-full max-w-sm object-cover"
    />
</div>


      {/*  FORM SECTION */}
      <div className="md:w-1/2 p-8 ">

        <h1 className="text-3xl font-bold mb-6 text-gray-800 text-center">
          Welcome Back 
        </h1>

        {error && (
          <p className="text-red-500 text-sm mb-4 text-center">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

         <TextField
                         fullWidth
                         variant="outlined"
                         type="email"
                         name="email"
                         label="Email"
                         value={form.email}
                         onChange={handleChange}
                         InputLabelProps={{ shrink: true }}
                         />
         

          <TextField
                         fullWidth
                         variant="outlined"
                         type="password"
                         name="password"
                         label="Password"
                         value={form.password}
                         onChange={handleChange}
                         InputLabelProps={{ shrink: true }}
                         />

          <div className="text-right">
            <Link
              to="/forgot"
              className="text-blue-600 text-sm hover:underline"
              >
              Forgot Password?
            </Link>
          </div>
 <Button
                type="submit"
                variant="contained"
                
                fullWidth
                sx={{
                  backgroundColor: "#16a34a",
                  padding: "12px",
                  "&:hover": { backgroundColor: "#15803d" }
                }}
                >
                Login
              </Button>
        </form>

        <p className="text-center mt-6 text-sm text-gray-600">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 font-medium">
            Register here
          </Link>
        </p>

      </div>
    </div>
  </div>
</div>

                </>
  );
}
