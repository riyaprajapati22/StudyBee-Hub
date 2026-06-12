"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "500+",
    label: "Projects Completed",
    icon: "📚",
  },
  {
    number: "200+",
    label: "Happy Students",
    icon: "🎓",
  },
  {
    number: "15+",
    label: "Subjects Covered",
    icon: "📝",
  },
  {
    number: "24/7",
    label: "Support Available",
    icon: "🎧",
  },
];

export default function StatsSection() {
  return (
    <section className="bg-black py-20">
      <div className="max-w-7xl mx-auto px-6">

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              className="
                bg-zinc-900
                border
                border-yellow-500/30
                rounded-3xl
                p-8
                text-center
                hover:border-yellow-500
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <div className="text-4xl mb-4">
                {stat.icon}
              </div>

              <h3 className="text-4xl md:text-5xl font-bold text-yellow-400">
                {stat.number}
              </h3>

              <p className="text-gray-300 mt-3">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}