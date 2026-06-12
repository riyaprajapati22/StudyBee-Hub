import FadeIn from "./FadeIn";

export default function SubjectsPreview() {
  const subjects = [
    "➗ Mathematics",
    "⚛️ Physics",
    "🧪 Chemistry",
    "🧬 Biology",
    "💻 Computer Science",
    "⚙️ Engineering",
    "💼 Business",
    "📈 Economics",
    "🧮 Accounting",
    "⚖️ Law",
    "🧠 Psychology",
    "🏥 Nursing",
  ];

  return (
    <FadeIn>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center">

            <span className="bg-black text-yellow-400 px-4 py-2 rounded-full font-medium">
              📚 Subjects Covered
            </span>

            <h2 className="font-luxury text-5xl font-bold mt-6 text-black">
              Experts Across Every Subject
            </h2>

            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              From mathematics to business studies, our experts
              provide academic support across multiple disciplines.
            </p>

          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6 mt-16">

            {subjects.map((subject) => (
              <div
                key={subject}
                className="
                  bg-yellow-50
                  border
                  border-yellow-200
                  rounded-2xl
                  p-6
                  text-center
                  font-semibold
                  shadow-md
                  hover:shadow-2xl
                  hover:border-yellow-400
                  hover:-translate-y-3
                  transition-all
                  duration-300
                  text-black
                "
              >
                {subject}
              </div>
            ))}

          </div>

        </div>
      </section>
    </FadeIn>
  );
}