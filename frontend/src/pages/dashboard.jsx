import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Dashboard() {

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/");
    } else {
      API.get("/auth/validate", {
        headers: {
          token: token
        }
      })
      .then(res => {
        console.log(res.data);
      })
      .catch(() => {
        localStorage.removeItem("token");
        navigate("/");
      });
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
  <div className="min-h-screen bg-black text-white flex flex-col">

    <div className="flex justify-between items-center p-6 border-b border-gray-700">
      <h1 className="text-2xl font-semibold tracking-wide">
        Dashboard
      </h1>

      <button
        onClick={handleLogout}
        className="px-4 py-2 border border-white rounded-lg hover:bg-white hover:text-black transition duration-300"
      >
        Logout
      </button>
    </div>

    <div className="flex-1 flex items-center justify-center">
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-light tracking-widest">
          AUTHENTICATED
        </h2>
        <p className="text-gray-400">
          You are successfully logged in.
        </p>
      </div>
    </div>

  </div>
);

}

export default Dashboard;
