"use client";

import { motion } from "framer-motion";

const promises = [
  {
    icon: "🏆",
    title: "Quality Assured",
    desc: "Every project is reviewed carefully to ensure top-quality work.",
  },
  {
    icon: "⏰",
    title: "On-Time Delivery",
    desc: "Meet deadlines confidently with our timely support.",
  },
  {
    icon: "🔒",
    title: "Confidential & Secure",
    desc: "Your information and academic work remain completely private.",
  },
  {
    icon: "🎓",
    title: "Expert Academic Support",
    desc: "Guidance from experienced professionals across multiple subjects.",
  },
  {
    icon: "💰",
    title: "Affordable Pricing",
    desc: "Quality academic assistance at student-friendly rates.",
  },
  {
    icon: "🎧",
    title: "24/7 Assistance",
    desc: "Our team is available whenever you need support.",
  },
];

export default function AcademicExcellence() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.7,
          }}
          className="text-center"
        >
          <span className="bg-black text-yellow-400 px-5 py-2 rounded-full font-medium">
            💖 Our Promise
          </span>

          <h2 className="font-luxury text-4xl md:text-6xl font-bold mt-6 text-gray-900">
            Your Success Is Our Priority
          </h2>

          <p className="text-gray-600 mt-5 max-w-3xl mx-auto text-lg">
            We believe every student deserves reliable support,
            quality guidance, and a stress-free academic journey.
          </p>
        </motion.div>

        {/* Cards */}
        <motion.div
          className="grid md:grid-cols-3 gap-8 mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          {promises.map((item) => (
            <motion.div
              key={item.title}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 50,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              transition={{
                duration: 0.6,
              }}
              whileHover={{
                y: -12,
                scale: 1.03,
              }}
              className="
                group
                bg-yellow-50
                rounded-3xl
                p-8
                border
                border-yellow-300
                shadow-lg
                hover:shadow-2xl
                hover:border-yellow-400
              "
            >
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{
                  type: "spring",
                  stiffness: 180,
                }}
                className="
                  w-20
                  h-20
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  bg-yellow-100
                  text-5xl
                "
              >
                {item.icon}
              </motion.div>

              <h3 className="text-2xl font-bold mt-6 text-gray-900">
                {item.title}
              </h3>

              <p className="text-gray-600 mt-4 leading-7">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: 50,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="
            mt-20
            bg-black
            rounded-[32px]
            p-10
            text-center
            shadow-2xl
          "
        >
          <h3 className="text-4xl font-bold text-white">
            Learn • Grow • Achieve
          </h3>

          <p className="text-gray-300 mt-4 max-w-2xl mx-auto">
            Whether it's assignments, research, programming,
            presentations, or academic guidance —
            <span className="text-yellow-400 font-semibold">
              {" "}StudyBee Hub
            </span>
            {" "}is here to support your academic journey.
          </p>
        </motion.div>

      </div>
    </section>
  );
}