import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const traditions = [
  {
    number: "01",
    title: "Vedic & Upanishadic",
    subtitle: "Truth beneath appearances",
    symbol: "ॐ",
    color: "The One beneath the many",
    description:
      "Vedic thought begins with an intuition of order: existence is not random, but held within a deeper pattern. The Upanishads turn this insight inward, asking what remains true beneath the changing world and the changing self.",
    philosophy:
      "Ṛta names the cosmic order through which existence moves, while Satya refers to truthfulness and alignment with what is real. In the Upanishadic vision, inquiry gradually moves from the visible to the underlying, from what changes to that which does not. The famous expression 'Ekam Sat Viprā Bahudhā Vadanti' captures an openness to the possibility that one reality may be approached through many descriptions.",
    quote: "Ekam Sat Viprā Bahudhā Vadanti",
    quoteMeaning:
      "Truth is One, though the wise speak of it in many ways.",
  },

  {
    number: "02",
    title: "Buddhist",
    subtitle: "Truth through seeing clearly",
    symbol: "☸",
    color: "From appearance to insight",
    description:
      "Buddhist philosophy begins with a simple challenge: are things really as permanent and independent as they appear? Instead of searching for an eternal substance, it asks us to observe experience carefully and directly.",
    philosophy:
      "Buddhist thought distinguishes between conventional truth, the world of names, concepts and practical distinctions, and ultimate truth, the deeper insight that arises when phenomena are seen as impermanent, conditioned and interdependent. Truth is therefore not merely a proposition to believe. It is something to be seen through disciplined attention and insight.",
    quote: "Saṃvṛti-satya · Paramārtha-satya",
    quoteMeaning:
      "Conventional truth · Ultimate truth",
  },

  {
    number: "03",
    title: "Jain",
    subtitle: "Reality has many sides",
    symbol: "◈",
    color: "No single view contains the whole",
    description:
      "Jain philosophy approaches truth with intellectual humility. Reality is complex, while human viewpoints are necessarily limited. What appears contradictory from one angle may become understandable from another.",
    philosophy:
      "Anekāntavāda teaches that reality cannot be completely captured by a single standpoint. Syādvāda develops this insight into a disciplined way of making truth claims: a statement may be true in a particular respect, under particular conditions, without being the complete account of reality. The goal is not to make truth relative, but to make our understanding of truth more careful.",
    quote: "Anekāntavāda",
    quoteMeaning:
      "The doctrine of many-sidedness",
  },

  {
    number: "04",
    title: "Chārvāka",
    subtitle: "The courage to question",
    symbol: "◉",
    color: "Begin with what can be known",
    description:
      "The Chārvāka tradition represents one of the most striking materialist voices in Indian philosophy. It questioned inherited authority and refused to accept claims simply because they were sacred or traditional.",
    philosophy:
      "Chārvāka places Pratyakṣa, direct perception, at the centre of knowledge. Its importance lies not only in what it believed, but in the questions it forced other traditions to answer: What counts as evidence? Can something be known merely because a text declares it? Where should belief end and inquiry begin? In this sense, skepticism becomes another path toward intellectual honesty.",
    quote: "Pratyakṣa",
    quoteMeaning:
      "Direct perception",
  },
];

