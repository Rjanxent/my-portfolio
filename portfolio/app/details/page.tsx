import React from 'react'
import About from "../section/about/page";
import Skills from "../section/skills/page";
import Works from "../section/works/page";
import Testi from "../section/testimonials/page";
import Resume from "../section/resume/page";
import Navbar from "../components/navbar";
import Footer from '../components/footer';


export default function Details() {
  return (
    <main>
      <Navbar/>
      <About />     
      <Skills />        
      <Testi />
      <Resume/>    
      <Footer /> 
      
      
    </main>
  )
}
