import React, { useContext, useState } from 'react'
import App from '../App'
import { AppContext } from '../context/AppContext'
import { Link } from "react-router-dom"
import { Calendar, LogOut, Package, ShoppingCart, UserCircle } from "lucide-react"

const Navbar = () => {
    const { navigate, user, setUser, axios, cartCoun } = useContext(AppContext);
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isProfileOpen, setIsProfileOpen] = useState(false)

    const logout = async () => {
        try {
            const { data } = await axios.post("/api/auth/logout");
            if (data.success) {
                setUser(null);
                toast.success(data.message);
                navigate("/");
            }
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <nav className='bg-cyan-50 shadow-md sticky top-0 z-50 py-3'>
            <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
                <div className='flex items-center justify-between h-16'>
                    {/*left-logo*/}
                    <div className='flex items-center space-x-8'>
                        <Link to="/" className="text-2xl font-bold text-blue-600" >
                            
                            <h1 style={{ fontFamily: "Dancing Script, cursive" }} class="text-4xl font-extrabold bg-gradient-to-r from-purple-500 to-pink-500 text-transparent bg-clip-text">
                                Zayka Zing
                            </h1>
                            
                        </Link>
                    </div>
                    {/*middle*/}

                    <div className='hidden md:flex items-center space-x-8'>
                        <Link style={{ fontFamily: "Dancing Script, cursive" }} to={"/"} className='text-gray-700 hover:text-blue-600 transition-colors font-semibold'>Home</Link>
                        <Link style={{ fontFamily: "Dancing Script, cursive" }} to={"/menu"} className='text-gray-700 hover:text-blue-600 transition-colors font-semibold'>Menus</Link>
                        <Link style={{ fontFamily: "Dancing Script, cursive" }} to={"/book-table"} className='text-gray-700 hover:text-blue-600 transition-colors font-semibold'>Book Table</Link>
                        <Link style={{ fontFamily: "Dancing Script, cursive" }} to={"/contact"} className='text-gray-700 hover:text-blue-600 transition-colors font-semibold'>Contact</Link>


                    </div>
                    {/*login profile*/}
                    <div className='flex items-center space-x-4'>
                        <button onClick={() => navigate("/Cart")} className='relative p-2 hover:gray-100 rounded-lg transition-colors'>
                            <ShoppingCart size={22} className='text-gray-700' />
                            <span className='absolute -top-1 -right-1 bg-orange-500 text-white text-space rounded-full w-5 h-5 flex items-center justify-center font-medium'>
                                {cartCoun > 0 ? cartCoun : 0}
                            </span>
                        </button>
                        {/*login logout profile*/}
                        <div className='hidden md:block'>
                            {user ? (
                                <div className='relative'>
                                    <button className='p-2 hover:bg-gray-100 rounded-lg transition-colors'

                                        onMouseEnter={() => setIsProfileOpen(true)}
                                        onMouseLeave={() => setIsProfileOpen(false)}

                                    >
                                        <UserCircle size={30} className="text-gray-700" />
                                    </button>

                                    {
                                        isProfileOpen && (
                                            <div
                                                onMouseEnter={() => setIsProfileOpen(true)}
                                                onMouseLeave={() => setIsProfileOpen(false)}
                                                className='absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-medium border border-gray-100'
                                            >
                                                <Link to={"/my-bookings"} className='flex items-center px-4 py-2 text-gray-700 hover:bg-gray-400 transition-colors'>
                                                    <Calendar size={18} className='mr-3' />
                                                    My Bookings
                                                </Link>
                                                <Link to={"/my-orders"} className='flex items-center px-4 py-2 text-gray-700 hover:bg-gray-400 transition-colors'>
                                                    <Package size={18} className='mr-3' />
                                                    My Orders
                                                </Link>
                                                <button onClick={logout} className='flex items-center px-4 py-2 text-gray-700 hover:bg-gray-400 transition-colors'>
                                                    <LogOut size={18} className='mr-3' />
                                                    Logout
                                                </button>


                                            </div>


                                        )
                                    }

                                </div>
                            ) : (
                                <button onClick={() => navigate("/login")}
                                    className='bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-700  transition-colors font-medium cursor-pointer'
                                >
                                    Login</button>
                            )}


                        </div>


                    </div>
                </div>

                {/*mobile menu */}
                {isMenuOpen && (
                    <div className='md:hidden py-4 border-gray-200'>
                        <div className='flex flex-col space-y-3'>
                            <Link to={"/"} className='text-gray-700 hover:text-blue-600 transition-colors font-semibold'>Home</Link>
                            <Link to={"/menu"} className='text-gray-700 hover:text-blue-600 transition-colors font-semibold'>Menus</Link>
                            <Link to={"/contact"} className='text-gray-700 hover:text-blue-600 transition-colors font-semibold'>Contact</Link>
                            {user ? (
                                <div className='relative'>
                                    <button className='p-2 hover:bg-gray-100 rounded-lg transition-colors'

                                        onMouseEnter={() => setIsProfileOpen(true)}
                                        onMouseLeave={() => setIsProfileOpen(false)}

                                    >
                                        <UserCircle size={30} className="text-gray-700" />
                                    </button>

                                    {
                                        isProfileOpen && (
                                            <div
                                                onMouseEnter={() => setIsProfileOpen(true)}
                                                onMouseLeave={() => setIsProfileOpen(false)}
                                                className='absolute right-0 w-48 bg-white rounded-lg shadow-medium border border-gray-100'
                                            >
                                                <Link to={"/my-bookings"} className='flex items-center px-4 py-2 text-gray-700 hover:bg-gray-400 transition-colors'>
                                                    <Calendar size={18} className='mr-3' />
                                                    My Bookings
                                                </Link>
                                                <Link to={"/my-orders"} className='flex items-center px-4 py-2 text-gray-700 hover:bg-gray-400 transition-colors'>
                                                    <Package size={18} className='mr-3' />
                                                    My Orders
                                                </Link>
                                                <button onClick={logout} className='flex items-center px-4 py-2 text-gray-700 hover:bg-gray-400 transition-colors'>
                                                    <LogOut size={18} className='mr-3' />
                                                    Logout
                                                </button>


                                            </div>


                                        )
                                    }

                                </div>
                            ) : (
                                <button onClick={() => navigate("/login")}
                                    className='bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-700  transition-colors font-medium cursor-pointer'
                                >
                                    Login</button>
                            )}

                        </div>

                    </div>

                )}
            </div>

        </nav >
    )
}

export default Navbar