const stories = [
  {
    number: "NARRATIVE 01",
    title: "The Blind Men and the Elephant",
    subtitle: "When a fragment becomes mistaken for the whole",
    image: "/images/truth1.jpg",
    story: [
      "A king once gathered several men who had been blind since birth and placed an elephant before them. None had ever encountered such a creature.",
      "The first man reached forward and wrapped his arms around the elephant's leg. Feeling its rough, solid surface, he confidently declared that an elephant was like a great pillar.",
      "Another man reached for the tail. Holding its coarse strands, he immediately disagreed. An elephant, he insisted, was like a rope.",
      "A third man placed his hands against the enormous ear. Feeling its broad, moving surface, he argued that the others were completely mistaken. The elephant was clearly like a great fan.",
      "Soon the men were shouting at one another. Each possessed a genuine experience, yet each believed that his experience represented the entire animal.",
    ],
    teaching:
      "The lesson is not that everyone is equally right. It is that a partial perspective becomes dangerous when it mistakes itself for complete knowledge.",
    philosophy:
      "Jain thinkers use such narratives to illuminate the limits of one-sided judgment. A viewpoint can contain truth without containing the whole of truth. The wise response is not to abandon one's perspective, but to recognise its boundaries.",
    concept: "Anekāntavāda · Many-sidedness",
  },
  {
    number: "NARRATIVE 02",
    title: "The Hermit Kausika",
    subtitle: "When literal truth becomes morally false",
    image: "/images/truth2.jpg",
    story: [
      "Kausika was a hermit who had made a solemn vow: he would never speak an untruth. His reputation for absolute honesty spread throughout the surrounding region.",
      "One day, frightened travellers fleeing violent men ran past his hermitage and disappeared into the forest. Kausika watched them hide among the trees.",
      "Soon the armed men arrived. They asked Kausika where the travellers had gone and demanded that he tell them the truth.",
      "Kausika, unwilling to break his literal vow, pointed toward the place where the travellers were hiding.",
      "The attackers followed his direction and killed the innocent people.",
    ],
    teaching:
      "The story asks whether truth can be separated from responsibility. A statement may be factually correct and yet morally destructive.",
    philosophy:
      "The traditional ethical interpretation connects Satya with Ahimsa and the welfare of others. Truth is not merely the mechanical correspondence between words and facts. It also carries an ethical responsibility for how speech affects life.",
    concept: "Satya · Ahimsa · Lokasaṃgraha",
  },
];

