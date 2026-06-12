const testimonials = [
  {
    name: "Computer Science Student",
    university: "Engineering Program",
    review:
      "The programming assistance was excellent. Everything was explained clearly and delivered before the deadline.",
  },
  {
    name: "MBA Student",
    university: "Business Studies",
    review:
      "Professional support, great communication, and high-quality work. Highly recommended.",
  },
  {
    name: "Master's Student",
    university: "Research Project",
    review:
      "The dissertation guidance helped me complete my project confidently and on time.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <span className="bg-yellow-100 text-black border-2 border-yellow-300 px-4 py-2 rounded-full font-medium">
            ⭐ Student Reviews
          </span>

          <h2 className="text-5xl font-bold mt-6 text-gray-900">
            What Our Students Say
          </h2>

          <p className="text-gray-600 mt-4">
            Trusted by learners across different subjects and programs.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item) => (
            <div
              key={item.name}
              className="bg-yellow-50 rounded-3xl p-8 border border-yellow-300 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <div className="text-yellow-500 text-xl mb-4">
                ⭐⭐⭐⭐⭐
              </div>

              <p className="text-gray-700 leading-relaxed">
                "{item.review}"
              </p>

              <div className="mt-6">
                <h3 className="font-semibold text-gray-900">
                  {item.name}
                </h3>

                <p className="text-sm text-gray-500">
                  {item.university}
                </p>
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}