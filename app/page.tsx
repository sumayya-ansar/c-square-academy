// app/page.jsx
"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Lightbulb, TrendingUp, Users, Calendar, Menu, X , Star,MessageCircle,BookOpen, Brain, Target  } from "lucide-react";

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <main className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 text-gray-800">
      {/* Navbar */}
     
     <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="flex justify-between items-center px-4 md:px-8 py-3 md:py-2 bg-white/90 backdrop-blur-md shadow-md fixed w-full z-50"
      >
        {/* LOGO + NAME */}
        <div className="flex items-center gap-3 ml-5">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="w-10 h-10 flex items-center justify-center bg-blue-900 text-white font-bold rounded-lg shadow"
          >
            C
          </motion.div>

          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <h1 className="text-lg md:text-3xl font-bold text-blue-900 leading-none">
              C Square
            </h1>
            <p className="text-[10px] md:text-sm text-gray-500 leading-none">
              Learning Academy
            </p>
          </motion.div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-3 md:gap-6">
          
          {/* 🔹 Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-blue-900"
          >
            {menuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>

          {/* 🔹 Desktop Menu (UNCHANGED) */}
          <div className="hidden md:flex items-center gap-6">
            <a href="https://wa.me/919400815389" target="_blank">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 bg-green-500 text-white px-6 py-2 rounded-full"
              >
                <MessageCircle size={18} />
                Chat on WhatsApp
              </motion.button>
            </a>

            <a href="/enquiry">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-blue-900 to-indigo-600 text-white px-5 py-2 rounded-full"
              >
                Enquire
              </motion.button>
            </a>
          </div>
        </div>
      </motion.nav>

      {/* 🔽 MOBILE DROPDOWN */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden fixed top-[64px] left-0 w-full bg-white/95 backdrop-blur-md shadow-lg p-5 flex flex-col gap-4 z-40"
        >
          <a
            href="https://wa.me/919400815389"
            target="_blank"
            onClick={() => setMenuOpen(false)}
          >
            <button className="w-full bg-green-500 text-white py-3 rounded-full">
              Chat on WhatsApp
            </button>
          </a>

          <a href="/enquiry" onClick={() => setMenuOpen(false)}>
            <button className="w-full bg-blue-900 text-white py-3 rounded-full">
              Enquire
            </button>
          </a>
        </motion.div>
      )}
    

      {/* Hero Section */}
       {/* HERO SECTION */}
     <motion.section
  initial={{ opacity: 0, scale: 1.02 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.8 }} className="relative flex items-center justify-center md:justify-start min-h-screen px-4 md:px-16 pt-20 md:pt-28">

  {/* Background Image */}
  <div
    className="absolute inset-0 bg-cover bg-[position:60%_center] md:bg-center bg-[url('/hero-mobile.png')] 
             md:bg-[url('/hero-desktop.png')]"
  
  ></div>

  {/* Overlay */}
  <div className="absolute inset-0 bg-black/10"></div>

  {/* CONTENT */}
<motion.div
  initial={{ y: 40, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.8, delay: 0.3 }} className="relative z-10 max-w-xl mx-auto md:mx-0 text-center md:text-left">

    {/* Heading */}
    <motion.h1
  initial={{ y: 30, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ duration: 0.6, delay: 0.4 }} className="text-3xl md:text-6xl font-bold leading-tight">

      {/* Mobile = white | Desktop = colored */}
      <span className="text-white md:text-blue-900 [text-shadow:2px_2px_0px_black] md:[text-shadow:2px_2px_0px_white] ">
        MATHS &
      </span><br />

      <span className="text-white md:text-green-900 [text-shadow:2px_2px_0px_black] md:[text-shadow:2px_2px_0px_white] ">
        SCIENCE
      </span><br />

      <span className="text-white md:text-blue-900 [text-shadow:2px_2px_0px_black]  md:[text-shadow:2px_2px_0px_black] text-lg md:text-3xl">
        FOUNDATION CLASSES
      </span>

    </motion.h1>

    {/* Subtext */}
    <p className="mt-3 text-sm md:text-xl font-semibold text-white [text-shadow:2px_2px_0px_black] md:text-yellow-300  md:[text-shadow:1px_1px_0px_black]">
      Strong Basics. Bright Futures.
     
    </p>

    {/* Features */}
    <div className="mt-4 space-y-2 flex flex-col items-center md:items-start ">
      {[
        "Concept Clarity",
        "Regular Practice",
        "Weekly Tests",
        "Personal Attention",
        "Better Results",
      ].map((item, index) => (
       <motion.p
    
    initial={{ x: -20, opacity: 0 }}
    animate={{ x: 0, opacity: 1 }}
    transition={{ delay: 0.6 + index * 0.1 }} 
    key={index} className="text-sm md:text-lg font-bold text-white  bg-black/40  inline-block px-3 py-1 rounded">
          • {item}
          
        </motion.p>
      ))}
      
    </div>

    {/* Button */}
     <div className="flex items-center gap-6">
    <Link href="/enquiry">
      <motion.button
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.5 }}
  transition={{ duration: 0.6 }}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.95 }}
  className="mt-5 bg-blue-900 text-white px-5 md:px-6 py-2.5 md:py-3 text-sm md:text-base rounded-full shadow-lg mx-auto md:mx-0 block">
        Enquire Now
      </motion.button>
    </Link>
     <a href="https://wa.me/919400815389" target="_blank">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-5 flex items-center gap-2 text-sm bg-green-500 text-white px-5 py-2.5 rounded-full lg:hidden"
              >
                <MessageCircle size={18} />
                Chat Now
              </motion.button>
            </a>
            </div>
      

  </motion.div>

