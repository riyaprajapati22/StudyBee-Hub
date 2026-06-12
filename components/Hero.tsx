import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-yellow-50 via-white to-white py-16 md:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Left Side */}
        <div>

          <span className="inline-flex items-center gap-2 bg-yellow-200 text-yellow-700 px-4 py-2 rounded-full font-medium text-sm sm:text-base">
            🐝 StudyBee Hub
          </span>

          <h1 className="mt-8 leading-none">
            <span
              className="
                block
                font-luxury
                text-black
                text-4xl
                sm:text-5xl
                md:text-6xl
                font-bold
                tracking-tight
              "
            >
              Your Learning,
            </span>

            <span
              className="
                block
                font-luxury
                italic
                text-yellow-500
                text-4xl
                sm:text-5xl
                md:text-6xl
                font-bold
                mt-2
              "
            >
              Our Commitment.
            </span>
          </h1>

          <p className="mt-8 text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed">
            One Stop Solution For All Your Academic Needs.
            Get expert help with assignments, homework,
            research papers, programming, dissertations,
            presentations, and much more.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-10">

            <Link
              href="/services"
              className="bg-yellow-200 hover:bg-yellow-500 hover:text-black text-yellow-700 px-8 py-4 rounded-2xl font-semibold transition-all duration-300 text-center"
            >
              Explore Services
            </Link>

            <Link
              href="/contact"
              className="border-2 border-yellow-400 text-yellow-700 hover:bg-yellow-400 hover:text-black px-8 py-4 rounded-2xl font-semibold transition-all duration-300 text-center"
            >
              Contact Us
            </Link>

          </div>

          <div className="grid grid-cols-2 gap-4 mt-12 text-gray-700 font-medium text-sm sm:text-base">

            <div>✅ 100% Original Work</div>
            <div>⏰ On-Time Delivery</div>
            <div>📚 All Subjects Covered</div>
            <div>🔒 Confidential Service</div>

          </div>

        </div>

        {/* Right Side */}
        <div>

          <div className="bg-white border border-yellow-200 rounded-3xl shadow-2xl p-6 sm:p-8">

            <div className="text-center">

              <div className="mb-6 flex justify-center">
                <Image
                  src="/logo.png"
                  alt="StudyBee Hub"
                  width={180}
                  height={180}
                  className="
                    w-32 h-32
                    sm:w-40 sm:h-40
                    md:w-[180px] md:h-[180px]
                    rounded-full
                    border-4
                    border-yellow-300
                    bg-white
                    shadow-2xl
                    hover:scale-105
                    transition-all
                    duration-300
                  "
                />
              </div>

              <h2 className="font-luxury text-3xl sm:text-4xl font-bold text-black">
                Study <span className="text-yellow-500">Bee</span> Hub
              </h2>

              <p className="text-gray-500 mt-3">
                Learn • Grow • Achieve
              </p>

            </div>

            <div className="grid grid-cols-2 gap-4 mt-10 text-black">

              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-center font-semibold">
                📚 Homework Help
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-center font-semibold">
                💻 Programming
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-center font-semibold">
                📝 Assignments
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-center font-semibold">
                🎓 Dissertation
              </div>

            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6">

              <div className="bg-yellow-100 text-black rounded-xl p-3 text-center text-sm">
                Mathematics
              </div>

              <div className="bg-yellow-100 text-black rounded-xl p-3 text-center text-sm">
                Physics
              </div>

              <div className="bg-yellow-100 text-black rounded-xl p-3 text-center text-sm">
                Chemistry
              </div>

              <div className="bg-yellow-100 text-black rounded-xl p-3 text-center text-sm">
                Biology
              </div>

              <div className="bg-yellow-100 text-black rounded-xl p-3 text-center text-sm">
                Business
              </div>

              <div className="bg-yellow-100 text-black rounded-xl p-3 text-center text-sm">
                + More
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}