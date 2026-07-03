"use client";

import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";
import type { ISourceOptions } from "@tsparticles/engine";

export default function UltimateBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const options: ISourceOptions = {
    fullScreen: { enable: false },
    fpsLimit: 144, // Keeps frame updates high for monitor refresh rates
    smooth: true,  // Maintained for frame interpolation
    background: {
      color: "transparent",
    },
    interactivity: {
      events: {
        onHover: { 
          enable: true, 
          mode: "grab" 
        },
        onClick: { 
          enable: true, 
          mode: "push" 
        }
      },
      modes: {
        grab: { 
          distance: 180, 
          links: { opacity: 0.4 } 
        },
        push: {
          quantity: 3
        }
      },
    },
    particles: {
      color: { 
        value: ["#ff0000", "#ff3300", "#ff6600", "#ffffff"] 
      },
      
      links: {
        color: "#ff0000", 
        distance: 135, // Slightly widened to account for the faster travel speed
        enable: true,
        opacity: 0.15, 
        width: 1,
        triangles: {
          enable: true, 
          opacity: 0.02
        }
      },

      // INCREASED SPEED + SMOOTH PATH PHYSICS
      move: {
        enable: true,
        // Boosted speed (Old was 0.4 - 0.9). This makes the data stream surge upward faster.
        speed: { min: 1.5, max: 2.8 }, 
        direction: "top", 
        outModes: { default: "out" },
        random: false, // Turned off pure randomness to prevent micro-stuttering
        straight: false, // Keeps the upward vector slightly curved and wavy
        
        // Attract settings simulate a soft magnetic pull between nearby nodes 
        // which dampens harsh kinetic jumps as they speed past each other.
        attract: {
          enable: true,
          rotate: {
            x: 600,
            y: 1200
          }
        },
        decay: 0, 
        vibrate: false,
        warp: false
      },

      number: {
        density: { 
          enable: true,
          width: 800,
          height: 800
        },
        value: 70, 
      },

      opacity: {
        value: { min: 0.2, max: 0.6 }, 
        animation: {
          enable: true,
          speed: 1.2, // Slightly increased twinkle cycle to match the faster physical speed
          sync: false, 
          startValue: "random"
        },
      },

      shape: { type: "circle" },
      
      size: { 
        value: { min: 1, max: 2.5 } 
      },

      shadow: {
        enable: true,
        color: "#ff3300",
        blur: 3, 
      },
    },
    detectRetina: true,
  };

  if (!init) return null;

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
      <Particles id="tsparticles" options={options} />
    </div>
  );
}