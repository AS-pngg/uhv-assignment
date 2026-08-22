import { motion } from "framer-motion";

function LotusMandala() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: -8 }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: 0,
      }}
      transition={{
        duration: 1.4,
        delay: 1.25,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative mx-auto mt-8 h-32 w-32 md:h-40 md:w-40"
    >
      {/* Outer breathing glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.12, 0.22, 0.12],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 rounded-full bg-[#D9A441] blur-xl"
      />

      {/* Rotating mandala ring */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        animate={{ rotate: 360 }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        <circle
          cx="100"
          cy="100"
          r="82"
          fill="none"
          stroke="#07152B"
          strokeWidth="1"
          strokeDasharray="2 7"
          opacity="0.55"
        />

        <circle
          cx="100"
          cy="100"
          r="70"
          fill="none"
          stroke="#8B6414"
          strokeWidth="1"
          opacity="0.5"
        />

        {/* Decorative points */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
          const radians = (angle * Math.PI) / 180;
          const x = 100 + 82 * Math.cos(radians);
          const y = 100 + 82 * Math.sin(radians);

          return (
            <circle
              key={angle}
              cx={x}
              cy={y}
              r="2"
              fill="#8B6414"
            />
          );
        })}
      </motion.svg>

      {/* Lotus */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        animate={{
          y: [0, -4, 0],
          scale: [1, 1.025, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        {/* Center petal */}
        <path
          d="M100 48
             C82 70 82 98 100 125
             C118 98 118 70 100 48Z"
          fill="none"
          stroke="#07152B"
          strokeWidth="2"
        />

        {/* Left inner petal */}
        <path
          d="M100 125
             C78 111 62 90 68 68
             C88 78 99 100 100 125Z"
          fill="none"
          stroke="#07152B"
          strokeWidth="2"
        />

        {/* Right inner petal */}
        <path
          d="M100 125
             C122 111 138 90 132 68
             C112 78 101 100 100 125Z"
          fill="none"
          stroke="#07152B"
          strokeWidth="2"
        />

        {/* Outer left petal */}
        <path
          d="M100 130
             C70 128 44 112 39 86
             C68 87 91 105 100 130Z"
          fill="none"
          stroke="#8B6414"
          strokeWidth="1.5"
        />

        {/* Outer right petal */}
        <path
          d="M100 130
             C130 128 156 112 161 86
             C132 87 109 105 100 130Z"
          fill="none"
          stroke="#8B6414"
          strokeWidth="1.5"
        />

        {/* Base */}
        <path
          d="M55 132
             C78 143 122 143 145 132
             C132 151 68 151 55 132Z"
          fill="none"
          stroke="#07152B"
          strokeWidth="2"
        />

        {/* Central point */}
        <circle
          cx="100"
          cy="108"
          r="3"
          fill="#8B6414"
        />
      </motion.svg>
    </motion.div>
  );
}

export default LotusMandala;