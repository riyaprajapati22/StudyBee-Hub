import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="py-20 md:py-24 bg-gradient-to-b from-yellow-50 via-white to-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">

          <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-medium">
            🐝 About StudyBee Hub
          </span>

          <h1 className="font-luxury text-4xl sm:text-5xl md:text-6xl font-bold mt-6 text-black">
            Your Learning,
            <span className="text-yellow-500">
              {" "}Our Commitment
            </span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            StudyBee Hub provides professional academic support
            services to help students achieve their educational
            goals with confidence and success.
          </p>

        </div>
      </section>

      {/* About Section */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-12">

          <div>
            <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-black">
              Who We Are
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              At StudyBee Hub, we understand the challenges students
              face during their academic journey. Our team provides
              support for assignments, research papers, programming,
              dissertations, presentations, and much more.
            </p>

            <p className="mt-4 text-gray-600 leading-8">
              Our goal is to make academic success more accessible
              through quality guidance, reliable support, and
              timely delivery.
            </p>
          </div>

          <div className="bg-yellow-50 rounded-3xl p-6 sm:p-8 md:p-10 border border-yellow-300">

            <h3 className="text-2xl font-bold text-black">
              Why Students Choose Us
            </h3>

            <div className="space-y-4 mt-6 text-gray-700">

              <p>✅ Expert Academic Support</p>
              <p>✅ 100% Original Work</p>
              <p>✅ Affordable Pricing</p>
              <p>✅ On-Time Delivery</p>
              <p>✅ 24/7 Assistance</p>
              <p>✅ Confidential Service</p>

            </div>

          </div>

        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 md:py-24 bg-yellow-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg border border-yellow-300">

            <h2 className="font-luxury text-3xl font-bold text-black">
              🎯 Our Mission
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              To provide high-quality academic assistance
              that empowers students to excel and achieve
              their full potential.
            </p>

          </div>

          <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg border border-yellow-300">

            <h2 className="font-luxury text-3xl font-bold text-black">
              🚀 Our Vision
            </h2>

            <p className="mt-6 text-gray-600 leading-8">
              To become a trusted academic support platform
              known for excellence, reliability, and student success.
            </p>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-yellow-100 text-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">

          <h2 className="font-luxury text-4xl sm:text-5xl font-bold">
            Ready To Achieve More?
          </h2>

          <p className="mt-6 text-gray-800 text-lg">
            Let StudyBee Hub support your academic journey.
          </p>

          <a
            href="https://wa.me/919602004099"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-yellow-400 text-black px-8 py-4 rounded-2xl font-semibold hover:bg-yellow-300 transition-all duration-300"
          >
            💬 Contact Us
          </a>

        </div>
      </section>

      <Footer />
    </>
  );
}