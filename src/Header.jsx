// import { Link, useNavigate } from "react-router-dom";
// import { useCart } from "./CartContext";
// import "animate.css";
// import "./Home.css";
// import React, { useState } from "react";

// function Header() {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const { cart } = useCart();
//   const navigate = useNavigate();

//   const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

//   return (
//     <header className="header bg-gradient-to-r from-green-600 to-lime-500 shadow-lg text-white flex items-center justify-between px-6 py-3 relative">
//       {/* Left - Logo */}
//       <div className="logo text-2xl font-extrabold tracking-wide drop-shadow-lg text-yellow-300">
//         🍴 Abhi Ruchulu
//       </div>

//       {/* Middle - Navigation */}
//       <nav
//         className={`nav-links md:flex gap-6 items-center font-bold transition-all duration-500 
//         ${menuOpen ? "flex flex-col absolute top-14 left-0 w-full bg-green-800 py-4 z-20" : "hidden md:flex"}`}
//       >
//         <Link to="/" className="hover:text-yellow-300 transition">🏠 Home</Link>
//         <Link to="/veg" className="hover:text-yellow-300 transition">🥗 Veg</Link>
//         <Link to="/nonveg" className="hover:text-yellow-300 transition">🍗 Non-Veg</Link>
//         <Link to="/drinks" className="hover:text-yellow-300 transition">🥤 Drinks</Link>
//         <Link to="/snacks" className="hover:text-yellow-300 transition">🍟 Snacks</Link>

//         {/* Cart */}
//         <Link
//           to="/cart"
//           className="relative hover:text-yellow-300 transition flex items-center"
//         >
//           🛒 Cart
//           {totalItems > 0 && (
//             <span
//               key={totalItems}
//               className="badge animate__animated animate__bounceIn absolute -top-3 -right-5 bg-yellow-400 text-white rounded-full px-2 py-1 text-xs font-bold shadow-md"
//             >
//               {totalItems}
//             </span>
//           )}
//         </Link>

//         <Link to="/orders" className="hover:text-yellow-300 transition">📦 Orders</Link>
//         <Link to="/contact" className="hover:text-yellow-300 transition">📞 Contact</Link>
//         <Link to="/about" className="hover:text-yellow-300 transition">ℹ️ About</Link>
//       </nav>

//       {/* Right - Search + Login (hidden on mobile) */}
//       <div className="hidden md:flex items-center gap-3">
//         <input
//           type="text"
//           placeholder="Search..."
//           className="px-3 py-1 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-inner"
//         />
//         <button
//           onClick={() => navigate("/login")}
//           className="bg-yellow-400 text-black font-semibold px-4 py-1 rounded-full shadow hover:bg-yellow-500 transition"
//         >
//           🔐 Login
//         </button>
//       </div>
//       <Link to="/Signup" className="hidden md:block ml-4 bg-yellow-400 text-black font-semibold px-4 py-1 rounded-full shadow hover:bg-yellow-500 transition">
//           📝 Signup
//         </Link> 

//       {/* Hamburger Button (only mobile) */}
//       <button
//         className="md:hidden text-2xl focus:outline-none"
//         onClick={() => setMenuOpen(!menuOpen)}
//       >
//         {menuOpen ? "✖" : "☰"}
//       </button>
//     </header>
//   );
// }

// export default Header;
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext";
import "animate.css";
import "./Header.css";
import React from "react";

function Header() {
  const { cart } = useCart();
  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className="header bg-gradient-to-r from-green-600 to-lime-500 shadow-lg text-white flex items-center justify-between px-6 py-3 relative">
      {/* Left - Logo */}
      <div className="logo text-2xl font-extrabold tracking-wide drop-shadow-lg text-yellow-300">
        🍴 Abhi Ruchulu
      </div>

      {/* Middle - Navigation (always visible) */}
      <nav className="nav-links flex gap-6 items-center font-bold">
        <Link to="/" className="hover:text-yellow-300 transition">🏠 Home</Link>
        <Link to="/veg" className="hover:text-yellow-300 transition">🥗 Veg</Link>
        <Link to="/nonveg" className="hover:text-yellow-300 transition">🍗 Non-Veg</Link>
        <Link to="/drinks" className="hover:text-yellow-300 transition">🥤 Drinks</Link>
        <Link to="/snacks" className="hover:text-yellow-300 transition">🍟 Snacks</Link>

        {/* Cart */}
        <Link
          to="/cart"
          className="relative hover:text-yellow-300 transition flex items-center"
        >
          🛒 Cart
          {totalItems > 0 && (
            <span
              key={totalItems}
              className="badge animate__animated animate__bounceIn absolute -top-3 -right-5 bg-yellow-400 text-white rounded-full px-2 py-1 text-xs font-bold shadow-md"
            >
              {totalItems}
            </span>
          )}
        </Link>

        <Link to="/orders" className="hover:text-yellow-300 transition">📦 Orders</Link>
        <Link to="/contact" className="hover:text-yellow-300 transition">📞 Contact</Link>
        <Link to="/about" className="hover:text-yellow-300 transition">ℹ️ About</Link>
      </nav>

      {/* Right - Search + Login */}
      <div className="flex items-center gap-3">
        <input
          type="text"
          placeholder="Search..."
          className="px-3 py-1 rounded-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-400 shadow-inner"
        />
        <button
          onClick={() => navigate("/login")}
          className="bg-yellow-400 text-black font-semibold px-4 py-1 rounded-full shadow hover:bg-yellow-500 transition"
        >
          🔐 Login
        </button>
        <button
          onClick={() => navigate("/Signup")}
          className="bg-yellow-400 text-black font-semibold px-4 py-1 rounded-full shadow hover:bg-yellow-500 transition"
        >
          📝 Signup
        </button>
      </div>
    </header>
  );
}

export default Header;
