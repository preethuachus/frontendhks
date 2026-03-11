import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Component/Navbar";


import Home from "./Component/Home";
import About from "./Component/About";
import Service from "./Component/Service"
import Awareness from "./Component/Awareness";
import Booking from "./Component/Booking";
import Contact from "./Component/Contact";
import Login from "./Component/Login";
import Create from "./Component/Create";
import Payment from "./Component/Payment";
import Collection from "./Component/Collection";


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/create" element={<Create />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/service" element={<Service />} />
        <Route path="/aware" element={<Awareness />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/payment-success" element={<div>Payment Success</div>} />
        <Route path="/payment-cancel" element={<div>Payment Cancelled</div>} />
        <Route path="*" element={<div>Page not found</div>} />
      </Routes>



    </BrowserRouter>
  );
}

export default App;