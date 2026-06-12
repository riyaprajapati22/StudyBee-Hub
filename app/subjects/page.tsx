import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const subjects = [
  "➗ Mathematics",
  "⚛️ Physics",
  "🧪 Chemistry",
  "🧬 Biology",
  "💻 Computer Science",
  "⚙️ Engineering",
  "💼 Business",
  "🧮 Accounting",
  "📈 Economics",
  "⚖️ Law",
  "🧠 Psychology",
  "🏥 Nursing",
  "📚 All Other Subjects",
];

export default function SubjectsPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-yellow-50 via-white to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">

          <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-medium">
            📚 Subjects We Cover
          </span>

          <h1 className="font-luxury text-4xl sm:text-5xl md:text-6xl font-bold mt-6 text-black">
            Academic Support Across
            <span className="text-yellow-500">
              {" "}Every Subject
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Expert assistance across multiple disciplines,
            helping students achieve academic excellence.
          </p>

        </div>
      </section>

      {/* Subjects Grid */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

            {subjects.map((subject) => (
              <div
                key={subject}
                className="
                  bg-white
                  border
                  border-yellow-200
                  rounded-3xl
                  p-6
                  md:p-8
                  hover:-translate-y-2
                  hover:border-yellow-400
                  hover:shadow-2xl
                  transition-all
                  duration-300
                "
              >
                <h3 className="text-xl md:text-2xl font-bold text-black">
                  {subject}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  Academic guidance, assignments,
                  projects, research support and tutoring.
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Our Promise */}
      <section className="py-20 md:py-24 bg-yellow-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          <div className="bg-yellow-100 border-2 border-yellow-400 text-black rounded-3xl p-6 sm:p-8 md:p-12 text-center shadow-2xl">

            <h2 className="font-luxury text-4xl sm:text-5xl font-bold">
              💛 Our Promise
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10 text-base md:text-lg">

              <div>🏆 Your success is our priority.</div>
              <div>💎 Excellence in every project.</div>

              <div>⏰ We value your time and trust.</div>
              <div>🤝 We are always here to help.</div>

            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">

          <h2 className="font-luxury text-4xl sm:text-5xl font-bold text-black">
            Can't Find Your Subject?
          </h2>

          <p className="mt-6 text-gray-600 text-lg">
            Contact us and we'll connect you with the right expert.
          </p>

          <a
            href="https://wa.me/919602004099"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:bg-yellow-500 hover:text-black transition-all duration-300"
          >
            💬 Contact Us
          </a>

        </div>
      </section>

      <Footer />
    </>
  );
}