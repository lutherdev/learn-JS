import React from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

export default function App() {
useGSAP(() => {
    gsap.fromTo("#green-box", {
        x: 0,
        rotation: 0,
        borderRadius: "0%"
    },
    {
        x: 250,
        repeat: -1,
        yoyo: true,
        borderRadius: "100%",
        duration: 2,
        ease: 'bounce'
    })
}, []);

return (
    <div>
      {/* This is the actual green box */}
      <div
        id="green-box"
        style={{
          width: "100px",
          height: "100px",
          backgroundColor: "green"
        }}
      ></div>
    </div>
  );
}

