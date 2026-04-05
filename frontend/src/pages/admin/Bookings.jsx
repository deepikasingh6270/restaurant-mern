import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import toast from 'react-hot-toast';

function Bookings() {
  const { admin, axios, loading, setLoading } = useContext(AppContext);

  const [bookings, setBookings] = useState([]);

  const fetchBookings = async () => {
    try {
      const { data } = await axios.get("/api/booking/bookings");

      console.log("Bookings from backend:", data);

      if (data.success && Array.isArray(data.bookings)) {
        setBookings(data.bookings);
      } else {
        setBookings([]);
        console.log("No bookings found:", data.message);
      }
    } catch (error) {
      console.log("Error fetching bookings:", error);
    }
  };

  const handleStatusChange = async (bookingId, newStatus) => {
    try {
      setLoading(true);

      const { data } = await axios.put(
        `/api/booking/update-status/${bookingId}`,
        { status: newStatus }
      );

      if (data.success) {
        toast.success(data.message);
        fetchBookings();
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
    if (admin) fetchBookings();
  }, [admin]);

  return (
    <div className='py-24 px-3 sm:px-6'>
      <h1 className='text-3xl font-bold text-center my-3'>All Bookings</h1>

      <div className='border border-gray-400 max-w-5xl mx-auto p-3 rounded-lg'>
        
        {/* header */}
        <div className='hidden md:grid grid-cols-6 font-semibold text-gray-700 mb-4'>
          <div>Name</div>
          <div>Phone</div>
          <div>Persons</div>
          <div>Date</div>
          <div>Time</div>
          <div>Status</div>
        </div>

        {/* bookings list */}
        <ul className='space-y-4'>
          {bookings.map((item) => (
            <li key={item._id} className='border rounded-lg p-3 md:p-2'>
              <div className='flex flex-col md:grid md:grid-cols-6 md:items-center gap-2'>
                
                <p>{item?.name || "N/A"}</p>
                <p>{item?.phone || "N/A"}</p>
                <p>{item?.persons || "N/A"}</p>
                <p>{item?.date || "N/A"}</p>
                <p>{item?.time || "N/A"}</p>

                <select
                  className='border rounded-md px-2 py-1'
                  value={item.status || "Pending"}
                  onChange={(e) =>
                    handleStatusChange(item._id, e.target.value)
                  }
                  disabled={loading}
                >
                  <option value="Pending">Pending</option>
                  <option value="Approved">Approved</option>
                  <option value="Cancelled">Cancelled</option>
                </select>

              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Bookings;