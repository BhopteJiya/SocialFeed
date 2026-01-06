import React, { useState } from "react";
import API from "../api";
import { useNavigate, Link } from "react-router-dom";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import AirplaneAnimation from "../NewComponent/AirplaneAnimation";
import Navbar from "../components/Navbar";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: "",
    password: "",
  });

  const [profileImage, setProfileImage] = useState(null);
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const data = new FormData();

      Object.keys(form).forEach((key) => {
        data.append(key, form[key]);
      });

      if (profileImage) {
        data.append("profileImage", profileImage);
      }

      await API.post("/user/register", data);

      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  }

  return (
    <>
    <Navbar></Navbar>
    <div className="relative min-h-screen overflow-hidden flex items-center justify-center px-4">

      <AirplaneAnimation />

      {/*  MAIN CARD */}
      <div className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden">

        {/*  IMAGE + FORM WRAPPER */}
        <div className="flex flex-col md:flex-row-reverse">

          {/*  IMAGE SECTION */}
          <div className="md:w-1/2 bg-blue-50 flex flex-col items-center justify-center p-6 space-y-4">
            <h1 className="text-center text-lg md:text-xl font-semibold   bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
               bg-clip-text text-transparent ">
              More than just a feed — it’s your space to laugh, share, inspire, and belong
            </h1>
            <img
              src="/loginpage.jpg"
              alt="Register"
              className="w-full max-w-sm object-contain"
              />
          </div>

          {/*  FORM SECTION */}
          <div className="md:w-1/2 p-8">
            <h1 className="text-2xl font-bold mb-5 text-center">Register</h1>

            {error && (
              <p className="text-red-500 text-sm mb-3 text-center">{error}</p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="flex gap-3">
                <TextField
                  fullWidth
                  variant="outlined"
                  label="First Name"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                  />


                <TextField
                  fullWidth
                  variant="outlined"
                  name="lastName"
                  label="Last Name"
                  value={form.lastName}
                  onChange={handleChange}
                  InputLabelProps={{ shrink: true }}
                  />
              </div>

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
                name="mobile"
                label="Mobile Number"
                value={form.mobile}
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

              {/* FILE INPUT normal hi rahega */}
           <div className="text-center text-sm"><h2 >By signing up, you agree to our Terms , Privacy Policy and Cookies Policy .

</h2></div>
              {/* MUI Button */}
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
                Register
              </Button>

            </form>


            <p className="text-center mt-4 text-sm">
              Already have an account?{" "}
              <Link to="/login" className="text-blue-600 hover:underline">
                Login here
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>

                </>
  );
}
