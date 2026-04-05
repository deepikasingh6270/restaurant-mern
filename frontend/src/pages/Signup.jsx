import { useContext, useState } from "react"
import { Link } from "react-router-dom"
import { LockIcon, MailIcon, User, User2Icon } from "lucide-react"
import { toast } from "react-hot-toast"
import { AppContext } from "../context/AppContext"


const Signup = () => {

  const { axios,loading,setLoading,navigate } = useContext(AppContext)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const handleChange = async (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit =async (e) => {
    e.preventDefault();
    try {
      setLoading(true)
      const { data } = await axios.post("/api/auth/register", formData);
      if (data.success) {
        toast.success(data.message)
        navigate("/login")
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.response.data.message);

    }
    finally{
      setLoading(false);
    }

  }

  return (
    <div className="py-12 flex items-center justify-center">
      <>
        <form
          onSubmit={handleSubmit}
          className="w-full sm:w-87.5 text-center bg-black border border-white/10 rounded-2xl px-8">
          <h1 className="text-white text-3xl mt-10 font-medium">
            Sign up
          </h1>

          <p className="text-gray-400 text-sm mt-2">Please sign in to continue</p>


          <div className="flex items-center mt-6 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
            <User2Icon className="text-white" />
            <input type="text" name="name" placeholder="Name" className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none " value={formData.name} onChange={handleChange} required />
          </div>


          <div className="flex items-center w-full mt-4 bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
            <MailIcon className="text-white" />
            <input type="email" name="email" placeholder="Email id" className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none " value={formData.email} onChange={handleChange} required />
          </div>

          <div className=" flex items-center mt-4 w-full bg-white/5 ring-2 ring-white/10 focus-within:ring-indigo-500/60 h-12 rounded-full overflow-hidden pl-6 gap-2 transition-all ">
            <LockIcon className="text-white" />
            <input type="password" name="password" placeholder="Password" className="w-full bg-transparent text-white placeholder-white/60 border-none outline-none" value={formData.password} onChange={handleChange} required />
          </div>



          <button type="submit" className="mt-2 w-full h-11 rounded-full text-white bg-orange-500 hover:bg-indigo-500 transition " >
           {loading ? "Loading...":"Register"}
          </button>

          <p onClick={() => setState(prev => prev === "login" ? "register" : "login")} className="text-gray-400 text-sm mt-3 mb-11 cursor-pointer" >
            Already have an account?
            <Link to={"/login"} className="text-indigo-500 dark:text-indigo-400" >
              Login
            </Link>
          </p>
        </form>
        {/* Soft Backdrop*/}
        <div className='fixed inset-0 -z-1 pointer-events-none'>
          <div className='absolute left-1/2 top-20 -translate-x-1/2 w-245 h-115 bg-linear-to-tr from-indigo-800/35 to-transparent rounded-full blur-3xl' />
          <div className='absolute right-12 bottom-10 w-105 h-55 bg-linear-to-bl from-indigo-700/35 to-transparent rounded-full blur-2xl' />
        </div>
      </>

    </div>

  )
}

export default Signup;