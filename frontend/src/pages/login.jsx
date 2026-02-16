import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", response.data);
      navigate("/dashboard");

    } catch (error) {
      alert("Login Failed");
    }
  };

  const handleRegister = async () => {
    try {
      await API.post("/auth/signup", {
        email,
        password
      });

      alert("Registered Successfully! You can now login.");

    } catch (error) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">

      <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-10 w-96 shadow-2xl">

        <h2 className="text-3xl font-semibold text-white text-center mb-6">
          Welcome !!!
        </h2>

        <div className="flex flex-col gap-4">

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            className="px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white transition"
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
            className="px-4 py-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white transition"
          />

          <div className="flex gap-4 mt-4">

            <button
              onClick={handleLogin}
              className="flex-1 bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition duration-300"
            >
              Login
            </button>

            <button
              onClick={handleRegister}
              className="flex-1 border border-white text-white py-3 rounded-lg font-semibold hover:bg-white hover:text-black transition duration-300"
            >
              Register
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;
