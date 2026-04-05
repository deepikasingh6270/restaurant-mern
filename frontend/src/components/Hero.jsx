
import { useContext } from "react";
import { AppContext } from "../context/AppContext"; 

const Hero = () => {
  const { navigate } = useContext(AppContext);
  return (
    <section className='relative h-[90vh] flex items-center justify-center bg-center bg-cover' style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1626202372726-a643f438c997?q=80&w=1408&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }}>
      {/*overlay*/}
      <div className="absolute inset-0 bg-black/60"> </div>
      {/*content*/}
      <div className="relative z-10 text-center text-white px-4">
        <h1 style={{ fontFamily: "Dancing Script, cursive" }} className="text-4xl md:text-6xl font-bold mb-4 font-mono">Welcome to Our Restaurant</h1>
        <p style={{ fontFamily: "Dancing Script, cursive" }} className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
          Experience the taste of perfection - where every bite tells a story
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button style={{ fontFamily: "Dancing Script, cursive" }} onClick={() => navigate("/menu")} className="cursor-pointer bg-orange-500 hover:bg-orange-600 text-black font-semibold px-6 py-3 rounded-full transtion-all">All Menu</button>
          <button style={{ fontFamily: "Dancing Script, cursive" }} onClick={() => navigate("/book-table")} className="cursor-pointer bg-transparent border-white hover:bg-white hover:text-black font-semibold px-6 py-3 rounded-full transtion-all">Book a Table</button>
        </div>
      </div>





    </section >
  )
}

export default Hero
