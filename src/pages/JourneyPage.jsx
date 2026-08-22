import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import LotusMandala from "../components/LotusMandala";
import PhilosophyPage from "./PhilosophyPage";
import { useNavigate } from "react-router-dom";

const questions = [
  {
    number: "01",
    concept: "SATYA",
    image: "/images/1.jpg",
    storyTitle: "The cost of truth",
    story:
      "There are moments when truth asks for more than words. It asks whether we are willing to stand by what we know to be true, even when truth becomes difficult.",
    question: (
      <>
        If the truth causes pain,
        <br />
        should it still be spoken?
      </>
    ),
    left: "Always speak it",
    right: "Compassion comes first",
  },
  {
    number: "02",
    concept: "DHARMA",
    image: "/images/2.png",
    storyTitle: "The weight of duty",
    story:
      "Dharma is the search for the right action when every choice carries a consequence.",
    question: (
      <>
        If doing what is right
        <br />
        brings you suffering,
        <br />
        does it make it less right?
      </>
    ),
    left: "What is right remains right",
    right: "Circumstances can change it",
  },
  {
    number: "03",
    concept: "PREMA",
    image: "/images/3.jpg",
    storyTitle: "Love without possession",
    story:
      "Love can be deeper than possession. To love another is also to recognise their freedom to exist beyond our expectations.",
    question: (
      <>
        Can you truly love someone
        <br />
        while wanting them
        <br />
        to be different?
      </>
    ),
    left: "Love accepts difference",
    right: "Love wants change",
  },
  {
    number: "04",
    concept: "MOHA",
    image: "/images/4.avif",
    storyTitle: "When attachment becomes a veil",
    story:
      "Sometimes what we believe is love may actually be our fear of losing what we have.",
    question: (
      <>
        What we call love —
        <br />
        is it love,
        <br />
        or our desire to possess?
      </>
    ),
    left: "It can be love",
    right: "It can become attachment",
  },
  {
    number: "05",
    concept: "ATMAN",
    image: "/images/5.webp",
    storyTitle: "The self beyond the self",
    story:
      "Beyond our names, roles, memories and changing identities, what is the self that remains the witness?",
    question: (
      <>
        When everything you call
        <br />
        “me” changes —
        <br />
        what remains?
      </>
    ),
    left: "Something remains",
    right: "Nothing permanent",
  },
];

