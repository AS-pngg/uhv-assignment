import { motion } from "framer-motion";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import LotusMandala from "./components/LotusMandala";
import JourneyPage from "./pages/JourneyPage";
import PhilosophyPage from "./pages/PhilosophyPage";
import AncientLovePage from "./pages/AncientLovePage";
import AncientTruthPage from "./pages/AncientTruthPage";
import ModernTruthPage from "./pages/ModernTruthPage";
import ModernLovePage from "./pages/ModernLovePage";
import SummaryPage from "./pages/SummaryPage";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8F5ED]">

      <div className="pt-20">

        <main
          id="home"
          className="
            relative
            mx-6
            min-h-[calc(100vh-5rem)]
            overflow-hidden
            bg-cover
            bg-center
            bg-no-repeat
            md:mx-10
            lg:mx-14
          "
          style={{
            backgroundImage: "url('/images/indian-pattern.png')",
          }}
        >

          {/* Pattern overlay */}
          <motion.div
            className="absolute inset-0 bg-[#E9A91A]/10"
            animate={{
              opacity: [0.08, 0.14, 0.08],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />

          {/* Hero */}
          <div className="relative z-10 flex min-h-[calc(100vh-5rem)] items-center justify-center">

            <div className="text-center">

              {/* Small heading */}
              <motion.p
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1,
                  delay: 0.3,
                }}
                className="
                  mb-6
                  font-body
                  text-xs
                  tracking-[0.35em]
                  text-[#07152B]
                "
              >
                UNIVERSAL HUMAN VALUES
              </motion.p>

              {/* LOVE × TRUTH */}
              <div className="flex items-center justify-center overflow-hidden">

                {/* LOVE */}
                <motion.h1
                  initial={{
                    opacity: 0,
                    x: -120,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    duration: 1.2,
                    delay: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="
                    font-display
                    text-6xl
                    font-semibold
                    tracking-wide
                    text-[#07152B]
                    md:text-8xl
                  "
                >
                  LOVE
                </motion.h1>

                {/* × */}
                <motion.span
                  initial={{
                    opacity: 0,
                    scale: 0,
                    rotate: -90,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                  }}
                  transition={{
                    duration: 0.8,
                    delay: 1.3,
                    ease: "backOut",
                  }}
                  className="
                    mx-4
                    font-display
                    text-4xl
                    text-[#8B6414]
                    md:mx-7
                    md:text-6xl
                  "
                >
                  ×
                </motion.span>

                {/* TRUTH */}
                <motion.h1
                  initial={{
                    opacity: 0,
                    x: 120,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                  }}
                  transition={{
                    duration: 1.2,
                    delay: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="
                    font-display
                    text-6xl
                    font-semibold
                    tracking-wide
                    text-[#07152B]
                    md:text-8xl
                  "
                >
                  TRUTH
                </motion.h1>

              </div>

              {/* Subtitle */}
              <motion.p
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1,
                  delay: 1.6,
                }}
                className="
                  mx-auto
                  mt-6
                  max-w-2xl
                  font-display
                  text-2xl
                  text-[#07152B]
                  md:text-3xl
                "
              >
                Philosophical Foundations
                <br />
                According to Indian Philosophy
              </motion.p>

              {/* Tagline */}
              <motion.p
                initial={{
                  opacity: 0,
                }}
                animate={{
                  opacity: 1,
                }}
                transition={{
                  duration: 1,
                  delay: 2.1,
                }}
                className="
                  mt-5
                  font-body
                  text-sm
                  italic
                  tracking-wide
                  text-[#263750]
                "
              >
                A journey inward. A question of truth.
              </motion.p>

              {/* Lotus */}
              <LotusMandala />

              {/* Begin Journey */}
              <motion.button
                onClick={() => navigate("/journey")}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.8,
                  delay: 2.5,
                }}
                whileHover={{
                  scale: 1.05,
                  letterSpacing: "0.25em",
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="
                  mt-10
                  border
                  border-[#07152B]
                  px-8
                  py-3
                  font-body
                  text-xs
                  font-semibold
                  tracking-[0.2em]
                  text-[#07152B]
                  transition-colors
                  duration-300
                  hover:bg-[#07152B]
                  hover:text-[#F8F5ED]
                "
              >
                BEGIN THE JOURNEY →
              </motion.button>

            </div>

          </div>
        </main>

{/* ================================================= */}
{/* TEAM / UNIVERSAL HUMAN VALUES */}
{/* ================================================= */}

<footer
  id="about"
  className="
    relative
    mt-24
    overflow-hidden
    px-6
    py-20
    md:px-10
    lg:px-14
  "
  style={{
    backgroundImage: "url('/images/footer-bg.png')",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  {/* ================================================= */}
  {/* CONTENT */}
  {/* ================================================= */}

  <div className="relative z-10 mx-auto max-w-6xl">

    {/* CONTENT BACKDROP */}
    <div
      className="
        absolute
        inset-0
        -z-10
        bg-[#F8F5ED]/75
        backdrop-blur-[2px]
      "
    />

    {/* FOOTER HEADING */}

    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.8,
      }}
      className="mb-10 text-center"
    >

      <p
        className="
          font-display
          text-2xl
          tracking-wide
          text-[#07152B]
          md:text-3xl
        "
      >
        Universal Human Values
        <br></br>
        Group Number - 14
      </p>

      <div
        className="
          mx-auto
          mt-4
          h-px
          w-16
          bg-[#8B6414]
        "
      />

      <p
        className="
          mt-4
          font-body
          text-[10px]
          tracking-[0.3em]
          text-[#8B6414]
        "
      >
        PRESENTED BY
      </p>

    </motion.div>


    {/* ================================================= */}
    {/* TEAM MEMBERS */}
    {/* ================================================= */}

    <div
      className="
        mx-auto
        grid
        max-w-5xl
        grid-cols-1
        gap-x-12
        gap-y-5
        sm:grid-cols-2
        lg:grid-cols-4
      "
    >

      {[
        ["Aarju", "241H0320002"],
        ["Aastha Jain", "241H0320003"],
        ["Akshara Upadhyay", "241H0320019"],
        ["Ananya Singh", "241H0320026"],
        ["Anshita Yadav", "241H0320033"],
        ["Anukrati Jain", "241H0320035"],
        ["Aqsa Naaz", "241H0320042"],
        ["Ayushi Mudgal", "241H0320050"],
      ].map(([name, roll], index) => (

        <motion.div
          key={roll}
          initial={{
            opacity: 0,
            y: 15,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.5,
            delay: index * 0.05,
          }}
          whileHover={{
            y: -3,
          }}
          className="
            border-b
            border-[#07152B]/20
            pb-4
            text-center
            transition-transform
            duration-300
          "
        >

          <p
            className="
              font-body
              text-sm
              font-medium
              tracking-wide
              text-[#07152B]
            "
          >
            {name}
          </p>

          <p
            className="
              mt-1
              font-body
              text-[10px]
              tracking-[0.15em]
              text-[#263750]
            "
          >
            {roll}
          </p>

        </motion.div>

      ))}

    </div>


    {/* ================================================= */}
    {/* BOTTOM LINE */}
    {/* ================================================= */}

    <div
      className="
        mt-12
        border-t
        border-[#07152B]/20
        pt-6
        text-center
      "
    >

      <p
        className="
          font-body
          text-[10px]
          tracking-[0.25em]
          text-[#263750]
        "
      >
        LOVE × TRUTH • INDIAN PHILOSOPHY
      </p>

    </div>

  </div>

</footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        {/* Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Journey */}
        <Route
          path="/journey"
          element={<JourneyPage />}
        />

        <Route path="/philosophy" element={<PhilosophyPage />} />

        <Route
          path="/philosophy/ancient-truth"
          element={<AncientTruthPage />}
        />

        <Route
          path="/philosophy/ancient-love"
          element={<AncientLovePage />}
        />

        <Route
          path="/philosophy/modern-truth"
          element={<ModernTruthPage />}
        />

        <Route
          path="/philosophy/modern-love"
          element={<ModernLovePage />}
        />

        <Route path="/summary" element={<SummaryPage />} />
        
      </Routes>

    </BrowserRouter>
  );
}

export default App;