import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast';

function Orders() {
  const { admin, axios, loading, setLoading } = useContext(AppContext);
  

  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
     const { data } = await axios.get("/api/order/orders");
      console.log("Orders from backend:", data);
      if (data.success && Array.isArray(data.orders)) {
        setOrders(data.orders);
      } else {
        setOrders([]);
        console.log("No orders found or error:", data.error);
      }
    } catch (error) {
      console.log("Error fetching orders:", error);
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setLoading(true);
      const { data } = await axios.put(`/api/order/update-status/${orderId}`, {
        status: newStatus,
      });
      if (data.success) {
        toast.success(data.message);
        fetchOrders();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("Error updating status:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  console.log("Admin object in Orders:", admin);
  if (admin) fetchOrders();
}, [admin]);

  return (
    <div className='py-24 px-3 sm:px-6'>
      <h1 className='text-3xl font-bold text-center my-3'>All Orders</h1>
      <div className='border border-gray-400 max-w-5xl mx-auto p-3 rounded-lg'>
        {/* header */}
        <div className='hidden md:grid grid-cols-5 font-semibold text-gray-700 mb-4'>
          <div>Name</div>
          <div>Address</div>
          <div>Total Amount</div>
          <div>Payment Method</div>
          <div>Status</div>
        </div>

        {/* orders */}
        <ul className='space-y-4'>
          {orders.map((item) => (
            <li key={item._id} className='border rounded-lg p-3 md:p-2'>
              <div className='flex flex-col md:grid md:grid-cols-5 md:items-center gap-2 md:gap-0'>
                <p className='font-medium text-center md:text-left'>
                  {String(item?.user?.name || "N/A")}
                </p>
                <p className='font-medium text-center md:text-left'>
                  {String(item?.address || "N/A")}
                </p>
                <p className='text-gray-600 hidden md:block'>
                  ${String(item?.totalAmount || 0)}
                </p>
                <p className='text-gray-600 hidden md:block'>
                  {String(item?.paymentMethod || "N/A")}
                </p>
                <div className='flex justify-center md:justify-start items-center gap-2 md:gap-5 mt-2 md:mt-0'>
                  <select
                    className='border rounded-md px-3 py-2'
                    name="status"
                    value={item.status || "Pending"}
                    onChange={(e) => handleStatusChange(item._id, e.target.value)}
                    disabled={loading}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Preparing">Preparing</option>
                    <option value="Delivered">Delivered</option>
                  </select>
                </div>
              </div>

              {/* render menu items */}
              <div className='mt-3'>
                {Array.isArray(item.items) &&
                  item.items.map((menu, index) => (
                    <div
                      key={index}
                      className='flex items-center gap-3 bg-gray-50 border rounded-lg p-2 my-2'
                    >
                      <img
                        src={menu?.menuItem?.image || ""}
                        alt={String(menu?.menuItem?.name || "")}
                        className='w-16 h-16 rounded object-cover'
                      />
                      <div>
                        <p className='font-semibold'>{String(menu?.menuItem?.name || "")}</p>
                        <p className='text-sm text-gray-600'>QTY: {String(menu?.quantity || 0)}</p>
                        <p className='text-sm text-gray-600'>$: {String(menu?.menuItem?.price || 0)}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Orders;