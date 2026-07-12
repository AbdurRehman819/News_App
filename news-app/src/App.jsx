import React from "react";
import './App.css'
import Navbar from "./components/navbar";
import Category from "./components/Category";
import News from "./pages/News";
import Footer from "./components/Footer";
function App() {
  return (
    <div  >
      <Navbar/>
      <Category/>
      <News/>
      <Footer></Footer>
    </div>
  )

}

export default App