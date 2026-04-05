import React, { useContext, useEffect } from 'react';
import { AppContext } from '../../context/AppContext';
import { CircleX } from "lucide-react";

function Menus() {
  // 🔹 Corrected: deleteMenu function ka naam match kiya
  const { menus, fetchMenus, deleteMenu } = useContext(AppContext);

  useEffect(() => {
    fetchMenus(); // 🔹 Fetch menus on component load
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this menu item?")) return; // Confirm dialog
    try {
      await deleteMenu(id); // 🔹 Call the correct delete function from context
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  return (
    <div className='py-6 px-4'>
      <h1 className='text-3xl font-bold mb-4'>All Menus</h1>
      <div className='border border-gray-300 rounded-lg max-w-5xl mx-auto p-4 shadow-sm'>
        <div className='grid grid-cols-5 font-semibold text-gray-700 mb-2'>
          <div>Image</div>
          <div>Name</div>
          <div>Category</div>
          <div>Price</div>
          <div>Action</div>
        </div>
        <hr className='w-full mb-4 text-gray-200' />
        <ul>
          {menus && menus.length > 0 ? menus.map((item) => (
            <li key={item._id}>
              <div className='grid grid-cols-5 items-center mb-4'>
                <div>
                  <img src={item.image} alt={item.name} className='w-16 h-16 object-cover rounded' />
                </div>
                <div>{item.name}</div>
                <div>{item.category?.name}</div>
                <div>{item.price}</div>
                <div>
                  <button onClick={() => handleDelete(item._id)} className='text-red-600 hover:text-red-800'>
                    <CircleX size={22} />
                  </button>
                </div>
              </div>
              <hr />
            </li>
          )) : <p className='text-center text-gray-500'>No menus found</p>}
        </ul>
      </div>
    </div>
  );
}

export default Menus;