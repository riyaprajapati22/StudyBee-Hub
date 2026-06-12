import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  "📚 Homework Help",
  "📝 Assignments",
  "📋 Project Reports",
  "🎓 Dissertation & Thesis",
  "🔍 Research Paper Writing",
  "📖 Case Study Analysis",
  "✍️ Essay Writing",
  "🎨 PPTs & Presentations",
  "💻 Programming Help",
  "📊 Data Analysis",
  "📑 Proofreading & Editing",
  "📚 Referencing (APA, MLA)",
  "❓ Exam & Quiz Help",
  "🗒️ Notes & Mind Maps",
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-yellow-50 via-white to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">

          <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-medium">
            💛 Our Services
          </span>

          <h1 className="font-luxury text-4xl sm:text-5xl md:text-6xl font-bold mt-6 text-black">
            Academic Support
            <span className="text-yellow-500">
              {" "}For Every Need
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Professional academic assistance across a wide range
            of subjects and project types. Big or small,
            we've got you covered.
          </p>

        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">

            {services.map((service) => (
              <div
                key={service}
                className="
                  bg-yellow-50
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
                <h3 className="text-xl md:text-2xl font-semibold text-black">
                  {service}
                </h3>

                <p className="mt-4 text-gray-600 leading-7">
                  Expert support delivered with quality,
                  confidentiality, accuracy, and timely delivery.
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Banner */}
      <section className="py-20 md:py-24 bg-yellow-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">

          <div className="bg-black text-white rounded-3xl p-6 sm:p-8 md:p-12 text-center shadow-2xl">

            <div className="text-5xl md:text-6xl mb-4">
              🚀
            </div>

            <h2 className="font-luxury text-3xl sm:text-4xl md:text-5xl font-bold">
              Big or Small,
              <br />
              We Handle It All!
            </h2>

            <p className="mt-6 text-gray-300 text-base md:text-lg max-w-3xl mx-auto">
              From simple assignments to complex dissertations,
              our experts are ready to assist you every step
              of the way.
            </p>

          </div>

        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          <h2 className="font-luxury text-4xl sm:text-5xl font-bold text-center text-black">
            Why Choose StudyBee Hub?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-16 text-black">

            <div className="bg-yellow-50 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              ✅ 100% Original & Plagiarism-Free Work
            </div>

            <div className="bg-yellow-50 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              🎓 Expert Writers In All Subjects
            </div>

            <div className="bg-yellow-50 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              📚 Well-Researched Content
            </div>

            <div className="bg-yellow-50 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              ⏰ On-Time Delivery
            </div>

            <div className="bg-yellow-50 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              💰 Affordable Pricing
            </div>

            <div className="bg-yellow-50 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              🎧 24/7 Customer Support
            </div>

            <div className="bg-yellow-50 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              🔒 Confidential & Secure
            </div>

            <div className="bg-yellow-50 rounded-2xl p-6 hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
              🔄 Unlimited Revisions
            </div>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-yellow-100 text-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">

          <h2 className="font-luxury text-4xl sm:text-5xl font-bold">
            Need Academic Assistance?
          </h2>

          <p className="mt-6 text-gray-800 text-lg">
            Contact us today and let our experts help you
            achieve your academic goals.
          </p>

          <a
            href="https://wa.me/919602004099"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-yellow-400 text-black px-8 py-4 rounded-2xl font-semibold hover:bg-yellow-300 transition-all duration-300"
          >
            💬 Chat on WhatsApp
          </a>

        </div>
      </section>

      <Footer />
    </>
  );
}