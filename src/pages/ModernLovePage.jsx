import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const concepts = [
  {
    title: "Freedom",
    subtitle: "To love without owning",
    description:
      "Love brings us close to another person, but closeness does not erase their freedom. Modern thought asks whether genuine love can exist without control, possession or dependence.",
    storyTitle: "The Person We Cannot Possess",
    story:
      "Two people love one another deeply. Over time, however, one begins to confuse love with certainty. They want to know where the other person is, what they are thinking and who they are speaking to. Gradually, care becomes control. The relationship still contains affection, but freedom has begun to disappear.",
    reflection:
      "The difficult question is not whether we should care deeply. It is whether we can care without turning another person's freedom into something we need to manage.",
    teaching:
      "Love does not mean possessing another person. It means caring for someone while allowing them to remain fully themselves.",
  },
  {
    title: "Identity",
    subtitle: "To remain yourself while becoming together",
    description:
      "A relationship inevitably changes us. Yet love becomes fragile when one person is expected to abandon their identity in order to preserve the relationship.",
    storyTitle: "Two Lives, One Journey",
    story:
      "Two people meet at different stages of their lives. They have different ambitions, friendships, interests and ways of seeing the world. As their relationship grows, they influence one another. One discovers a new passion through the other; the other becomes more confident because of their support. They change, but neither disappears.",
    reflection:
      "A relationship is not a place where two identities must become identical. It can be a space where two people become more fully themselves.",
    teaching:
      "Love should not require the loss of identity. It should create the freedom for two people to grow without demanding that either become the other.",
  },
  {
    title: "Vulnerability",
    subtitle: "The courage to be truly seen",
    description:
      "Love asks something that independence often tries to avoid: the willingness to become vulnerable, to reveal what we normally protect from the world.",
    storyTitle: "What We Hide",
    story:
      "Someone has become skilled at appearing confident. They rarely admit fear, disappointment or uncertainty. Then, in a moment of trust, they tell someone close to them what they have been carrying alone. There is no perfect answer and no dramatic solution. The other person simply stays, listens and does not turn away.",
    reflection:
      "Being understood does not require another person to solve everything. Sometimes the deepest form of care is simply refusing to make someone feel alone in what they carry.",
    teaching:
      "Intimacy begins where performance ends. To love is, in part, to allow ourselves to be known without knowing exactly how we will be received.",
  },
  {
    title: "Presence",
    subtitle: "To truly encounter another",
    description:
      "Modern life makes communication easier than ever, yet constant communication does not necessarily create connection. Love requires attention, not merely access.",
    storyTitle: "The Conversation Without a Screen",
    story:
      "Two people sit together after a difficult day. Their phones are within reach, notifications continue arriving and there are countless things they could be doing. Instead, they remain with one another. One speaks slowly. The other listens without immediately trying to solve the problem. For a while, nothing needs to be fixed.",
    reflection:
      "Presence is more than physical proximity. It is the decision to give another person our attention without constantly preparing to move somewhere else.",
    teaching:
      "Connection is created when another person feels that, for this moment, they are not competing with the rest of the world for our attention.",
  },
  {
    title: "Choice",
    subtitle: "Love as something we continue to practice",
    description:
      "Modern philosophy often treats relationships as choices rather than predetermined destinies. Feelings may begin a relationship, but everyday actions give it continuity.",
    storyTitle: "Choosing Again",
    story:
      "Years pass. The excitement that once made everything feel new has become quieter. The two people now know one another's habits, weaknesses and contradictions. There are days when affection feels effortless and days when it requires patience. Yet they continue choosing honesty over silence, understanding over assumption and care over indifference.",
    reflection:
      "Love cannot be reduced to a single decision made at the beginning of a relationship. It appears repeatedly in small decisions: how we speak, how we listen, how we respond when things become difficult.",
    teaching:
      "Love is not only something that happens to us. It is also something we repeatedly choose to practice.",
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
            Freedom · Identity · Vulnerability · Presence · Choice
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
            Love is often described as something we feel.
            Modern philosophy asks a more difficult question:
            what does it mean to live with another person while
            respecting their freedom, identity and humanity?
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
                If love brings
                <br />
                two people close,
                <br />
                what must remain free?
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
                Earlier ideas of love were often shaped by
                family, tradition, duty and social expectations.
                Modern life changed many of these structures,
                giving individuals greater freedom to choose
                whom they love and how they build relationships.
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
                But freedom creates new questions. If another
                person is truly free, then we cannot completely
                possess them, predict them or control what they
                become. To love another person is therefore also
                to encounter someone who remains different from us.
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
                  but the meeting of two freedoms.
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
                Can we love someone
                <br />
                without making them
                <br />
                our possession?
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
                Intimacy creates closeness, but closeness can
                easily become control. We may begin to confuse
                caring for someone with having a claim over
                their time, choices, attention or future.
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
                Respecting another person's freedom does not
                make love weaker. It recognises something
                essential: the person we love is a person in
                their own right, not an extension of ourselves.
              </p>

              <div
                className="
                  mt-7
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
                  To love someone
                  <br />
                  is to care about their good,
                  <br />
                  not simply our access to them.
                </p>
              </div>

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

              {/* CONNECTING ORBIT */}

              <motion.div
                animate={{
                  rotate: 360,
                }}
                transition={{
                  duration: 24,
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
                  border-[#8B6414]/35
                "
              />

              {/* CENTER */}

              <motion.div
                animate={{
                  scale: [1, 1.06, 1],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  h-24
                  w-24
                  rounded-full
                  border
                  border-[#8B6414]/40
                  bg-[#8B6414]/10
                "
              />

              {/* SELF */}

              <motion.div
                animate={{
                  x: [-35, -48, -35],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  left-[27%]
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
                  SELF
                </span>
              </motion.div>

              {/* OTHER */}

              <motion.div
                animate={{
                  x: [35, 48, 35],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  right-[27%]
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
                  OTHER
                </span>
              </motion.div>

              {/* FREEDOM */}

              <p
                className="
                  absolute
                  bottom-8
                  font-body
                  text-[9px]
                  tracking-[0.25em]
                  text-[#8B6414]
                "
              >
                FREEDOM WITHIN CONNECTION
              </p>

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
            how to meet another person
            <br />
            without losing ourselves.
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
              Five questions about what happens when love meets
              freedom, individuality, vulnerability and choice.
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
                  transition-colors
                  hover:border-[#8B6414]/50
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
                  READ THE REFLECTION →
                </div>

              </motion.button>

            ))}

          </div>

        </section>

        {/* ================================================= */}
        {/* FINAL REFLECTION */}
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
          className="
            mx-auto
            max-w-3xl
            pb-24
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
            THE QUESTION REMAINS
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
            Is love something
            <br />
            we find 
            <br />
            or something we learn to live?
          </h2>

          <p
            className="
              mt-7
              font-display
              text-lg
              italic
              leading-relaxed
              text-[#263750]
            "
          >
            Perhaps love becomes meaningful
            <br />
            not when another person completes us,
            <br />
            but when two people learn
            <br />
            to care without possessing,
            <br />
            to remain close without disappearing,
            <br />
            and to choose one another freely.
          </p>

        </motion.section>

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
                MODERN LOVE ·{" "}
                {selectedConcept.title.toUpperCase()}
              </p>

              {/* TITLE */}

              <h2
                className="
                  mt-4
                  font-display
                  text-4xl
                  leading-tight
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

              {/* REFLECTION */}

              <div
                className="
                  mt-9
                  border-l-2
                  border-[#8B6414]
                  bg-[#8B6414]/5
                  p-5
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
                  A DEEPER QUESTION
                </p>

                <p
                  className="
                    mt-3
                    font-display
                    text-lg
                    italic
                    leading-relaxed
                    text-[#07152B]
                  "
                >
                  {selectedConcept.reflection}
                </p>

              </div>

              {/* TEACHING */}

              <div
                className="
                  mt-9
                  border-t
                  border-[#07152B]/10
                  pt-7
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