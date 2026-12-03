
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ExploreGigs from "./components/ExploreGigs";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <>
      <Navbar />
      <Hero onSearch={setSearchTerm} />
      <ExploreGigs searchTerm={searchTerm} />
      <HowItWorks />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