</motion.section>
      {/* BOTTOM BADGES */}
      <section className="px-6 md:px-16 -mt-0 relative z-20">
  <motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
   viewport={{ once: false, amount: 0.2 }}
  transition={{ duration: 0.6 }}
  className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 grid grid-cols-2 md:grid-cols-5 gap-4 text-center">

    {[
      {
        title: "Strong Concepts",
        icon: <Lightbulb className="text-green-600" />,
        bg: "bg-green-100",
      },
      {
        title: "Better Performance",
        icon: <TrendingUp className="text-orange-500" />,
        bg: "bg-orange-100",
      },
      {
        title: "Individual Attention",
        icon: <Users className="text-blue-600" />,
        bg: "bg-blue-100",
      },
      {
        title: "Regular Tests",
        icon: <Calendar className="text-purple-600" />,
        bg: "bg-purple-100",
      },
      {
        title: "Bright Future",
        icon: <Star className="text-red-500" />,
        bg: "bg-red-100",
      },
    ].map((item, index) => (
      <motion.div
  initial={{ y: 30, opacity: 0 }}
  whileInView={{ y: 0, opacity: 1 }}
 viewport={{ once: false, amount: 0.2 }}
  transition={{ delay: index * 0.15, duration: 0.5 }}
  whileHover={{ scale: 1.08 }} key={index} className="hover:scale-105 transition duration-300">
        
        {/* Icon */}
        <div
          className={`w-12 h-12 mx-auto mb-2 flex items-center justify-center ${item.bg} rounded-xl`}
        >
          {item.icon}
        </div>

        {/* Text */}
        <p className="text-sm font-semibold leading-tight">
          {item.title.split(" ").map((word, i) => (
            <span key={i}>
              {word}
              <br />
            </span>
          ))}
        </p>

      </motion.div>
    ))}

  </motion.div>
</section>
      {/* Batches Section */}
    

<section className="px-6 md:px-16 py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100">
  
  {/* Heading */}
  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: false }}
    transition={{ duration: 0.6 }}
    className="text-3xl md:text-4xl font-bold text-center mb-14 text-blue-900"
  >
    Our Courses
  </motion.h2>

  {/* Cards */}
  <div className="grid md:grid-cols-3 gap-10">
    {[
      {
        title: "Class 1–4",
        desc: "Basic Maths & Science with fun learning",
        icon: <BookOpen size={28} />,
        color: "from-green-400 to-green-600",
      },
      {
        title: "Class 5–7",
        desc: "Strong foundation in Maths & Science",
        icon: <Brain size={28} />,
        color: "from-blue-400 to-blue-600",
      },
      {
        title: "Class 8–10",
        desc: "Concept clarity + exam preparation",
        icon: <Target size={28} />,
        color: "from-purple-400 to-purple-600",
      },
    ].map((batch, index) => (
      
      <motion.div
        key={index}
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.6, delay: index * 0.2 }}
        whileHover={{ y: -10 }}
        className="relative group bg-white/80 backdrop-blur-lg p-6 rounded-3xl shadow-lg hover:shadow-2xl transition"
      >

        {/* Glow Effect */}
        <div className={`absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-r ${batch.color} blur-xl`}></div>

        {/* Content */}
        <div className="relative z-10">

          {/* Icon */}
          <div className={`w-14 h-14 flex items-center justify-center rounded-xl mb-4 text-white bg-gradient-to-r ${batch.color}`}>
            {batch.icon}
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold mb-2 text-blue-900">
            {batch.title}
          </h3>

          {/* Description */}
          <p className="text-gray-600 mb-4">
            {batch.desc}
          </p>

          {/* CTA */}
          <motion.button
            whileHover={{ x: 5 }}
            className="text-sm text-indigo-600 font-semibold flex items-center gap-1"
          >
            Learn More →
          </motion.button>
        </div>
      </motion.div>
    ))}
  </div>
</section>
      {/* Footer */}
      <footer className="text-center py-6 bg-white border-t">
        <p className="text-gray-500">© 2026 C Square Academy</p>
      </footer>
    </main>
  );
}


