import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const concepts = [
  {
    title: "Reason",
    subtitle: "Can we know what is true?",
    description:
      "Modern philosophy places reason at the centre of the search for knowledge, asking what can be demonstrated, questioned and justified.",
    storyTitle: "The Question Before the Answer",
    story:
      "A person is given a statement that everyone around them accepts as true. Instead of immediately agreeing, they ask a simple question: “How do we know?” They examine the evidence, question their assumptions and discover that some of what seemed certain was built on habit rather than proof.",
    teaching:
      "The search for truth begins not with certainty, but with the courage to question what we think we already know.",
  },
  {
    title: "Perception",
    subtitle: "Is reality what we experience?",
    description:
      "What we see and experience feels immediate, yet modern thought asks whether perception gives us reality itself or only an interpretation of it.",
    storyTitle: "The Same World, Two Eyes",
    story:
      "Two people stand before the same painting. One sees loneliness. The other sees freedom. The painting has not changed, yet their experiences are completely different. Their perceptions are shaped by memory, emotion and everything they have previously learned.",
    teaching:
      "Experience matters, but perception is never completely separate from the person experiencing it.",
  },
  {
    title: "Existence",
    subtitle: "What does it mean to be?",
    description:
      "Modern existential philosophy shifts the question of truth toward existence itself: who are we, why are we here, and what makes a life meaningful?",
    storyTitle: "The Empty Road",
    story:
      "A person reaches a crossroads and discovers that there is no sign telling them which direction is correct. For the first time, there is no predetermined answer. They must decide where to go and accept responsibility for the choice.",
    teaching:
      "Sometimes truth is not a destination waiting to be discovered. It is something we confront through the choices we make.",
  },
  {
    title: "Perspective",
    subtitle: "Can truth have more than one angle?",
    description:
      "Modern thinkers challenged the idea that every question can be understood from one universal viewpoint, drawing attention to history, culture and individual perspective.",
    storyTitle: "The Window",
    story:
      "Three people look through different windows at the same city. One sees its beauty, another notices its inequality, and the third sees the possibilities of its future. None of them sees the entire city.",
    teaching:
      "A perspective can reveal something genuinely true without necessarily revealing everything that is true.",
  },
  {
    title: "Uncertainty",
    subtitle: "Can doubt be valuable?",
    description:
      "Modern philosophy does not always treat uncertainty as failure. Doubt can expose weak assumptions and create space for deeper understanding.",
    storyTitle: "The Unfinished Answer",
    story:
      "A student is asked a difficult question. Instead of inventing an answer, they admit that they do not know. That uncertainty leads them to investigate, compare ideas and eventually understand the problem more deeply than someone who had simply repeated the first answer they heard.",
    teaching:
      "Admitting that we do not know can be the beginning of genuine knowledge.",
  },
];

