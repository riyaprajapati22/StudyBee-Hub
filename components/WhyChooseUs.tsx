"use client";

import { motion } from "framer-motion";

const features = [
  {
    icon: "✅",
    title: "100% Original Work",
  },
  {
    icon: "⏰",
    title: "On-Time Delivery",
  },
  {
    icon: "🔒",
    title: "Confidential Service",
  },
  {
    icon: "🎓",
    title: "Subject Experts",
  },
  {
    icon: "💰",
    title: "Affordable Pricing",
  },
  {
    icon: "📚",
    title: "All Subjects Covered",
  },
  {
    icon: "🎧",
    title: "24/7 Support",
  },
  {
    icon: "🔄",
    title: "Free Revisions",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-gradient-to-b bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="bg-black text-yellow-400 px-5 py-2 rounded-full font-medium">
            ⭐ Why Choose Us
          </span>

          <h2 className="font-luxury text-5xl md:text-6xl font-bold mt-6 text-black">
            Trusted By Students Worldwide
          </h2>

          <p className="mt-5 text-gray-600 max-w-2xl mx-auto text-lg">
            We focus on quality, reliability, affordability,
            and academic excellence in everything we do.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 40,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              transition={{ duration: 0.5 }}
              whileHover={{
                y: -10,
                scale: 1.03,
              }}
              className="
                bg-white
                border
                border-yellow-200
                rounded-3xl
                p-8
                text-center
                shadow-lg
                hover:shadow-2xl
                hover:border-yellow-400
              "
            >
              <div
                className="
                  w-16
                  h-16
                  mx-auto
                  flex
                  items-center
                  justify-center
                  rounded-2xl
                  bg-yellow-100
                  text-3xl
                "
              >
                {feature.icon}
              </div>

              <h3 className="mt-5 text-xl font-bold text-black">
                {feature.title}
              </h3>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}