function JourneyPage() {
  const [current, setCurrent] = useState(0);
  const [answer, setAnswer] = useState(50);
  const [complete, setComplete] = useState(false);
  const navigate = useNavigate();

  const q = questions[current];

  const continueJourney = () => {
    if (current === questions.length - 1) {
      setComplete(true);
      return;
    }

    setCurrent(current + 1);
    setAnswer(50);
  };

  return (
    <main className="min-h-screen bg-[#F8F5ED]">
      <AnimatePresence mode="wait">
        {!complete ? (
          <motion.section
            key={current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="
              min-h-screen
              px-6
              py-20
              md:px-12
              lg:px-20
            "
          >
            <div className="mx-auto max-w-6xl">

              {/* HEADER */}
              <div className="mb-8 flex items-center justify-between">

                <p
                  className="
                    font-body
                    text-xs
                    tracking-[0.3em]
                    text-[#8B6414]
                  "
                >
                  THE INNER JOURNEY
                </p>

                <p
                  className="
                    font-body
                    text-xs
                    tracking-[0.2em]
                    text-[#263750]
                  "
                >
                  {q.number} / 05
                </p>

              </div>


              {/* CONTENT */}
              <div
                className="
                  grid
                  items-center
                  gap-10
                  lg:grid-cols-[0.9fr_1.1fr]
                  lg:gap-14
                "
              >

                {/* LEFT */}
                <div className="-translate-y-3">

                  {/* CONCEPT */}
                  <p
                    className="
                      mb-1
                      font-body
                      text-[11px]
                      tracking-[0.35em]
                      text-[#8B6414]
                    "
                  >
                    {q.number} · {q.concept}
                  </p>


                  {/* TITLE */}
                  <motion.h1
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="
                      font-display
                      text-4xl
                      leading-tight
                      text-[#07152B]
                      md:text-5xl
                    "
                  >
                    {q.storyTitle}
                  </motion.h1>


                  {/* STORY */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      delay: 0.15,
                      duration: 0.6,
                    }}
                    className="
                      mt-5
                      max-w-md
                      font-body
                      text-sm
                      leading-7
                      text-[#263750]
                    "
                  >
                    {q.story}
                  </motion.p>


                  {/* QUESTION */}
                  <motion.div
                    initial={{
                      opacity: 0,
                      y: 15,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay: 0.3,
                      duration: 0.6,
                    }}
                    className="mt-10"
                  >

                    <p
                      className="
                        mb-3
                        font-body
                        text-[10px]
                        tracking-[0.3em]
                        text-[#8B6414]
                      "
                    >
                      REFLECT
                    </p>

                    <h2
                      className="
                        font-display
                        text-2xl
                        leading-snug
                        text-[#07152B]
                        md:text-3xl
                      "
                    >
                      {q.question}
                    </h2>

                  </motion.div>

                </div>


                {/* RIGHT */}
                <div>

                  {/* IMAGE */}
                  <motion.div
                    initial={{
                      opacity: 0,
                      scale: 0.97,
                    }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                    }}
                    transition={{
                      duration: 0.8,
                    }}
                    className="
                      relative
                      mx-auto
                      max-w-2xl
                      overflow-hidden
                    "
                  >

                    <img
                      src={q.image}
                      alt={q.concept}
                      className="
                        h-[280px]
                        w-full
                        object-cover
                        md:h-[350px]
                      "
                    />

                    {/* IMAGE FRAME */}
                    <div
                      className="
                        pointer-events-none
                        absolute
                        inset-3
                        border
                        border-[#F8F5ED]/60
                      "
                    />

                  </motion.div>


                  {/* SLIDER */}
                  <div className="mx-auto mt-5 max-w-2xl">

                    {/* LABELS */}
                    <div
                      className="
                        mb-2
                        flex
                        justify-between
                        gap-6
                        font-body
                        text-xs
                        text-[#263750]
                      "
                    >
                      <span>{q.left}</span>

                      <span className="text-right">
                        {q.right}
                      </span>
                    </div>


                    {/* RANGE */}
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={answer}
                      onChange={(e) =>
                        setAnswer(Number(e.target.value))
                      }
                      className="
                        w-full
                        cursor-pointer
                        accent-[#8B6414]
                      "
                    />


                    {/* REFLECTION */}
                    <p
                      className="
                        mt-2
                        text-center
                        font-body
                        text-xs
                        italic
                        text-[#263750]
                      "
                    >
                      {answer < 40
                        ? "Perhaps certainty speaks louder."
                        : answer > 60
                        ? "Perhaps another perspective opens."
                        : "Perhaps the truth lies between."}
                    </p>


                    {/* CONTINUE */}
                    <div className="mt-4 flex justify-center">

                      <motion.button
                        onClick={continueJourney}
                        whileHover={{
                          scale: 1.04,
                          letterSpacing: "0.2em",
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        className="
                          border
                          border-[#07152B]
                          px-8
                          py-3
                          font-body
                          text-xs
                          font-semibold
                          tracking-[0.15em]
                          text-[#07152B]
                          transition
                          duration-300
                          hover:bg-[#07152B]
                          hover:text-[#F8F5ED]
                        "
                      >
                        CONTINUE →
                      </motion.button>

                    </div>

                  </div>

                </div>

              </div>


              {/* PROGRESS */}
              <div className="mt-10 flex justify-center gap-2">

                {questions.map((_, index) => (
                  <motion.div
                    key={index}
                    animate={{
                      width:
                        index === current
                          ? 28
                          : 7,

                      opacity:
                        index === current
                          ? 1
                          : 0.3,
                    }}
                    transition={{
                      duration: 0.3,
                    }}
                    className="
                      h-1
                      rounded-full
                      bg-[#8B6414]
                    "
                  />
                ))}

              </div>

            </div>
          </motion.section>
        ) : (

          /* FINAL */
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="
              flex
              min-h-screen
              items-center
              justify-center
              px-6
              text-center
            "
          >

            <div className="max-w-3xl">

              <div className="mb-8 flex justify-center">
                <LotusMandala />
              </div>

              <p
                className="
                  text-xs
                  tracking-[0.35em]
                  text-[#8B6414]
                "
              >
                THE JOURNEY WITHIN
              </p>

              <h1
                className="
                  mt-5
                  font-display
                  text-4xl
                  leading-tight
                  text-[#07152B]
                  md:text-6xl
                "
              >
                Perhaps truth and love
                <br />
                were never opposites.
              </h1>

              <div
                className="
                  mx-auto
                  mt-8
                  h-px
                  w-20
                  bg-[#8B6414]
                "
              />

              <p
                className="
                  mt-7
                  font-body
                  text-sm
                  italic
                  text-[#263750]
                "
              >
                The journey does not end with an answer.
                <br />
                It begins with the question you carry forward.
              </p>

              <motion.button
  onClick={() => navigate("/philosophy")}
  whileHover={{
    scale: 1.04,
    letterSpacing: "0.2em",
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
    text-xs
    font-semibold
    tracking-[0.15em]
    text-[#07152B]
    transition
    duration-300
    hover:bg-[#07152B]
    hover:text-[#F8F5ED]
  "
>
  EXPLORE PHILOSOPHY →
</motion.button>
            </div>

          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}

export default JourneyPage;