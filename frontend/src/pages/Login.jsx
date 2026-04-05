import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { LockIcon, MailIcon } from "lucide-react";
import { toast } from "react-hot-toast";
import { AppContext } from "../context/AppContext";

const Login = () => {

  const { navigate, loading, setLoading, axios, setUser } = useContext(AppContext);

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const { data } = await axios.post("/api/auth/login", formData);

      if (data.success) {
        setUser(true);
        toast.success(data.message);
        navigate("/");
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="py-12 flex items-center justify-center">
      <>
        <form
          onSubmit={handleSubmit}
          className="w-full sm:w-[350px] text-center bg-black border border-white/10 rounded-2xl px-8"
        >
          <h1 className="text-white text-3xl mt-10 font-medium">
            Login
          </h1>

          <p className="text-gray-400 text-sm mt-2">
            Please login to continue
          </p>

          {/* Email */}
          <div className="flex items-center w-full mt-4 bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all">
            <MailIcon className="text-white" />
            <input
              type="email"
              name="email"
              placeholder="Email id"
              className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          {/* Password */}
          <div className="flex items-center mt-4 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all">
            <LockIcon className="text-white" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="mt-4 w-full h-11 rounded-full text-white bg-orange-500 hover:bg-indigo-500 transition"
          >
            {loading ? "Loading..." : "Login"}
          </button>

          {/* Signup */}
          <p className="text-gray-400 text-sm mt-3 mb-11">
            Don't have an account?
            <Link to="/signup" className="text-indigo-500 ml-1">
              Signup
            </Link>
          </p>
        </form>

        {/* Background Effects */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <div className="absolute left-1/2 top-20 -translate-x-1/2 w-[500px] h-[250px] bg-gradient-to-tr from-indigo-800/35 to-transparent rounded-full blur-3xl" />
          <div className="absolute right-12 bottom-10 w-[300px] h-[150px] bg-gradient-to-bl from-indigo-700/35 to-transparent rounded-full blur-2xl" />
        </div>
      </>
    </div>
  );
};

export default Login;