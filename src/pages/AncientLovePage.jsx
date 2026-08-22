import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const concepts = [
  {
    sanskrit: "Prema",
    hindi: "प्रेम",
    meaning: "Love",
    description:
      "Love as deep affection and connection — a movement toward another without reducing them to possession.",
    image: "/images/love2.png",
    storyTitle: "Savitri and Satyavan",
    storySource: "Mahābhārata",
    story: `Savitri was a princess known not only for her beauty, but for the strength of her mind and the clarity of her heart. When she chose Satyavan as her husband, she knew that his life was destined to be short.

Her father and the sages warned her that Satyavan would die within a year. Yet Savitri did not turn away. She chose him with full knowledge of what lay ahead.

On the day foretold by destiny, Satyavan collapsed while working in the forest. Savitri held him in her arms as Yama, the lord of death, came to take his life.

Savitri followed Yama.

Yama repeatedly asked her to turn back, but she continued walking beside him. Rather than demanding that death release Satyavan, she spoke with wisdom about duty, compassion, righteousness and the nature of a good relationship.

Impressed by her words, Yama offered her several boons — anything except Satyavan's life.

Savitri carefully chose her wishes. Finally, her last boon made it impossible for Yama to fulfil his promise without restoring Satyavan to life.

Yama recognised the depth of her devotion and returned Satyavan's life.

Savitri returned to the forest, where Satyavan awoke in her arms.`,
    teaching:
      "Prema is not merely attachment. Savitri's love is shown through courage, loyalty and the willingness to stand beside another even when certainty disappears."
  },

  {
    sanskrit: "Maitrī",
    hindi: "मैत्री",
    meaning: "Loving-kindness",
    description:
      "A disposition of friendliness and goodwill toward others, extending beyond personal attachment.",
    image: "/images/love3.png",
    storyTitle: "Krishna and Sudama",
    storySource: "Bhāgavata Purāṇa",
    story: `A friendship without expectation.

Sudama and Krishna first met as students in the āśrama of their teacher, Sandipani. Though one would eventually become a great king and the other would live in poverty, during their childhood they were simply two friends.

They studied together, ate together, and shared the hardships of life at the gurukula.

One day, their teacher's wife asked them to collect firewood from the forest. A storm suddenly broke out, and the two boys became separated from the path. They spent the night in the forest, protecting the firewood they had collected so that their teacher's household would not be disappointed.

Years passed.

Krishna became the ruler of Dvārakā, while Sudama remained poor. Sudama had very little to give his family. His wife eventually encouraged him to visit his old friend Krishna.

Sudama felt embarrassed.

What could a poor man possibly take as a gift to a king?

His wife gathered a small handful of poha, flattened rice, and wrapped it in a simple cloth.

When Sudama arrived at Krishna's palace, the guards did not recognise him. But Krishna saw him from a distance.

He immediately ran to meet his childhood friend.

Krishna embraced Sudama and personally welcomed him into the palace. He washed Sudama's feet and seated him with great affection.

Sudama could hardly believe what was happening.

Krishna then noticed the small bundle hidden beneath Sudama's clothes.

"What have you brought for me?" he asked.

Sudama was embarrassed to show such a humble gift.

But Krishna took the bundle joyfully.

He opened it and ate the simple poha as though it were the greatest delicacy in the world.

Sudama never asked Krishna for wealth.

After spending the day with his friend, he returned home.

As he approached his village, he could hardly recognise the place. The small house he had left behind had been transformed, and his family was dressed in beautiful clothes.

Sudama understood what had happened.

But the greatest gift was not the wealth.

It was the friendship that had remained unchanged despite years, distance and differences in status.`,
    teaching:
      "True friendship does not measure worth through wealth, status or what one can give in return. Krishna did not see Sudama as a poor man arriving before a king. He saw the friend he had known as a child."
  },

  {
    sanskrit: "Karuṇā",
    hindi: "करुणा",
    meaning: "Compassion",
    description:
      "The ability to recognise suffering in another and respond with care rather than indifference.",
    image: "/images/love4.jpg",
    storyTitle: "The Buddha and the Sick Monk",
    storySource: "Vinaya tradition",
    story: `One day, the Buddha was walking through the monastery with Ānanda when they came across a monk who was seriously ill.

The monk was lying alone.

His robes and bedding were soiled, and no one had cared for him because the other monks found his illness unpleasant.

The Buddha stopped.

He asked why nobody was looking after the monk.

The other monks explained that the sick man had no family and could not care for himself.

The Buddha then went to the monk himself.

Together with Ānanda, he brought water and washed the man's body. They cleaned his bedding, changed his clothes and made him comfortable.

Afterwards, the Buddha gathered the monks and reminded them that caring for the sick was not separate from spiritual practice.

He told them, in essence, that whoever wishes to care for him should care for the sick.

The lesson was simple: compassion is not an idea to admire from a distance. It is something done with one's own hands.`,
    teaching:
      "Karuṇā begins when another person's suffering becomes something we are willing to respond to. Compassion turns understanding into action."
  },

  {
    sanskrit: "Bhakti",
    hindi: "भक्ति",
    meaning: "Devotion",
    description:
      "Love expressed through devotion, surrender and a relationship with something understood as greater than oneself.",
    image: "/images/love5.jpg",
    storyTitle: "Andal — The Poet of Devotion",
    storySource: "Tamil Bhakti tradition",
    story: `Andal was raised in the temple town of Srivilliputhur by the devotee Vishnuchitta.

From childhood, she developed an intense devotion to Vishnu, whom she regarded not simply as a distant deity, but as the beloved of her heart.

Every day, garlands were prepared for the temple deity.

According to the traditional story, Andal would secretly place the garland around herself before it was offered to Vishnu. She wanted to know whether the garland was beautiful enough for her beloved.

When Vishnuchitta discovered this, he was shocked.

A garland worn by a person was considered unsuitable for the deity. He discarded it and prepared a new one.

But that night, Vishnu appeared to him in a dream and told him that he preferred the garland worn by Andal.

What appeared to be an imperfection had become an expression of intimate devotion.

Andal eventually became one of the most celebrated voices of Tamil Bhakti poetry. Her verses expressed longing, surrender and complete dedication.

Her devotion did not remain an abstract belief. It became poetry, ritual and a way of living.`,
    teaching:
      "Bhakti transforms love into devotion. It is the willingness to give oneself completely to something considered greater than the individual self."
  },

  {
    sanskrit: "Ātman",
    hindi: "आत्मन्",
    meaning: "The Self",
    description:
      "The deeper self explored in Indian philosophy — raising the question of what remains when our changing identities fall away.",
    image: "/images/5.webp",
    storyTitle: "Nachiketa and Yama",
    storySource: "Kaṭha Upaniṣad",
    story: `Nachiketa was a young boy whose father performed a great sacrifice.

During the ceremony, Nachiketa noticed that his father was giving away old and useless cattle.

The boy began to question the meaning of the sacrifice.

He asked his father, "To whom will you give me?"

Angered by the repeated question, his father finally replied, "To Death."

Nachiketa took his father's words seriously and went to the house of Yama, the lord of death.

Yama was away, and Nachiketa waited for three days without food or water.

When Yama returned, he was impressed by the boy's determination and offered him three wishes.

For his first wish, Nachiketa asked that his father forgive him and welcome him home.

For his second, he asked to understand the sacred fire.

For his third, he asked the question that mattered most:

"What happens to a person after death?"

Yama tried to tempt him with wealth, long life, kingdoms and pleasures.

Nachiketa refused.

He understood that all these things eventually disappear.

He wanted knowledge of what does not perish.

Yama then began teaching him about the Ātman — the deeper Self that is not simply the changing body, possessions or identity.

The boy's journey therefore became a journey inward: from fear of death toward knowledge of what lies beyond what constantly changes.`,
    teaching:
      "Ātman asks perhaps the deepest question of all: Who are we beneath everything that changes? Love of the Self begins with the courage to look inward."
  },
];

