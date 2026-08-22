import { motion } from "framer-motion";

const journeys = [
  {
    number: "01",
    title: "Ancient Love",
    subtitle: "Love as devotion",
    description:
      "Ancient traditions often understood love through devotion, duty, compassion and the recognition of something greater than the individual self.",
    path: "/philosophy/ancient-love",
  },
  {
    number: "02",
    title: "Ancient Truth",
    subtitle: "Truth as discovery",
    description:
      "Ancient philosophy turned inward, asking what is real, what is lasting, and whether truth can be discovered through reflection and self-knowledge.",
    path: "/philosophy/ancient-truth",
  },
  {
    number: "03",
    title: "Modern Love",
    subtitle: "Love as choice",
    description:
      "Modern thought places greater emphasis on freedom, identity, vulnerability and the responsibility of choosing to remain connected without possessing another.",
    path: "/philosophy/modern-love",
  },
  {
    number: "04",
    title: "Modern Truth",
    subtitle: "Truth as questioning",
    description:
      "Modern philosophy challenges certainty itself, asking how knowledge is formed, how perception shapes reality and what makes something genuinely true.",
    path: "/philosophy/modern-truth",
  },
];

function SummaryPage() {
  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#F8F5ED]
        bg-repeat
        px-6
        py-24
        md:px-10
        lg:px-14
      "
      style={{
        backgroundImage: "url('/images/pattern1.avif')",
        backgroundSize: "420px",
      }}
    >

      {/* ================================================= */}
      {/* SOFT BACKGROUND VEIL */}
      {/* ================================================= */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          bg-[#F8F5ED]/60
        "
      />

      {/* ================================================= */}
      {/* CONTENT */}
      {/* ================================================= */}

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ================================================= */}
        {/* HERO */}
        {/* ================================================= */}

        <motion.header
          initial={{
            opacity: 0,
            y: 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
          }}
          className="mx-auto max-w-3xl text-center"
        >

          <p
            className="
              font-body
              text-[10px]
              tracking-[0.35em]
              text-[#8B6414]
            "
          >
            THE JOURNEY
          </p>

          <h1
            className="
              mt-5
              font-display
              text-5xl
              leading-tight
              text-[#07152B]
              md:text-7xl
            "
          >
            Love & Truth
          </h1>

          <p
            className="
              mt-5
              font-display
              text-xl
              italic
              text-[#8B6414]
              md:text-2xl
            "
          >
            Four perspectives. One human search.
          </p>

          <p
            className="
              mx-auto
              mt-7
              max-w-2xl
              font-body
              text-sm
              leading-8
              text-[#263750]
            "
          >
            Across centuries, human beings have returned to two
            questions that never seem to disappear: how should we
            love, and how can we know what is true?
          </p>

        </motion.header>


        {/* ================================================= */}
        {/* CENTRAL THOUGHT */}
        {/* ================================================= */}

        <motion.section
          initial={{
            opacity: 0,
            scale: 0.97,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.9,
          }}
          className="
            mx-auto
            mt-24
            max-w-4xl
            border-y
            border-[#8B6414]/30
            py-12
            text-center
          "
        >

          <p
            className="
              font-display
              text-2xl
              italic
              leading-relaxed
              text-[#07152B]
              md:text-4xl
            "
          >
            We search for truth
            <br />
            so that we may understand reality.
            <br />
            We search for love
            <br />
            so that we may understand one another.
          </p>

        </motion.section>


        {/* ================================================= */}
        {/* FOUR JOURNEYS */}
        {/* ================================================= */}

        <section className="mt-28">

          <div className="text-center">

            <p
              className="
                font-body
                text-[10px]
                tracking-[0.3em]
                text-[#8B6414]
              "
            >
              FOUR JOURNEYS
            </p>

            <h2
              className="
                mt-4
                font-display
                text-3xl
                text-[#07152B]
                md:text-4xl
              "
            >
              Four ways of asking
            </h2>

            <p
              className="
                mx-auto
                mt-4
                max-w-xl
                font-body
                text-sm
                leading-7
                text-[#263750]
              "
            >
              The meaning of love and truth changes as our
              understanding of ourselves changes.
            </p>

          </div>


          {/* JOURNEY GRID */}

          <div
            className="
              mt-14
              grid
              gap-px
              overflow-hidden
              border
              border-[#07152B]/15
              bg-[#07152B]/15
              md:grid-cols-2
            "
          >

            {journeys.map((journey, index) => (

              <motion.a
                key={journey.title}
                href={journey.path}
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
                  delay: index * 0.1,
                  duration: 0.6,
                }}
                whileHover={{
                  backgroundColor: "rgba(248,245,237,0.95)",
                }}
                className="
                  group
                  bg-[#F8F5ED]/75
                  p-8
                  backdrop-blur-sm
                  transition-all
                  duration-500
                  md:p-10
                "
              >

                <div className="flex items-start justify-between">

                  <span
                    className="
                      font-body
                      text-[9px]
                      tracking-[0.25em]
                      text-[#8B6414]
                    "
                  >
                    {journey.number}
                  </span>

                  <span
                    className="
                      text-lg
                      text-[#8B6414]
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  >
                    →
                  </span>

                </div>


                <h3
                  className="
                    mt-8
                    font-display
                    text-3xl
                    text-[#07152B]
                    transition-colors
                    duration-300
                    group-hover:text-[#8B6414]
                  "
                >
                  {journey.title}
                </h3>


                <p
                  className="
                    mt-2
                    font-display
                    text-lg
                    italic
                    text-[#8B6414]
                  "
                >
                  {journey.subtitle}
                </p>


                <p
                  className="
                    mt-5
                    font-body
                    text-sm
                    leading-7
                    text-[#263750]
                  "
                >
                  {journey.description}
                </p>


                <p
                  className="
                    mt-7
                    font-body
                    text-[9px]
                    font-semibold
                    tracking-[0.2em]
                    text-[#07152B]
                  "
                >
                  ENTER THE JOURNEY →
                </p>

              </motion.a>

            ))}

          </div>

        </section>


        {/* ================================================= */}
        {/* THE CONNECTION */}
        {/* ================================================= */}

        <motion.section
          initial={{
            opacity: 0,
            y: 25,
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
          className="mt-32"
        >

          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* TEXT */}

            <div>

              <p
                className="
                  font-body
                  text-[10px]
                  tracking-[0.3em]
                  text-[#8B6414]
                "
              >
                THE CONNECTION
              </p>

              <h2
                className="
                  mt-5
                  font-display
                  text-3xl
                  leading-tight
                  text-[#07152B]
                  md:text-5xl
                "
              >
                Perhaps love
                <br />
                and truth are
                <br />
                not separate questions.
              </h2>

              <p
                className="
                  mt-7
                  max-w-lg
                  font-body
                  text-sm
                  leading-8
                  text-[#263750]
                "
              >
                To understand truth is to question what we believe.
                To understand love is to question how we relate to
                another human being.
              </p>

              <p
                className="
                  mt-5
                  max-w-lg
                  font-body
                  text-sm
                  leading-8
                  text-[#263750]
                "
              >
                Both require something difficult: the willingness
                to look beyond ourselves.
              </p>

            </div>


            {/* VISUAL */}

            <div
              className="
                relative
                flex
                h-[360px]
                items-center
                justify-center
                overflow-hidden
                border
                border-[#07152B]/15
                bg-[#F8F5ED]/50
              "
            >

              {/* OUTER RING */}

              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 30,
                  repeat: Infinity,
                  ease: "linear",
                }}
                className="
                  absolute
                  h-64
                  w-64
                  rounded-full
                  border
                  border-dashed
                  border-[#8B6414]/35
                "
              />


              {/* LOVE */}

              <motion.div
                animate={{
                  x: [-5, 5, -5],
                  y: [0, -5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  left-[20%]
                  top-[35%]
                  flex
                  h-24
                  w-24
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#8B6414]/60
                  bg-[#F8F5ED]/90
                "
              >

                <span
                  className="
                    font-display
                    text-sm
                    text-[#07152B]
                  "
                >
                  LOVE
                </span>

              </motion.div>


              {/* TRUTH */}

              <motion.div
                animate={{
                  x: [5, -5, 5],
                  y: [0, 5, 0],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  right-[20%]
                  top-[35%]
                  flex
                  h-24
                  w-24
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#8B6414]/60
                  bg-[#F8F5ED]/90
                "
              >

                <span
                  className="
                    font-display
                    text-sm
                    text-[#07152B]
                  "
                >
                  TRUTH
                </span>

              </motion.div>


              {/* CENTER */}

              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  relative
                  z-10
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  bg-[#8B6414]/10
                  text-[#8B6414]
                "
              >
                ✦
              </motion.div>

            </div>

          </div>

        </motion.section>


        {/* ================================================= */}
        {/* FINAL REFLECTION */}
        {/* ================================================= */}

        <motion.section
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 1,
          }}
          className="
            mx-auto
            mt-32
            max-w-3xl
            pb-16
            text-center
          "
        >

          <div
            className="
              mx-auto
              mb-8
              h-px
              w-16
              bg-[#8B6414]
            "
          />

          <p
            className="
              font-body
              text-[10px]
              tracking-[0.3em]
              text-[#8B6414]
            "
          >
            ONE LAST QUESTION
          </p>

          <h2
            className="
              mt-6
              font-display
              text-3xl
              leading-tight
              text-[#07152B]
              md:text-5xl
            "
          >
            After everything we have learned,
            <br />
            what do we choose to believe?
          </h2>

          <p
            className="
              mx-auto
              mt-7
              max-w-xl
              font-body
              text-sm
              leading-8
              text-[#263750]
            "
          >
            Philosophy does not always give us final answers.
            Sometimes its purpose is to leave us with better
            questions — questions we continue carrying long after
            the journey ends.
          </p>

          <p
            className="
              mt-10
              font-display
              text-xl
              italic
              text-[#8B6414]
            "
          >
            Seek. Question. Reflect.
          </p>

        </motion.section>

      </div>

    </main>
  );
}

export default SummaryPage;