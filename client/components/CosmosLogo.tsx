import { motion } from "framer-motion";

interface CosmosLogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function CosmosLogo({ className = "", size = "md" }: CosmosLogoProps) {
  const sizes = {
    sm: "h-6 w-6",
    md: "h-8 w-8", 
    lg: "h-12 w-12"
  };

  return (
    <motion.div 
      className={`relative ${sizes[size]} ${className}`}
      whileHover={{ scale: 1.1 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      {/* Outer Ring */}
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-blue-500/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Middle Ring */}
      <motion.div
        className="absolute inset-1 rounded-full border border-purple-500/40"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Inner Core */}
      <motion.div
        className="absolute inset-2 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-cyan-500"
        animate={{ 
          boxShadow: [
            "0 0 20px rgba(59, 130, 246, 0.5)",
            "0 0 30px rgba(147, 51, 234, 0.5)", 
            "0 0 20px rgba(6, 182, 212, 0.5)",
            "0 0 20px rgba(59, 130, 246, 0.5)"
          ]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Central Star */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.8, 1, 0.8]
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-1 h-1 bg-white rounded-full"></div>
      </motion.div>
      
      {/* Orbiting Particles */}
      {[0, 60, 120, 180, 240, 300].map((angle, i) => (
        <motion.div
          key={i}
          className="absolute top-1/2 left-1/2 w-0.5 h-0.5 bg-cyan-400 rounded-full"
          style={{
            transformOrigin: `0 0`,
          }}
          animate={{ 
            rotate: [angle, angle + 360],
            x: [0, Math.cos((angle * Math.PI) / 180) * (size === "lg" ? 20 : size === "md" ? 15 : 10)],
            y: [0, Math.sin((angle * Math.PI) / 180) * (size === "lg" ? 20 : size === "md" ? 15 : 10)],
          }}
          transition={{ 
            duration: 8 + i, 
            repeat: Infinity, 
            ease: "linear",
            delay: i * 0.5
          }}
        />
      ))}
    </motion.div>
  );
}
