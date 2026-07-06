import React, { useState } from "react";

const ImageHover = ({
  src, // Default image URL
  hoverSrc, // Image URL to show on hover
  alt = "Image",
  className = "",
  ...props
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      {...props}
    >
      {/* Static Image (Always visible) */}
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover transition-transform duration-700 ease-in-out"
        style={{
          transform: isHovered ? "scale(1.05)" : "scale(1)",
        }}
      />

      {/* Hover Image (Revealed with a clip-path "curtain" effect) */}
      <img
        src={hoverSrc}
        alt={`${alt} hover`}
        className="absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-in-out"
        style={{
          clipPath: isHovered
            ? "inset(0 0 0 0)" // Fully visible
            : "inset(0 0 0 100%)", // Completely hidden from the left
          transform: isHovered ? "scale(1.05)" : "scale(1)",
        }}
      />
    </div>
  );
};

export default ImageHover;
