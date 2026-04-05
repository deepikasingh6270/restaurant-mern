import { createContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;
axios.defaults.withCredentials = true;

import { toast } from "react-hot-toast";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);

  const [categories, setCategories] = useState([]);
  const [menus, setMenus] = useState([]);
  const [bookings, setBookings] = useState([]);

  // ✅ FIX: cart ko object banaya
  const [cart, setCart] = useState({ items: [] });

  // ✅ FIX: number hona chahiye
  const [totalPrice, setTotalPrice] = useState(0);

  // ------------------ Fetch Cart ------------------
  const fetchCartData = async () => {
    try {
      const { data } = await axios.get("api/cart/get");
      console.log("data", data);

      if (data.success) {
        // ✅ safe fallback
        setCart(data.cart || { items: [] });
      }
    } catch (error) {
      console.log(error);
    }
  };

  // ------------------ Total Price ------------------
  useEffect(() => {
    if (cart?.items?.length > 0) {
      const total = cart.items.reduce(
        (sum, item) => sum + item.menuItem.price * item.quantity,
        0
      );
      setTotalPrice(total);
    } else {
      setTotalPrice(0);
    }
  }, [cart]);

  // ✅ FIX: safe reduce
  const cartCoun =
    cart?.items?.reduce((acc, item) => acc + item.quantity, 0) || 0;

  // ------------------ Add To Cart ------------------
  const addToCart = async (menuId) => {
    try {
      const { data } = await axios.post("/api/cart/add", {
        menuId,
        quantity: 1,
      });

      if (data.success) {
        toast.success(data.message);

        // ✅ cart refresh karo
        fetchCartData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error("Add to cart error:", error);
      toast.error("Something went wrong!");
    }
  };

  const removeFromCart =async (menuId)=>{
    try{
      const {data} = await axios.delete(`/api/cart/remove/${menuId}`);
      if(data.success){
        toast.success(data.message);
        fetchCartData();
      } else {
        toast.error(data.message);
      }

    } catch(error){
      console.error("Remove from cart error:", error);
      toast.error("Something went wrong!");


    }
  }

  // ------------------ Fetch Categories ------------------
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/category/all");
      if (data.success) setCategories(data.categories);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Fetch Menus ------------------
  const fetchMenus = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/menu/all");
      if (data.success) setMenus(data.menuItems);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Fetch Bookings ------------------
  const fetchBookings = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/booking/bookings");

      if (data.success) {
        setBookings(data.bookings);
      } else {
        setBookings([]);
      }
    } catch (error) {
      console.log("Error fetching bookings:", error);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Update Booking Status ------------------
  const updateBookingStatus = async (id, status) => {
    setLoading(true);
    try {
      const { data } = await axios.put(
        `/api/booking/update-status/${id}`,
        { status }
      );

      if (data.success) {
        fetchBookings();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log("Status update error:", error);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Delete Category ------------------
  const deleteCategory = async (id) => {
    if (!window.confirm("Delete category?")) return;

    setLoading(true);
    try {
      const { data } = await axios.delete(`/api/category/delete/${id}`);
      if (data.success) fetchCategories();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Delete Menu ------------------
  const deleteMenu = async (id) => {
    if (!window.confirm("Delete menu item?")) return;

    setLoading(true);
    try {
      const { data } = await axios.delete(`/api/menu/delete/${id}`);
      if (data.success) fetchMenus();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Auth ------------------
  const isAuth = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/auth/is-auth");

      if (data.success) {
        setUser(data.user);

        if (data.user.role === "admin") {
          setAdmin({
            name: data.user.name,
            role: data.user.role,
          });
        } else {
          setAdmin(null);
        }
      } else {
        setUser(null);
        setAdmin(null);
      }
    } catch (error) {
      console.log(error);
      setUser(null);
      setAdmin(null);
    } finally {
      setLoading(false);
    }
  };

  // ------------------ Initial Load ------------------
  useEffect(() => {
    isAuth();
    fetchCategories();
    fetchMenus();
    fetchCartData();
  }, []);

  const value = {
    navigate,
    axios,

    loading,
    setLoading,

    user,
    setUser,

    admin,
    setAdmin,

    categories,
    fetchCategories,
    deleteCategory,

    menus,
    fetchMenus,
    deleteMenu,

    bookings,
    setBookings,
    fetchBookings,
    updateBookingStatus,

    addToCart,

    cart,
    cartCoun,
    totalPrice, // ✅ useful add kiya
    removeFromCart
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;