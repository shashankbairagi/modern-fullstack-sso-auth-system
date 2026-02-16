import { useState } from "react";
import API from "../services/api";

function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post("/auth/signup", {
        email,
        password
      });

      alert("Signup Successful");
      console.log(response.data);

    } catch (error) {
      alert("Signup Failed");
      console.log(error);
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black">

    <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-10 w-96 shadow-2xl">

      <h2 className="text-3xl font-semibold text-white text-center mb-6">
        Create Account
      </h2>

      <form onSubmit={handleSignup} className="flex flex-col gap-4">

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

        <button
          type="submit"
          className="mt-4 bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition duration-300"
        >
          Register
        </button>

      </form>

    </div>

  </div>
);

}

export default Register;