function ModernTruthPage() {
  const [selectedConcept, setSelectedConcept] = useState(null);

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
      {/* ================================================= */}
      {/* SOFT BACKGROUND VEIL */}
      {/* ================================================= */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          bg-[#F8F5ED]/55
        "
      />

      {/* ================================================= */}
      {/* CONTENT */}
      {/* ================================================= */}

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* ================================================= */}
        {/* HEADER */}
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
          className="text-center"
        >
          <p
            className="
              font-body
              text-xs
              tracking-[0.35em]
              text-[#8B6414]
            "
          >
            MODERN PHILOSOPHY
          </p>

          <h1
            className="
              mt-5
              font-display
              text-5xl
              text-[#07152B]
              md:text-7xl
            "
          >
            Truth
          </h1>

          <p
            className="
              mt-3
              font-display
              text-xl
              italic
              text-[#8B6414]
            "
          >
            Reason · Perception · Existence · Perspective
          </p>

          <p
            className="
              mx-auto
              mt-7
              max-w-2xl
              font-body
              text-sm
              leading-7
              text-[#263750]
            "
          >
            Modern philosophy does not simply ask what truth is.
            It asks how we know something is true, whether our
            perception can be trusted, and whether truth exists
            independently of the person searching for it.
          </p>
        </motion.header>


        {/* ================================================= */}
        {/* OPENING STORY */}
        {/* ================================================= */}

        <section className="mt-20">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            {/* IMAGE */}

            <motion.div
              initial={{
                opacity: 0,
                x: -30,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 1,
              }}
              className="relative"
            >

              <div className="overflow-hidden">

                <img
                  src="/images/8.webp"
                  alt="Modern philosophy and the search for truth"
                  className="
                    h-[340px]
                    w-full
                    object-cover
                    object-center
                    md:h-[450px]
                  "
                />

              </div>

              <div
                className="
                  pointer-events-none
                  absolute
                  inset-4
                  border
                  border-[#F8F5ED]/70
                "
              />

            </motion.div>


            {/* TEXT */}

            <motion.div
              initial={{
                opacity: 0,
                x: 30,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              transition={{
                duration: 1,
                delay: 0.2,
              }}
            >

              <p
                className="
                  font-body
                  text-[10px]
                  tracking-[0.3em]
                  text-[#8B6414]
                "
              >
                THE MODERN QUESTION
              </p>

              <h2
                className="
                  mt-5
                  font-display
                  text-3xl
                  leading-tight
                  text-[#07152B]
                  md:text-4xl
                "
              >
                What if
                <br />
                everything we know
                <br />
                must first be questioned?
              </h2>

              <p
                className="
                  mt-7
                  font-body
                  text-sm
                  leading-7
                  text-[#263750]
                "
              >
                The modern search for truth begins with suspicion.
                Philosophers began asking whether knowledge could
                rest on something more reliable than tradition,
                authority or unquestioned belief.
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
                What can we actually know? Can our senses be
                trusted? Does reality exist independently of our
                minds? And can two people experience the same
                reality differently?
              </p>

              <div
                className="
                  mt-8
                  border-l-2
                  border-[#8B6414]
                  pl-5
                "
              >

                <p
                  className="
                    font-display
                    text-lg
                    italic
                    leading-relaxed
                    text-[#07152B]
                  "
                >
                  Truth begins
                  <br />
                  where unquestioned certainty
                  <br />
                  begins to crack.
                </p>

              </div>

            </motion.div>

          </div>

        </section>


        {/* ================================================= */}
        {/* KNOWLEDGE VISUAL */}
        {/* ================================================= */}

        <section className="mt-24">

          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">

            {/* TEXT */}

            <motion.div
              initial={{
                opacity: 0,
                x: -25,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
              }}
            >

              <p
                className="
                  font-body
                  text-[10px]
                  tracking-[0.3em]
                  text-[#8B6414]
                "
              >
                KNOWLEDGE & CERTAINTY
              </p>

              <h2
                className="
                  mt-5
                  font-display
                  text-3xl
                  leading-tight
                  text-[#07152B]
                  md:text-4xl
                "
              >
                How do we know
                <br />
                what we know?
              </h2>

              <p
                className="
                  mt-7
                  max-w-md
                  font-body
                  text-sm
                  leading-7
                  text-[#263750]
                "
              >
                A belief can feel true without necessarily being
                true. Modern epistemology therefore asks what
                makes a belief justified.
              </p>

              <p
                className="
                  mt-5
                  max-w-md
                  font-body
                  text-sm
                  leading-7
                  text-[#263750]
                "
              >
                Evidence, reason, experience and critical
                examination become tools through which we
                distinguish knowledge from assumption.
              </p>

            </motion.div>


            {/* VISUAL */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
              }}
              whileInView={{
                opacity: 1,
                scale: 1,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 1,
              }}
              className="
                relative
                flex
                h-[320px]
                items-center
                justify-center
                overflow-hidden
                border
                border-[#07152B]/10
                bg-[#F8F5ED]/45
                backdrop-blur-sm
              "
            >

              {/* OUTER CIRCLE */}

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
                  h-52
                  w-52
                  rounded-full
                  border
                  border-dashed
                  border-[#8B6414]/40
                "
              />

              {/* INNER CIRCLE */}

              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.25, 0.45, 0.25],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  h-28
                  w-28
                  rounded-full
                  border
                  border-[#8B6414]/60
                  bg-[#8B6414]/10
                "
              />

              {/* CENTER */}

              <div
                className="
                  relative
                  z-10
                  flex
                  h-20
                  w-20
                  items-center
                  justify-center
                  rounded-full
                  bg-[#F8F5ED]/90
                  shadow-sm
                "
              >

                <span
                  className="
                    font-display
                    text-lg
                    text-[#07152B]
                  "
                >
                  TRUTH
                </span>

              </div>


              {/* REASON */}

              <motion.div
                animate={{
                  y: [-4, 4, -4],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  left-[14%]
                  top-[35%]
                  font-body
                  text-[9px]
                  tracking-[0.2em]
                  text-[#8B6414]
                "
              >
                REASON
              </motion.div>


              {/* EXPERIENCE */}

              <motion.div
                animate={{
                  y: [4, -4, 4],
                }}
                transition={{
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  right-[12%]
                  top-[35%]
                  font-body
                  text-[9px]
                  tracking-[0.2em]
                  text-[#8B6414]
                "
              >
                EXPERIENCE
              </motion.div>


              {/* EVIDENCE */}

              <motion.div
                animate={{
                  x: [-3, 3, -3],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  bottom-[18%]
                  font-body
                  text-[9px]
                  tracking-[0.2em]
                  text-[#8B6414]
                "
              >
                EVIDENCE
              </motion.div>

            </motion.div>

          </div>

        </section>


        {/* ================================================= */}
        {/* TRANSITION */}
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
          className="
            mx-auto
            mt-28
            max-w-3xl
            text-center
          "
        >

          <div
            className="
              mx-auto
              mb-7
              h-px
              w-16
              bg-[#8B6414]
            "
          />

          <p
            className="
              font-display
              text-xl
              italic
              leading-relaxed
              text-[#263750]
              md:text-2xl
            "
          >
            The modern search for truth
            <br />
            moves inward —
            <br />
            from the world we observe
            <br />
            to the mind that observes it.
          </p>

        </motion.section>


        {/* ================================================= */}
        {/* FIVE QUESTIONS */}
        {/* ================================================= */}

        <section className="mt-24 pb-24">

          <div className="text-center">

            <p
              className="
                font-body
                text-[10px]
                tracking-[0.3em]
                text-[#8B6414]
              "
            >
              FIVE QUESTIONS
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
              The philosophy of modern truth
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
              Five questions that challenge the way we understand
              knowledge, reality and ourselves.
            </p>

          </div>


          {/* CARDS */}

          <div
            className="
              mt-12
              grid
              gap-5
              sm:grid-cols-2
              lg:grid-cols-5
            "
          >

            {concepts.map((concept, index) => (

              <motion.button
                key={concept.title}
                onClick={() => setSelectedConcept(concept)}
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
                  delay: index * 0.08,
                }}
                whileHover={{
                  y: -7,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="
                  group
                  border
                  border-[#07152B]/15
                  bg-[#F8F5ED]/65
                  p-6
                  text-left
                  backdrop-blur-sm
                "
              >

                <p
                  className="
                    font-body
                    text-[9px]
                    tracking-[0.25em]
                    text-[#8B6414]
                  "
                >
                  0{index + 1}
                </p>

                <h3
                  className="
                    mt-5
                    font-display
                    text-2xl
                    text-[#07152B]
                    transition-colors
                    duration-300
                    group-hover:text-[#8B6414]
                  "
                >
                  {concept.title}
                </h3>

                <p
                  className="
                    mt-2
                    font-display
                    text-base
                    italic
                    text-[#8B6414]
                  "
                >
                  {concept.subtitle}
                </p>

                <p
                  className="
                    mt-4
                    font-body
                    text-xs
                    leading-6
                    text-[#263750]
                  "
                >
                  {concept.description}
                </p>

                <div
                  className="
                    mt-5
                    font-body
                    text-[9px]
                    font-semibold
                    tracking-[0.2em]
                    text-[#07152B]
                  "
                >
                  EXPLORE THE IDEA →
                </div>

              </motion.button>

            ))}

          </div>

        </section>

      </div>


      {/* ================================================= */}
      {/* STORY / IDEA MODAL */}
      {/* ================================================= */}

      <AnimatePresence>

        {selectedConcept && (

          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="
              fixed
              inset-0
              z-50
              flex
              items-center
              justify-center
              bg-[#07152B]/60
              px-5
              py-8
              backdrop-blur-md
            "
            onClick={() => setSelectedConcept(null)}
          >

            <motion.div
              initial={{
                opacity: 0,
                y: 30,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 20,
                scale: 0.96,
              }}
              transition={{
                duration: 0.35,
              }}
              onClick={(event) => event.stopPropagation()}
              className="
                relative
                max-h-[90vh]
                w-full
                max-w-2xl
                overflow-y-auto
                border
                border-[#8B6414]/40
                bg-[#F8F5ED]
                p-8
                shadow-2xl
                md:p-12
              "
            >

              {/* CLOSE */}

              <button
                onClick={() => setSelectedConcept(null)}
                className="
                  absolute
                  right-5
                  top-5
                  font-body
                  text-xl
                  text-[#07152B]/60
                  transition
                  hover:text-[#8B6414]
                "
                aria-label="Close"
              >
                ×
              </button>


              {/* LABEL */}

              <p
                className="
                  font-body
                  text-[10px]
                  tracking-[0.3em]
                  text-[#8B6414]
                "
              >
                MODERN TRUTH · {selectedConcept.title.toUpperCase()}
              </p>


              {/* TITLE */}

              <h2
                className="
                  mt-4
                  font-display
                  text-4xl
                  text-[#07152B]
                  md:text-5xl
                "
              >
                {selectedConcept.storyTitle}
              </h2>


              <p
                className="
                  mt-2
                  font-display
                  text-lg
                  italic
                  text-[#8B6414]
                "
              >
                {selectedConcept.subtitle}
              </p>


              {/* STORY */}

              <div className="mt-8">

                <p
                  className="
                    font-body
                    text-sm
                    leading-8
                    text-[#263750]
                  "
                >
                  {selectedConcept.story}
                </p>

              </div>


              {/* TEACHING */}

              <div
                className="
                  mt-8
                  border-l-2
                  border-[#8B6414]
                  pl-5
                "
              >

                <p
                  className="
                    font-body
                    text-[9px]
                    font-semibold
                    tracking-[0.25em]
                    text-[#8B6414]
                  "
                >
                  THE TEACHING
                </p>

                <p
                  className="
                    mt-3
                    font-display
                    text-xl
                    italic
                    leading-relaxed
                    text-[#07152B]
                  "
                >
                  {selectedConcept.teaching}
                </p>

              </div>


              {/* CLOSE */}

              <button
                onClick={() => setSelectedConcept(null)}
                className="
                  mt-9
                  border
                  border-[#07152B]/20
                  px-6
                  py-3
                  font-body
                  text-[10px]
                  font-semibold
                  tracking-[0.2em]
                  text-[#07152B]
                  transition
                  duration-300
                  hover:border-[#8B6414]
                  hover:text-[#8B6414]
                "
              >
                RETURN TO THE QUESTIONS
              </button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </main>
  );
}

export default ModernTruthPage;