function AncientLovePage() {
  const [selectedConcept, setSelectedConcept] = useState(null);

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
          opacity: 0.45,
        }}
      />

      {/* SOFT VEIL */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          bg-[#F8F5ED]/65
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
            Prema · Maitrī · Karuṇā · Bhakti · Ātman
          </p>
        </motion.header>

        {/* ================================================= */}
        {/* FIRST STORY */}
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
                  src="/images/love1.jpg"
                  alt="Ancient Indian philosophy and the idea of love"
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

            {/* STORY */}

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
                THE FIRST STORY OF SEPARATION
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
                Before there was
                <br />
                “you” and “me,”
                <br />
                there was One.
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
                In the <i>Bṛhadāraṇyaka Upaniṣad</i>, the
                primordial Self is imagined as existing alone.
                It recognises that it is alone and moves toward
                the possibility of another.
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
                The text then describes a division into two —
                an evocative image of how unity gives rise to
                relationship.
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
                  Where there is separation,
                  <br />
                  there is a possibility
                  <br />
                  of seeking connection.
                </p>

              </div>

            </motion.div>

          </div>

        </section>

        {/* ================================================= */}
        {/* MOVEMENT FROM ONE TO ANOTHER */}
        {/* ================================================= */}

        <section className="mt-24">

          <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >

              <p
                className="
                  font-body
                  text-[10px]
                  tracking-[0.3em]
                  text-[#8B6414]
                "
              >
                A QUESTION OF CONNECTION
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
                What happens
                <br />
                when One becomes
                <br />
                another?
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
                The Upaniṣadic image can be read not simply as
                a story of creation, but as a meditation on
                relationship.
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
                Once there is an “other”, there is the possibility
                of recognition, longing, intimacy and connection.
              </p>

            </motion.div>

            {/* VISUAL */}

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="
                relative
                flex
                h-[320px]
                items-center
                justify-center
                overflow-hidden
                border
                border-[#07152B]/10
                bg-[#F8F5ED]/50
                backdrop-blur-sm
              "
            >

              <motion.div
                animate={{
                  scale: [1, 1.15, 1],
                  opacity: [0.15, 0.3, 0.15],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  h-40
                  w-40
                  rounded-full
                  bg-[#8B6414]/20
                  blur-2xl
                "
              />

              <motion.div
                animate={{
                  x: [-35, -55, -35],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  left-[32%]
                  flex
                  h-28
                  w-28
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#8B6414]/60
                  bg-[#F8F5ED]/80
                  backdrop-blur-sm
                "
              >

                <span
                  className="
                    font-display
                    text-lg
                    text-[#07152B]
                  "
                >
                  SELF
                </span>

              </motion.div>

              <motion.div
                animate={{
                  x: [35, 55, 35],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  right-[32%]
                  flex
                  h-28
                  w-28
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#8B6414]/60
                  bg-[#F8F5ED]/80
                  backdrop-blur-sm
                "
              >

                <span
                  className="
                    font-display
                    text-lg
                    text-[#07152B]
                  "
                >
                  OTHER
                </span>

              </motion.div>

              <motion.div
                animate={{
                  opacity: [0.2, 0.7, 0.2],
                  scaleX: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="
                  absolute
                  h-px
                  w-24
                  bg-[#8B6414]
                "
              />

            </motion.div>

          </div>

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
            From the search for unity
            <br />
            emerges many ideas of love
            <br />
            in Indian philosophy.
          </p>

        </motion.section>

        {/* ================================================= */}
        {/* FIVE CONCEPTS */}
        {/* ================================================= */}

        <section className="mt-24 pb-20">

          <div className="text-center">

            <p
              className="
                font-body
                text-[10px]
                tracking-[0.3em]
                text-[#8B6414]
              "
            >
              FIVE EXPRESSIONS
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
              Many ways of understanding love
            </h2>

            <p
              className="
                mt-4
                font-body
                text-sm
                text-[#263750]
              "
            >
              Choose a tradition and enter its story.
            </p>

          </div>

          {/* ================================================= */}
          {/* CONCEPT CARDS */}
          {/* ================================================= */}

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
                key={concept.sanskrit}
                type="button"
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
                  y: -8,
                }}
                whileTap={{
                  scale: 0.98,
                }}
                className="
                  group
                  cursor-pointer
                  border
                  border-[#07152B]/15
                  bg-[#F8F5ED]/70
                  p-6
                  text-left
                  backdrop-blur-sm
                  transition
                  hover:border-[#8B6414]/60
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
                  "
                >
                  {concept.sanskrit}
                </h3>

                <p
                  className="
                    mt-1
                    font-display
                    text-lg
                    italic
                    text-[#8B6414]
                  "
                >
                  {concept.hindi}
                </p>

                <p
                  className="
                    mt-3
                    font-body
                    text-xs
                    font-semibold
                    tracking-wide
                    text-[#263750]
                  "
                >
                  {concept.meaning}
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
                    mt-6
                    flex
                    items-center
                    gap-2
                    font-body
                    text-[10px]
                    font-semibold
                    tracking-[0.15em]
                    text-[#8B6414]
                  "
                >
                  READ STORY

                  <span
                    className="
                      transition-transform
                      group-hover:translate-x-1
                    "
                  >
                    →
                  </span>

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
            className="
              fixed
              inset-0
              z-50
              flex
              items-center
              justify-center
              bg-[#07152B]/60
              p-4
              backdrop-blur-md
            "
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedConcept(null)}
          >

            <motion.div
              initial={{
                opacity: 0,
                y: 40,
                scale: 0.96,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 30,
                scale: 0.97,
              }}
              transition={{
                duration: 0.35,
              }}
              onClick={(event) => event.stopPropagation()}
              className="
                relative
                max-h-[92vh]
                w-full
                max-w-5xl
                overflow-y-auto
                bg-[#F8F5ED]
                shadow-2xl
              "
            >

              {/* CLOSE */}

              <button
                type="button"
                onClick={() => setSelectedConcept(null)}
                className="
                  absolute
                  right-5
                  top-5
                  z-20
                  flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  border
                  border-[#F8F5ED]/70
                  bg-[#07152B]/60
                  text-xl
                  text-[#F8F5ED]
                  backdrop-blur-sm
                  transition
                  hover:bg-[#07152B]
                "
              >
                ×
              </button>

              <div className="grid lg:grid-cols-2">

                {/* ================================================= */}
                {/* STORY IMAGE */}
                {/* ================================================= */}

                <div
                  className="
                    relative
                    flex
                    min-h-[350px]
                    items-center
                    justify-center
                    overflow-hidden
                    bg-[#EDE5D4]
                    p-4
                    lg:min-h-[650px]
                    lg:p-8
                  "
                >

                  <img
                    src={selectedConcept.image}
                    alt={selectedConcept.storyTitle}
                    className="
                      relative
                      z-10
                      max-h-[500px]
                      max-w-full
                      object-contain
                      lg:max-h-[590px]
                    "
                  />

                  {/* Soft background */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-0
                      bg-[#8B6414]/5
                    "
                  />

                  {/* Subtle frame */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-4
                      border
                      border-[#8B6414]/20
                      lg:inset-6
                    "
                  />

                  {/* Image overlay */}

                  <div
                    className="
                      pointer-events-none
                      absolute
                      inset-x-0
                      bottom-0
                      z-20
                      h-40
                      bg-gradient-to-t
                      from-[#07152B]/75
                      via-[#07152B]/20
                      to-transparent
                    "
                  />

                  <div
                    className="
                      absolute
                      bottom-8
                      left-8
                      right-8
                      z-30
                      text-[#F8F5ED]
                    "
                  >

                    <p
                      className="
                        font-body
                        text-[10px]
                        tracking-[0.3em]
                        text-[#E7C978]
                      "
                    >
                      {selectedConcept.sanskrit.toUpperCase()}
                    </p>

                    <h2
                      className="
                        mt-3
                        font-display
                        text-3xl
                        md:text-4xl
                      "
                    >
                      {selectedConcept.storyTitle}
                    </h2>

                    <p
                      className="
                        mt-2
                        font-body
                        text-xs
                        tracking-wide
                        text-[#F8F5ED]/80
                      "
                    >
                      {selectedConcept.storySource}
                    </p>

                  </div>

                </div>

                {/* ================================================= */}
                {/* STORY CONTENT */}
                {/* ================================================= */}

                <div
                  className="
                    p-7
                    md:p-10
                    lg:p-12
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
                    AN ANCIENT STORY
                  </p>

                  <h3
                    className="
                      mt-4
                      font-display
                      text-3xl
                      text-[#07152B]
                    "
                  >
                    {selectedConcept.sanskrit}
                  </h3>

                  <div
                    className="
                      mt-7
                      space-y-5
                    "
                  >

                    {selectedConcept.story
                      .split("\n\n")
                      .map((paragraph, index) => (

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
                      THE TEACHING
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
                      {selectedConcept.teaching}
                    </p>

                  </div>

                  {/* CLOSE BUTTON */}

                  <button
                    type="button"
                    onClick={() => setSelectedConcept(null)}
                    className="
                      mt-8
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
                      hover:border-[#8B6414]
                      hover:text-[#8B6414]
                    "
                  >
                    CLOSE STORY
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

export default AncientLovePage;