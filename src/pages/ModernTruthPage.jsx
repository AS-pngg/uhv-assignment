import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const concepts = [
  {
    title: "Reason",
    subtitle: "What makes a belief knowledge?",
    description:
      "Reason asks whether our beliefs can be supported by something more than habit, authority or intuition. It turns the search for truth into an examination of what we can actually justify.",
    storyTitle: "The Question Before the Answer",
    story:
      "A student is told that a certain claim is true because everyone in the room believes it. Instead of accepting the claim, the student asks a quieter question: “What is the reason for believing it?” The room suddenly becomes less certain. Some answers appeal to tradition, others to experience, and some to nothing more than repetition. The student discovers that agreement and knowledge are not the same thing.",
    teaching:
      "Truth does not become stronger because more people believe it. The search for knowledge begins when we become willing to examine the reasons behind our beliefs.",
  },
  {
    title: "Perception",
    subtitle: "Do we see reality, or our experience of it?",
    description:
      "Our senses give us immediate access to the world, yet perception is never completely neutral. What we notice and how we interpret it are shaped by memory, expectation and context.",
    storyTitle: "The Same World, Two Eyes",
    story:
      "Two people stand before the same painting. One sees loneliness. The other sees freedom. The colours, shapes and figures are identical, yet something different appears to each observer. Neither person is necessarily inventing what they experience. Their histories have simply taught them to notice different things.",
    teaching:
      "Perception gives us a way into reality, but it does not guarantee that we have understood reality completely.",
  },
  {
    title: "Existence",
    subtitle: "What does it mean to live authentically?",
    description:
      "Existential philosophy moves the question of truth from abstract ideas toward human life. It asks what it means to choose, to take responsibility and to create meaning in a world that does not always provide clear answers.",
    storyTitle: "The Empty Road",
    story:
      "A person arrives at a crossroads. There is no sign, no guide and no voice telling them which road is correct. They wait for certainty, but none arrives. Eventually they understand that choosing is unavoidable. They select a direction, knowing that the responsibility for the decision cannot be handed to someone else.",
    teaching:
      "Some truths are not discovered by standing outside life and observing it. They emerge through the choices we make and the responsibility we accept for them.",
  },
  {
    title: "Perspective",
    subtitle: "Can one viewpoint contain the whole?",
    description:
      "Modern thought increasingly questioned the idea of a completely neutral observer. History, culture, language and personal experience influence what becomes visible to us.",
    storyTitle: "The Window",
    story:
      "Three people look at the same city through three different windows. One notices its beauty. Another notices the people struggling to survive within it. The third sees new buildings rising and imagines what the city might become. They begin arguing about which description is correct until they realise that each window has revealed something the others could not see.",
    teaching:
      "A perspective can reveal something genuinely true without becoming the whole truth. Understanding grows when we learn to see beyond the limits of our own window.",
  },
  {
    title: "Uncertainty",
    subtitle: "Can not knowing be a form of wisdom?",
    description:
      "Doubt is often treated as weakness, yet uncertainty can protect us from false certainty. It creates the space to investigate, revise our beliefs and remain open to evidence.",
    storyTitle: "The Unfinished Answer",
    story:
      "A student is asked a difficult question during a discussion. Everyone expects an immediate answer. The student pauses and says, “I don't know yet.” Instead of ending the conversation, those three words open it. The student begins asking better questions, compares different explanations and discovers that the original question was more complicated than it first appeared.",
    teaching:
      "Knowing that we do not know is not the opposite of knowledge. Sometimes it is the condition that makes genuine knowledge possible.",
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
            Reason · Perception · Existence · Perspective · Doubt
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
            Modern philosophy inherited an ancient question —
            <i> what is true? </i>
            But it added another:
            <i> how can we know?</i>
            The search for truth therefore turns toward reason,
            perception, consciousness, existence and the limits
            of what any one person can claim to know.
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
                WHEN CERTAINTY IS NOT ENOUGH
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
                the first step toward truth
                <br />
                is admitting we might be wrong?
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
                For much of intellectual history, people inherited
                answers about reality from tradition, religion,
                authority and custom. Modern philosophy increasingly
                turned the question back upon the individual:
                <i> What gives us the right to believe?</i>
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
                The question sounds simple, but it unsettles almost
                everything. Our senses can mislead us. Our memories
                change. Other people disagree with us. Even our
                strongest beliefs may rest on assumptions we have
                never examined.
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
                The search for truth therefore becomes more than
                finding the right answer. It becomes an examination
                of the person who is searching.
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
                  Doubt does not destroy truth.
                  <br />
                  It tests whether what we call truth
                  <br />
                  can survive questioning.
                </p>
              </div>

            </motion.div>

          </div>

        </section>

        {/* ================================================= */}
        {/* KNOWLEDGE */}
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
                KNOWLEDGE · BELIEF · JUSTIFICATION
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
                Believing something
                <br />
                is not the same
                <br />
                as knowing it.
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
                We believe thousands of things every day. Some are
                based on evidence. Some come from experience. Some
                are inherited from people we trust. Others simply
                feel right.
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
                Epistemology asks what separates knowledge from
                belief. Is a belief true because it is useful?
                Because it can be logically justified? Because
                evidence supports it? And what happens when the
                evidence changes?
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
                The deeper lesson is uncomfortable: certainty is
                a feeling, while knowledge demands reasons.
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
                <p className="text-center">
                  <span
                    className="
                      block
                      font-display
                      text-lg
                      text-[#07152B]
                    "
                  >
                    TRUTH
                  </span>

                  <span
                    className="
                      mt-1
                      block
                      font-body
                      text-[7px]
                      tracking-[0.2em]
                      text-[#8B6414]
                    "
                  >
                    SEARCHED · TESTED · REVISED
                  </span>
                </p>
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
            But the deeper we look,
            <br />
            the stranger the question becomes.
            <br />
            <br />
            We are not only asking
            <br />
            whether the world is true.
            <br />
            We are asking how the world
            <br />
            appears to us at all.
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
              FIVE WAYS OF QUESTIONING TRUTH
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
              Five questions.
              <br />
              No easy answers.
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
              Modern philosophy does not give us one final
              definition of truth. Instead, it gives us different
              ways of interrogating what we think we know.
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
                  transition
                  duration-300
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
                  ENTER THE QUESTION →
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
            pb-20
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
            THE MODERN PARADOX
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
            The more carefully
            <br />
            we question truth,
            <br />
            the less certain we become.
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
            And perhaps that is not
            <br />
            a failure of knowledge.
            <br />
            Perhaps it is the beginning
            <br />
            of intellectual humility.
          </p>

          <p
            className="
              mx-auto
              mt-6
              max-w-xl
              font-body
              text-sm
              leading-7
              text-[#263750]
            "
          >
            To search for truth is to remain willing to question,
            listen, revise and look again. The goal is not to become
            incapable of doubt, but to become more careful about
            what we claim to know.
          </p>

        </motion.section>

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
                THE SEARCH FOR TRUTH ·{" "}
                {selectedConcept.title.toUpperCase()}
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