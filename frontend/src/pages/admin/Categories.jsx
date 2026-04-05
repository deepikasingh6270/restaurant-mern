import React, { useContext, useEffect } from 'react'
import { AppContext } from '../../context/AppContext'
import { CircleX } from "lucide-react"

function Categories() {
  const { categories, fetchCategories, deleteCategory } = useContext(AppContext);

  // Fetch categories on load
  useEffect(() => {
    fetchCategories();
  }, []);

  // Handle delete
  const handleDelete = async (id) => {
    try {
      await deleteCategory(id);   
      fetchCategories();          
    } catch (error) {
      console.error("Delete failed:", error);
    }
  };

  



  return (
    <div className='py-6 px-4'>
      <h1 className='text-3xl font-bold mb-4'>All Categories</h1>

      <div className='border border-gray-300 rounded-lg max-w-5xl mx-auto p-4 shadow-sm'>
        
        {/* Header */}
        <div className='grid grid-cols-3 font-semibold text-gray-700 mb-2'>
          <div>Image</div>
          <div>Name</div>
          <div>Action</div>
        </div>

        <hr className='w-full mb-4 text-gray-200' />

        {/* List */}
        <ul>
          {categories && categories.length > 0 ? (
            categories.map((item) => (
              <li key={item._id}>
                <div className='grid grid-cols-3 items-center mb-4'>
                  
                  {/* Image */}
                  <div className='flex items-center gap-2'>
                    <img
                      src={item.image}
                      alt={item.name}
                      className='w-16 h-16 object-cover rounded'
                    />
                  </div>

                  {/* Name */}
                  <p className='text-gray-800'>{item.name}</p>

                  {/* Delete Button */}
                  <button
                    className='text-red-600 hover:text-red-800 transition'
                    onClick={() => handleDelete(item._id)}
                  >
                    <CircleX size={22} />
                  </button>

                </div>

                <hr className='w-full text-gray-200' />
              </li>
            ))
          ) : (
            <p className='text-center text-gray-500'>No categories found</p>
          )}
        </ul>
      </div>
    </div>
  )
}

export default Categories