function AncientTruthPage() {
  const [selectedTradition, setSelectedTradition] = useState(null);
  const [selectedStory, setSelectedStory] = useState(null);

  return (
    <main
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#F8F5ED]
        px-6
        py-20
        md:px-12
        lg:px-20
      "
    >
      {/* ================================================= */}
      {/* PATTERN BACKGROUND */}
      {/* ================================================= */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          bg-repeat
        "
        style={{
          backgroundImage: "url('/images/pattern1.avif')",
          backgroundSize: "420px",
        }}
      />

      {/* SOFT VEIL */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          bg-[#F8F5ED]/45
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
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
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
            ANCIENT PHILOSOPHY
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
            Ṛta · Satya · Darśana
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
  Indian philosophy did not treat truth as a single answer
  waiting to be memorised. It became a question of how
  reality is known, how illusion is recognised, how
  knowledge should shape action, and how a human being
  might live without confusing a limited view with the
  whole.
</p>
        </motion.header>


        {/* ================================================= */}
        {/* ṚTA AND SATYA */}
        {/* ================================================= */}

        <section className="mt-20">

          <div className="grid items-center gap-12 lg:grid-cols-2">

            {/* IMAGE */}

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="relative"
            >

              <div className="overflow-hidden">

                <img
                  src="/images/1.jpg"
                  alt="Ancient Indian wisdom"
                  className="
                    h-[340px]
                    w-full
                    object-cover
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
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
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
                THE COSMIC ARCHITECTURE OF TRUTH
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
                Before truth was
                <br />
                something we said,
                <br />
                it was something we lived.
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
                Early Indian thinkers observed that the world
                was not simply a collection of disconnected
                events. The sun followed its course, seasons
                returned, rivers flowed and life moved through
                cycles of growth and decay.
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
                They described this underlying order through
                the idea of <i>Ṛta</i> — a cosmic rhythm that
                holds existence together.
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
                  Ṛta is the order
                  <br />
                  of existence.
                  <br />
                  Satya is our alignment
                  <br />
                  with that order.
                </p>

              </div>

            </motion.div>

          </div>

        </section>


        {/* ================================================= */}
        {/* SATYA */}
        {/* ================================================= */}

        <section className="mt-24">

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="
              mx-auto
              max-w-3xl
              text-center
            "
          >

            <p
              className="
                font-body
                text-[10px]
                tracking-[0.3em]
                text-[#8B6414]
              "
            >
              SATYA
            </p>

            <h2
              className="
                mt-5
                font-display
                text-3xl
                text-[#07152B]
                md:text-4xl
              "
            >
              Truth as a way of being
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
              <i>Satya</i> comes from the Sanskrit root
              <i> sat</i> — that which exists or is real.
              In this understanding, truth is more than a
              sentence that correctly describes something.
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
              Thought, speech and action should move toward
              reality rather than away from it. Truth therefore
              becomes an active discipline — something practiced
              throughout one's life.
            </p>

          </motion.div>

        </section>


        {/* ================================================= */}
        {/* TRANSITION */}
        {/* ================================================= */}

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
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
            But what happens
            <br />
            when different people
            <br />
            understand reality differently?
          </p>

        </motion.section>


        {/* ================================================= */}
        {/* FOUR TRADITIONS */}
        {/* ================================================= */}

        <section className="mt-24 pb-10">

          <div className="text-center">

            <p
              className="
                font-body
                text-[10px]
                tracking-[0.3em]
                text-[#8B6414]
              "
            >
              FOUR PATHWAYS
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
              Many approaches to truth
            </h2>

            <p
              className="
                mx-auto
                mt-5
                max-w-2xl
                font-body
                text-sm
                leading-7
                text-[#263750]
              "
            >
              Ancient India developed radically different
              answers to the question of what can be known
              and how we should know it.
            </p>

          </div>


          {/* CARDS */}

          <div
            className="
              mt-12
              grid
              gap-5
              sm:grid-cols-2
              lg:grid-cols-4
            "
          >

            {traditions.map((tradition, index) => (

              <motion.button
                key={tradition.title}
                onClick={() => setSelectedTradition(tradition)}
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
                className="
                  group
                  text-left
                  border
                  border-[#07152B]/15
                  bg-[#F8F5ED]/65
                  p-6
                  backdrop-blur-sm
                  transition
                  hover:border-[#8B6414]/60
                "
              >

                <div className="flex items-start justify-between">

                  <p
                    className="
                      font-body
                      text-[9px]
                      tracking-[0.25em]
                      text-[#8B6414]
                    "
                  >
                    {tradition.number}
                  </p>

                  <span
                    className="
                      font-display
                      text-2xl
                      text-[#8B6414]
                    "
                  >
                    {tradition.symbol}
                  </span>

                </div>

                <h3
                  className="
                    mt-6
                    font-display
                    text-xl
                    leading-tight
                    text-[#07152B]
                  "
                >
                  {tradition.title}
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
                  {tradition.subtitle}
                </p>

                <p
                  className="
                    mt-5
                    font-body
                    text-xs
                    leading-6
                    text-[#263750]
                  "
                >
                  {tradition.description}
                </p>

                <div
                  className="
                    mt-6
                    font-body
                    text-[10px]
                    tracking-[0.2em]
                    text-[#8B6414]
                  "
                >
                  EXPLORE →
                </div>

              </motion.button>

            ))}

          </div>

        </section>


        {/* ================================================= */}
        {/* STORY INTRO */}
        {/* ================================================= */}

        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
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
              font-body
              text-[10px]
              tracking-[0.3em]
              text-[#8B6414]
            "
          >
            TRUTH IN ACTION
          </p>

          <h2
            className="
              mt-5
              font-display
              text-3xl
              text-[#07152B]
              md:text-4xl
            "
          >
            Philosophy becomes clearer
            <br />
            when it enters a story.
          </h2>

          <p
            className="
              mt-6
              font-body
              text-sm
              leading-7
              text-[#263750]
            "
          >
            Ancient Indian traditions often explored difficult
            philosophical questions through narratives. Instead
            of simply defining truth, they asked what happens
            when human beings try to live by it.
          </p>

        </motion.section>


        {/* ================================================= */}
        {/* STORIES */}
        {/* ================================================= */}

        <section className="mt-20 pb-24">

          <div className="grid gap-8 lg:grid-cols-2">

            {stories.map((story, index) => (

              <motion.button
                key={story.title}
                onClick={() => setSelectedStory(story)}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -6,
                }}
                className="
                  group
                  overflow-hidden
                  border
                  border-[#07152B]/15
                  bg-[#F8F5ED]/70
                  text-left
                  backdrop-blur-sm
                "
              >

                <div className="relative overflow-hidden">

                  <img
                    src={story.image}
                    alt={story.title}
                    className="
                      h-[280px]
                      w-full
                      object-cover
                      transition
                      duration-700
                      group-hover:scale-105
                    "
                  />

                  <div
                    className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-[#07152B]/50
                      to-transparent
                    "
                  />

                  <p
                    className="
                      absolute
                      bottom-5
                      left-6
                      font-body
                      text-[10px]
                      tracking-[0.3em]
                      text-white
                    "
                  >
                    {story.number}
                  </p>

                </div>

                <div className="p-7">

                  <h3
                    className="
                      font-display
                      text-2xl
                      text-[#07152B]
                    "
                  >
                    {story.title}
                  </h3>

                  <p
                    className="
                      mt-2
                      font-display
                      italic
                      text-[#8B6414]
                    "
                  >
                    {story.subtitle}
                  </p>

                  <p
                    className="
                      mt-5
                      font-body
                      text-xs
                      leading-6
                      text-[#263750]
                    "
                  >
                    {story.story[0]}
                  </p>

                  <div
                    className="
                      mt-6
                      font-body
                      text-[10px]
                      tracking-[0.2em]
                      text-[#8B6414]
                    "
                  >
                    READ THE STORY →
                  </div>

                </div>

              </motion.button>

            ))}

          </div>

        </section>


        {/* ================================================= */}
        {/* FINAL REFLECTION */}
        {/* ================================================= */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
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
            Is truth something
            <br />
            we possess —
            <br />
            or something we approach?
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
            Perhaps wisdom begins
            <br />
            when certainty makes room
            <br />
            for understanding.
          </p>

        </motion.section>

      </div>


      {/* ================================================= */}
      {/* TRADITION MODAL */}
      {/* ================================================= */}

      <AnimatePresence>

        {selectedTradition && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedTradition(null)}
            className="
              fixed
              inset-0
              z-50
              flex
              items-center
              justify-center
              bg-[#07152B]/60
              px-6
              backdrop-blur-sm
            "
          >

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative
                max-h-[85vh]
                w-full
                max-w-2xl
                overflow-y-auto
                border
                border-[#8B6414]/30
                bg-[#F8F5ED]
                p-8
                md:p-10
              "
            >

              <button
                onClick={() => setSelectedTradition(null)}
                className="
                  absolute
                  right-5
                  top-5
                  font-body
                  text-xl
                  text-[#07152B]/60
                  hover:text-[#8B6414]
                "
              >
                ×
              </button>

              <p
                className="
                  font-body
                  text-[10px]
                  tracking-[0.3em]
                  text-[#8B6414]
                "
              >
                {selectedTradition.number}
              </p>

              <h2
                className="
                  mt-5
                  font-display
                  text-3xl
                  text-[#07152B]
                "
              >
                {selectedTradition.title}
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
                {selectedTradition.subtitle}
              </p>

              <p
                className="
                  mt-7
                  font-body
                  text-sm
                  leading-7
                  text-[#263750]
                "
              >
                {selectedTradition.philosophy}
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
                    text-xl
                    italic
                    text-[#07152B]
                  "
                >
                  {selectedTradition.quote}
                </p>

                <p
                  className="
                    mt-2
                    font-body
                    text-xs
                    text-[#263750]
                  "
                >
                  {selectedTradition.quoteMeaning}
                </p>

              </div>

              <button
                onClick={() => setSelectedTradition(null)}
                className="
                  mt-8
                  border
                  border-[#07152B]/20
                  px-5
                  py-2
                  font-body
                  text-[10px]
                  tracking-[0.2em]
                  text-[#07152B]
                  transition
                  hover:border-[#8B6414]
                  hover:text-[#8B6414]
                "
              >
                CLOSE
              </button>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>


      {/* ================================================= */}
      {/* STORY MODAL */}
      {/* ================================================= */}

      <AnimatePresence>

        {selectedStory && (

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedStory(null)}
            className="
              fixed
              inset-0
              z-50
              flex
              items-center
              justify-center
              bg-[#07152B]/65
              px-6
              py-8
              backdrop-blur-sm
            "
          >

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
                y: 20,
              }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative
                max-h-[90vh]
                w-full
                max-w-3xl
                overflow-y-auto
                bg-[#F8F5ED]
              "
            >

              {/* STORY IMAGE */}

              <div className="relative">

                <img
                  src={selectedStory.image}
                  alt={selectedStory.title}
                  className="
                    h-[260px]
                    w-full
                    object-cover
                    md:h-[360px]
                  "
                />

                <div
                  className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-[#07152B]/70
                    to-transparent
                  "
                />

                <button
                  onClick={() => setSelectedStory(null)}
                  className="
                    absolute
                    right-5
                    top-5
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    bg-[#F8F5ED]/90
                    text-xl
                    text-[#07152B]
                  "
                >
                  ×
                </button>

                <div
                  className="
                    absolute
                    bottom-7
                    left-7
                    right-7
                  "
                >

                  <p
                    className="
                      font-body
                      text-[10px]
                      tracking-[0.3em]
                      text-white/80
                    "
                  >
                    {selectedStory.number}
                  </p>

                  <h2
                    className="
                      mt-3
                      font-display
                      text-3xl
                      text-white
                      md:text-4xl
                    "
                  >
                    {selectedStory.title}
                  </h2>

                  <p
                    className="
                      mt-2
                      font-display
                      italic
                      text-[#E8D29A]
                    "
                  >
                    {selectedStory.subtitle}
                  </p>

                </div>

              </div>


              {/* STORY CONTENT */}

              <div className="p-8 md:p-10">

                <div className="space-y-5">

                  {selectedStory.story.map((paragraph, index) => (

                    <p
                      key={index}
                      className="
                        font-body
                        text-sm
                        leading-7
                        text-[#263750]
                      "
                    >
                      {paragraph}
                    </p>

                  ))}

                </div>


                {/* TEACHING */}

                <div
                  className="
                    mt-10
                    border-l-2
                    border-[#8B6414]
                    bg-[#8B6414]/5
                    p-6
                  "
                >

                  <p
                    className="
                      font-body
                      text-[10px]
                      tracking-[0.3em]
                      text-[#8B6414]
                    "
                  >
                    THE TEACHING
                  </p>

                  <p
                    className="
                      mt-4
                      font-display
                      text-xl
                      italic
                      leading-relaxed
                      text-[#07152B]
                    "
                  >
                    {selectedStory.teaching}
                  </p>

                </div>


                {/* PHILOSOPHY */}

                <div className="mt-10">

                  <p
                    className="
                      font-body
                      text-[10px]
                      tracking-[0.3em]
                      text-[#8B6414]
                    "
                  >
                    PHILOSOPHICAL READING
                  </p>

                  <p
                    className="
                      mt-4
                      font-body
                      text-sm
                      leading-7
                      text-[#263750]
                    "
                  >
                    {selectedStory.philosophy}
                  </p>

                </div>


                {/* CONCEPT */}

                <div
                  className="
                    mt-8
                    flex
                    items-center
                    justify-between
                    border-t
                    border-[#07152B]/10
                    pt-6
                  "
                >

                  <p
                    className="
                      font-display
                      text-lg
                      italic
                      text-[#8B6414]
                    "
                  >
                    {selectedStory.concept}
                  </p>

                  <button
                    onClick={() => setSelectedStory(null)}
                    className="
                      border
                      border-[#07152B]/20
                      px-5
                      py-2
                      font-body
                      text-[10px]
                      tracking-[0.2em]
                      text-[#07152B]
                      hover:border-[#8B6414]
                      hover:text-[#8B6414]
                    "
                  >
                    CLOSE
                  </button>

                </div>

              </div>

            </motion.div>

          </motion.div>

        )}

      </AnimatePresence>

    </main>
  );
}

export default AncientTruthPage;