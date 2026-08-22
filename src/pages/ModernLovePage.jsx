import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const concepts = [
  {
    title: "Freedom",
    subtitle: "Love without possession",
    description:
      "Modern love asks whether we can deeply care for another person without turning that relationship into ownership.",
    storyTitle: "The Choice to Stay",
    story:
      "Two people may love each other deeply and still remain two separate individuals. Their relationship becomes meaningful not because either person is trapped within it, but because both continue choosing it.",
    teaching:
      "Love becomes deeper when staying is a choice rather than an obligation.",
  },
  {
    title: "Identity",
    subtitle: "Love without losing the self",
    description:
      "A relationship can shape who we become, but modern thought questions whether love should require us to disappear into another person.",
    storyTitle: "Two Complete Selves",
    story:
      "Imagine two people who meet while still discovering who they are. They influence one another, share memories and build a life together, yet neither gives up the parts of themselves that existed before the relationship.",
    teaching:
      "A healthy love does not erase identity. It gives two identities space to grow together.",
  },
  {
    title: "Vulnerability",
    subtitle: "The courage to be known",
    description:
      "To love is also to become visible — to allow another person to see uncertainty, fear, weakness and hope.",
    storyTitle: "The Open Door",
    story:
      "Someone who has spent years protecting themselves finally tells another person what they are afraid of. Nothing dramatic happens. There is simply silence, listening and acceptance.",
    teaching:
      "Intimacy begins when we stop performing and allow ourselves to be genuinely seen.",
  },
  {
    title: "Connection",
    subtitle: "Being present with another",
    description:
      "Modern relationships exist in a world of constant communication, yet connection is not measured by the number of messages we exchange.",
    storyTitle: "The Quiet Conversation",
    story:
      "Two people sit together without their phones, without distractions and without trying to impress one another. They talk about ordinary things — their day, their fears, their dreams. Nothing extraordinary happens, yet they leave feeling understood.",
    teaching:
      "Connection is not constant communication. It is the feeling of being genuinely present with another person.",
  },
  {
    title: "Choice",
    subtitle: "Love as an ongoing decision",
    description:
      "Modern philosophy often treats relationships not as fixed destinies but as choices repeatedly made through time.",
    storyTitle: "Choosing Again",
    story:
      "Years after the excitement of their first meeting has faded, two people discover that love has changed. It is quieter now. They know each other's imperfections. Yet every morning they still choose patience, honesty and care.",
    teaching:
      "Love is not only something we feel. It is also something we repeatedly choose to practice.",
  },
];

function ModernLovePage() {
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
      {/* SOFT VEIL */}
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
            Love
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
            Freedom · Choice · Identity · Connection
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
            What happens to love when tradition no longer decides
            whom we should love, how we should live, or what a
            relationship should look like?
          </p>
        </motion.header>


        {/* ================================================= */}
        {/* OPENING SECTION */}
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
                  src="/images/9.jpg"
                  alt="Modern love and human connection"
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
                If love is a choice,
                <br />
                what does it mean
                <br />
                to choose another?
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
                Modern philosophy often moves away from the idea
                that love is simply destiny, duty or possession.
                Instead, relationships raise questions about
                freedom, identity and responsibility.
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
                To love another person is also to encounter
                someone who remains separate from us — someone
                whose freedom, desires and identity cannot be
                completely controlled.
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
                  Perhaps love is not
                  <br />
                  the disappearance of two selves,
                  <br />
                  but their meeting.
                </p>

              </div>

            </motion.div>

          </div>

        </section>


        {/* ================================================= */}
        {/* FREEDOM & RELATIONSHIP */}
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
                LOVE AND FREEDOM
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
                Can love exist
                <br />
                without possession?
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
                One of the central tensions of modern love is the
                relationship between intimacy and freedom.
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
                We may deeply care for another person while still
                recognising that they are not something we own.
                Their freedom is part of who they are.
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

              {/* CENTRAL CIRCLE */}

              <motion.div
                animate={{
                  scale: [1, 1.08, 1],
                  opacity: [0.2, 0.35, 0.2],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  h-36
                  w-36
                  rounded-full
                  border
                  border-[#8B6414]/40
                  bg-[#8B6414]/10
                "
              />

              {/* LEFT */}

              <motion.div
                animate={{
                  x: [-30, -45, -30],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  left-[28%]
                  flex
                  h-24
                  w-24
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#8B6414]/60
                  bg-[#F8F5ED]/85
                "
              >

                <span
                  className="
                    font-display
                    text-sm
                    text-[#07152B]
                  "
                >
                  SELF
                </span>

              </motion.div>


              {/* RIGHT */}

              <motion.div
                animate={{
                  x: [30, 45, 30],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  right-[28%]
                  flex
                  h-24
                  w-24
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#8B6414]/60
                  bg-[#F8F5ED]/85
                "
              >

                <span
                  className="
                    font-display
                    text-sm
                    text-[#07152B]
                  "
                >
                  OTHER
                </span>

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
            Modern love is not only about
            <br />
            finding another person.
            <br />
            It is also about discovering
            <br />
            who we become with them.
          </p>

        </motion.section>


        {/* ================================================= */}
        {/* FIVE CONCEPTS */}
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
              The philosophy of modern love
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
              Each card explores a different question about what
              it means to love another person in the modern world.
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
                  READ THE STORY →
                </div>

              </motion.button>

            ))}

          </div>

        </section>

      </div>


      {/* ================================================= */}
      {/* STORY MODAL */}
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
                MODERN LOVE · {selectedConcept.title.toUpperCase()}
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


              {/* CLOSE BUTTON */}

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

export default ModernLovePage;