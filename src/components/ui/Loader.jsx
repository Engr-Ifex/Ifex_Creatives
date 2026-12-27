import React, { useEffect, useState } from "react";
import greenlogo from "../../assets/images/greenlogo.png";
import { useTheme } from "../../hooks/useTheme";
import { useLoader } from "../../hooks/useLoader";

const Loader = () => {
  const { theme } = useTheme();
  const { setLoading } = useLoader();
  const [exit, setExit] = useState(false);

  // Show the logo briefly, then play the exit animation.
  useEffect(() => {
    const timer = setTimeout(() => setExit(true), 800);
    return () => clearTimeout(timer);
  }, []);

  // Remove the loader only when its own exit animation ends, not its children's.
  const handleAnimationEnd = (event) => {
    if (event.target === event.currentTarget) setLoading(false);
  };

  return (
    <div
      onAnimationEnd={handleAnimationEnd}
      className={`
        fixed inset-0 z-[999] flex flex-col items-center justify-center
        transition-colors duration-500

        ${theme === "dark" ? "bg-black" : "bg-white"}

        ${exit ? "animate-loaderExit" : ""}
      `}
    >
      {/* Glow behind logo */}
      <div
        className={`
          absolute h-40 w-40 rounded-full blur-[80px]
          ${theme === "dark" ? "bg-[#5CBF0D]/20" : "bg-[#5CBF0D]/15"}
        `}
      />

      {/* Logo */}
      <img
        src={greenlogo}
        alt="logo"
        className="relative z-10 h-10 w-auto animate-logoPulse"
      />

      {/* Text */}
      <p
        className={`
          mt-4 text-sm animate-fadeIn
          ${theme === "dark" ? "text-white/60" : "text-black/60"}
        `}
      >
        Loading experience...
      </p>
    </div>
  );
};

export default Loader;