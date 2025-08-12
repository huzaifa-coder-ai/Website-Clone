import "./App.css"
import React from 'react'
import Navbar from './NAVBAR/Navbar'
import { Route, Routes } from "react-router-dom"
import About from "./NAVBAR/About"
import Home from "./NAVBAR/Home"
import Services from "./NAVBAR/Services"
import News from "./NAVBAR/News"
import Contact from "./NAVBAR/Contact"
import Main from "./components/Main"
import Page1 from "./components/Page1"
import Page2 from "./components/Page2"
import Page3 from "./components/Page3"
import Footer from "./Footer/Footer"

const App = () => {
  return (
    <>
      <Navbar/>
      <Routes>
       
        <Route path="/" element={
          <>
            <Home/>
            <Main/>
            <Page1/>
            <Page2/>
            <Page3/>
            <Footer/>
          </>
        }/>

       
        <Route path="/services" element={<Services/>}/>
        <Route path="/news" element={<News/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      
    </>
  )
}

export default App