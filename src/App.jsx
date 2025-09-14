
import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Veg from "./Veg";
import Nonveg from "./Nonveg";
import Drinks from "./Drinks";
import Snacks from "./Snacks";
import Cart from "./Cart";
import Orders from "./Orders";
import Contact from "./Contact";
import About from "./About";
import Login from "./Login";
import Signup from "./Signup";
import Header from "./Header";
import Footer from "./Footer";

function App() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* ✅ Header at top */}
      <Header />

      {/* ✅ Main Content takes available space */}
      <div style={{ flex: "1" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/Home" element={<Home />} />
          <Route path="/veg" element={<Veg />} />
          <Route path="/nonveg" element={<Nonveg />} />
          <Route path="/drinks" element={<Drinks />} />
          <Route path="/snacks" element={<Snacks />} />
          <Route path="/cart"  element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/Login" element={<Login />} />
          <Route path="/Signup" element={<Signup />} />
        </Routes>
      </div>

      {/* ✅ Footer sticks to bottom */}
      <Footer />
    </div>
  );
}

export default App;
