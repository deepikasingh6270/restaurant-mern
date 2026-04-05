import React from 'react'

function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">
          Contact <span className="text-yellow-500">Us</span>
        </h1>
        <p className="text-gray-600 mt-4">
          We'd love to hear from you! Get in touch with us.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">
        
        {/* Left - Image */}
        <div>
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5"
            alt="restaurant"
            className="rounded-2xl shadow-lg w-full h-full object-cover"
          />
        </div>

        {/* Right - Contact Form */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            Send Message
          </h2>

          <form className="space-y-5">
            
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            />

            <textarea
              rows="5"
              placeholder="Your Message"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition"
            >
              Send Message
            </button>
          </form>

        </div>
      </div>

      {/* Contact Info Section */}
      <div className="max-w-6xl mx-auto mt-16 grid md:grid-cols-3 gap-8 text-center">
        
        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-yellow-500">📍 Address</h3>
          <p className="text-gray-600 mt-2">
            123 Food Street, Your City, India
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-yellow-500">📞 Phone</h3>
          <p className="text-gray-600 mt-2">
            +91 9876543210
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-lg font-semibold text-yellow-500">📧 Email</h3>
          <p className="text-gray-600 mt-2">
            contact@restaurant.com
          </p>
        </div>

      </div>

    </div>
  )
}

export default Contact