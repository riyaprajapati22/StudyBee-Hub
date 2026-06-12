"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const trustPoints = [
  "Original Work",
  "On-Time Delivery",
  "24/7 Support",
  "Confidential Service",
];

export default function ContactCTA() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-yellow-50">
      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-black text-yellow-400 px-5 py-2 rounded-full font-medium">
            💖 Get Started Today
          </span>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-6"
        >
          <h2 className=" font-luxury text-4xl md:text-6xl font-bold text-black">
            Ready To Achieve
            <span className="text-yellow-500">
              {" "}Academic Success?
            </span>
          </h2>

          <p className="mt-6 text-gray-600 text-lg max-w-3xl mx-auto">
            Whether you need help with assignments, research papers,
            programming, dissertations, presentations, or academic projects,
            StudyBee Hub is here to support your journey.
          </p>
        </motion.div>

        {/* Trust Cards */}
        <motion.div
          className="grid md:grid-cols-4 gap-5 mt-12"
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
          {trustPoints.map((point) => (
            <motion.div
              key={point}
              variants={{
                hidden: {
                  opacity: 0,
                  y: 30,
                },
                visible: {
                  opacity: 1,
                  y: 0,
                },
              }}
              whileHover={{
                y: -8,
                scale: 1.03,
              }}
              className="
                bg-white
                border
                border-yellow-200
                rounded-2xl
                p-5
                shadow-md
                hover:border-yellow-400
                hover:shadow-xl
                font-semibold
                text-black
              "
            >
              {point}
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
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
            delay: 0.2,
          }}
          className="flex flex-col md:flex-row justify-center gap-4 mt-14"
        >
          <a
            href="tel:+919602004099"
            className="
              bg-yellow-400
              hover:bg-yellow-500
              text-black
              px-8
              py-4
              rounded-2xl
              font-semibold
              transition-all
              duration-300
              hover:scale-105
              shadow-lg
            "
          >
            📞 Call Now
          </a>

          <a
            href="https://wa.me/919602004099"
            target="_blank"
            rel="noopener noreferrer"
            className="
              bg-black
              text-white
              px-8
              py-4
              rounded-2xl
              font-semibold
              transition-all
              duration-300
              hover:scale-105
              hover:bg-gray-900
            "
          >
            💬 WhatsApp Us
          </a>

          <Link
            href="/contact"
            className="
              border-2
              border-yellow-400
              text-black
              px-8
              py-4
              rounded-2xl
              font-semibold
              transition-all
              duration-300
              hover:bg-yellow-400
              hover:scale-105
            "
          >
            Contact Page
          </Link>
        </motion.div>

      </div>
    </section>
  );
}