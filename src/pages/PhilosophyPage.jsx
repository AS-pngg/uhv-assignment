import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const paths = [
  {
    id: "ancient-truth",
    era: "ANCIENT PHILOSOPHY",
    title: "Truth",
    subtitle: "Satya · Ṛta · Brahman",
    image: "/images/1.jpg",
    description:
      "How Indian philosophical traditions approached truth, reality and the nature of existence.",
  },
  {
    id: "ancient-love",
    era: "ANCIENT PHILOSOPHY",
    title: "Love",
    subtitle: "Prema · Bhakti · Karuṇā",
    image: "/images/7.avif",
    description:
      "Love beyond possession — as devotion, compassion, connection and recognition of the other.",
  },
  {
    id: "modern-truth",
    era: "MODERN PHILOSOPHY",
    title: "Truth",
    subtitle: "Reason · Existence · Perspective",
    image: "/images/8.webp",
    description:
      "Modern questions about knowledge, reality and whether truth is discovered, constructed or experienced.",
  },
  {
    id: "modern-love",
    era: "MODERN PHILOSOPHY",
    title: "Love",
    subtitle: "Freedom · Choice · Connection",
    image: "/images/9.jpg",
    description:
      "Love through the modern lens of freedom, identity, choice and human connection.",
  },
];

function PhilosophyPage() {
    const navigate = useNavigate();
  return (
    <main
      className="
        relative
    min-h-screen
    overflow-hidden
    bg-[#F8F5ED]
    bg-repeat
    px-6
    py-20
    md:px-10
    lg:px-14
  "
      style={{
        backgroundImage: "url('/images/pattern1.avif')",
        backgroundSize: "420px",
      }}
    >

      {/* ================= BACKGROUND OVERLAY ================= */}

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


      {/* ================= CONTENT ================= */}

      <div className="relative z-10 mx-auto max-w-[1500px]">

        {/* ================= HEADER ================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className="mb-12 text-center"
        >


          <h1
            className="
              mt-4
              font-display
              text-4xl
              leading-tight
              text-[#07152B]
              md:text-5xl
              lg:text-6xl
            "
          >
            Truth & Love Across Time
          </h1>

        </motion.div>


        {/* ================= FOUR CARDS ================= */}

       <div
  className="
    grid
    items-start
    gap-5
    sm:grid-cols-2
    lg:grid-cols-4
  "
>

          {paths.map((path, index) => (

            <motion.button
  key={path.id}
  onClick={() => {
  if (path.id === "ancient-truth") {
    navigate("/philosophy/ancient-truth");
  }

  if (path.id === "ancient-love") {
    navigate("/philosophy/ancient-love");
  }

  if (path.id === "modern-love") {
    navigate("/philosophy/modern-love");
  }

  if (path.id === "modern-truth") {
    navigate("/philosophy/modern-truth");
  }
}}
  initial={{
    opacity: 0,
    y: 30,
  }}
  animate={{
    opacity: 1,
    y: 0,
  }}
  transition={{
    duration: 0.7,
    delay: index * 0.12,
  }}
  whileHover={{
    y: -7,
  }}
  whileTap={{
    scale: 0.98,
  }}
  className="
    group
    relative
    min-h-[380px]
    overflow-hidden
    text-left
"
>

              {/* ================= IMAGE ================= */}

              <motion.img
                src={path.image}
                alt={`${path.era} ${path.title}`}

                className="
                  absolute
                  inset-0
                  h-full
                  w-full
                  object-cover
                "

                whileHover={{
                  scale: 1.07,
                }}

                transition={{
                  duration: 0.8,
                  ease: "easeOut",
                }}
              />


              {/* ================= OVERLAY ================= */}

              <div
                className="
                  absolute
                  inset-0
                  bg-[#07152B]/35
                  transition
                  duration-500
                  group-hover:bg-[#07152B]/50
                "
              />


              {/* ================= GRADIENT ================= */}

              <div
                className="
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-[#07152B]/95
                  via-[#07152B]/35
                  to-transparent
                "
              />


              {/* ================= INNER FRAME ================= */}

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-3
                  border
                  border-[#F8F5ED]/50
                  transition
                  duration-500
                  group-hover:border-[#E9A91A]/80
                "
              />


              {/* ================= CONTENT ================= */}

              <div
                className="
                  relative
                  flex
                  min-h-[470px]
                  flex-col
                  justify-end
                  p-6
                  md:p-7
                "
              >

                {/* NUMBER */}

                <p
                  className="
                    absolute
                    right-6
                    top-6
                    font-body
                    text-[10px]
                    tracking-[0.3em]
                    text-[#F8F5ED]/80
                  "
                >
                  0{index + 1}
                </p>


                {/* ERA */}

                <p
                  className="
                    font-body
                    text-[9px]
                    tracking-[0.25em]
                    text-[#E9A91A]
                  "
                >
                  {path.era}
                </p>


                {/* TITLE */}

                <h2
                  className="
                    mt-2
                    font-display
                    text-4xl
                    text-[#F8F5ED]
                  "
                >
                  {path.title}
                </h2>


                {/* SUBTITLE */}

                <p
                  className="
                    mt-2
                    font-display
                    text-base
                    italic
                    leading-snug
                    text-[#F8F5ED]/90
                  "
                >
                  {path.subtitle}
                </p>


                {/* DESCRIPTION */}

                <p
                  className="
                    mt-4
                    font-body
                    text-xs
                    leading-6
                    text-[#F8F5ED]/80
                  "
                >
                  {path.description}
                </p>


                {/* EXPLORE */}

                <div
                  className="
                    mt-5
                    flex
                    items-center
                    gap-3
                    font-body
                    text-[10px]
                    font-semibold
                    tracking-[0.2em]
                    text-[#F8F5ED]
                  "
                >

                  <span>
                    EXPLORE
                  </span>

                  <span
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-2
                    "
                  >
                    →
                  </span>

                </div>

              </div>

            </motion.button>

          ))}

        </div>


        {/* ================= BOTTOM THOUGHT ================= */}

        <motion.div
          initial={{
            opacity: 0,
          }}

          animate={{
            opacity: 1,
          }}

          transition={{
            duration: 1,
            delay: 1,
          }}

          className="
            mt-14
            text-center
          "
        >

          <div
            className="
              mx-auto
              mb-5
              h-px
              w-16
              bg-[#8B6414]
            "
          />

          <p
            className="
              font-display
              text-lg
              italic
              text-[#263750]
              md:text-xl
            "
          >
            The questions change.
            <br />
            The search remains.
          </p>

        </motion.div>

      </div>

    </main>
  );
}

export default PhilosophyPage;