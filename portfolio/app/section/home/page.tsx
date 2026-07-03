"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Navbar from '../../components/nav';
import ParticleBackground from '../../components/ParticleBackground';

export default function Home() {
  // Discrete static element fade path
  const frameFade = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8, ease: "linear" } }
  };

  // Typography letter-spacing extension path
  const textExpand = {
    hidden: { opacity: 0, letterSpacing: "0rem", filter: "blur(8px)" },
    visible: { 
      opacity: 1, 
      letterSpacing: "2rem", 
      filter: "blur(0px)",
      transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.1 } 
    }
  };

  const textExpandRight = {
    hidden: { opacity: 0, letterSpacing: "0rem", filter: "blur(8px)" },
    visible: { 
      opacity: 1, 
      letterSpacing: "3rem", 
      filter: "blur(0px)",
      transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.2 } 
    }
  };

  return (
    <main style={{ position: "relative", width: "100%", height: "100vh", backgroundColor: "#000", overflow: "hidden" }}>
      
      {/* Layer 0: Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <ParticleBackground />
      </div>

      {/* Layer 1: Content */}
      <section 
        id="home"
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100vh",
          padding: "2rem",
          color: "white",
          pointerEvents: "none"
        }}
      >
        <div style={{ pointerEvents: "auto", width: "100%", height: "100%", position: "relative" }}>
          
          {/* Top-left corner text with lines */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            variants={frameFade}
            style={{
              position: "absolute",
              top: "2rem",
              left: "2rem",
              fontSize: "1.2rem",
              fontWeight: "500"
            }}
          >
            <div
              style={{
                width: "30px",
                height: "200px",
                borderTop: "2px solid white",
                borderLeft: "2px solid white",
                marginRight: "0.5rem"
              }}
            />
          </motion.div>

          {/* TRANSFORMS: Top-Left Sentence Block */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            variants={frameFade}
            style={{
              position: "absolute",
              top: "1.4rem",
              left: "2rem",
            }}
            className="font-mono"
          >
            <p className="ml-11 text-[11px] font-bold tracking-[0.25em] text-zinc-400 uppercase">
              I know what you're <span className="text-red-500 [text-shadow:0_0_8px_rgba(239,68,68,0.5)]">searching</span> for_
            </p>
          </motion.div>

          {/* Center big text - Expanding & Unblurring */}
          <motion.h1
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            variants={textExpand}
            style={{
              position: "absolute",
              top: "4rem",
              right: "2rem",
              fontSize: "15rem",
              fontWeight: "bold",
              textAlign: "left",
              lineHeight: "1.5"
            }}
          >
            <span style={{ display: "block" }}>DATA</span>
          </motion.h1>

          <motion.h1
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            variants={textExpandRight}
            style={{
              position: "absolute",
              top: "23rem",
              right: "2rem",
              fontSize: "10rem",
              fontWeight: "bold",
              textAlign: "right",
              lineHeight: ".5"
            }}
          >
            ANALYST
          </motion.h1>

          {/* Navbar System Registry */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            variants={frameFade}
            style={{
              position: "absolute",
              top: "32rem", 
              width: "100%"
            }}
          >
            <Navbar />
          </motion.div>

          {/* Bottom-right corner text with lines */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            variants={frameFade}
            style={{
              position: "absolute",
              bottom: "1.8rem",
              right: "2rem",
              fontSize: "1.2rem",
              fontWeight: "500",
              textAlign: "right"
            }}
          >
            <div
              style={{
                width: "300px",
                height: "100px",
                borderBottom: "2px solid white",
                borderRight: "2px solid white",
                marginLeft: "0.5rem"
              }}
            />
          </motion.div>

          {/* TRANSFORMS: Bottom-Right Sentence Block */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.1 }}
            variants={frameFade}
            style={{
              position: "absolute",
              bottom: "1.2rem",
              right: "2rem",
              left: "5rem",
              textAlign: "right"
            }}
            className="font-mono"
          >
            <p className="mr-80 text-[11px] font-bold tracking-[0.25em] text-zinc-500 uppercase">
              // And your satisfaction is my top <span className="text-red-500 [text-shadow:0_0_8px_rgba(239,68,68,0.5)]">priority</span>.
            </p>
          </motion.div>

        </div>
      </section>
    </main>
  );
}