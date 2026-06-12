import FadeIn from "./FadeIn";

export default function ServicesPreview() {
  const services = [
    "Homework Help",
    "Assignments",
    "Project Reports",
    "Dissertation & Thesis",
    "Research Papers",
    "Case Study Analysis",
    "Essay Writing",
    "Presentations",
    "Programming Help",
    "Data Analysis",
    "Proofreading",
    "Exam Preparation",
  ];

  return (
    <FadeIn>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-medium">
              🎓 Our Services
            </span>

            <h2 className="font-luxury text-5xl font-bold mt-6 text-black">
              Academic Support Services
            </h2>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Professional academic assistance designed to help
              students excel in every stage of their educational journey.
            </p>

          </div>

          <div className="grid md:grid-cols-3 gap-6 mt-16">

            {services.map((service) => (
              <div
                key={service}
                className="
                  bg-yellow-50
                  border
                  border-yellow-200
                  rounded-3xl
                  p-6
                  shadow-md
                  hover:shadow-2xl
                  hover:border-yellow-400
                  hover:-translate-y-3
                  transition-all
                  duration-300
                "
              >
                <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center text-2xl mb-4">
                  📚
                </div>

                <h3 className="text-xl font-semibold text-black">
                  {service}
                </h3>

                <p className="mt-3 text-gray-600">
                  High-quality assistance with expert guidance,
                  originality, and timely delivery.
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>
    </FadeIn>
  );
}