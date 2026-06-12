import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>

            <h2 className="font-luxury text-2xl sm:text-3xl font-bold">
              Study <span className="text-yellow-400">Bee</span> Hub
            </h2>

            <p className="text-gray-400 mt-4 leading-relaxed">
              Helping students succeed through quality academic support,
              expert guidance, and reliable academic solutions.
            </p>

          </div>

          {/* Links */}
          <div>

            <h3 className="text-lg font-bold text-yellow-400 mb-4">
              Quick Links
            </h3>

            <div className="space-y-3">

              <Link href="/" className="block hover:text-yellow-400 transition">
                Home
              </Link>

              <Link href="/about" className="block hover:text-yellow-400 transition">
                About
              </Link>

              <Link href="/services" className="block hover:text-yellow-400 transition">
                Services
              </Link>

              <Link href="/subjects" className="block hover:text-yellow-400 transition">
                Subjects
              </Link>

              <Link href="/contact" className="block hover:text-yellow-400 transition">
                Contact
              </Link>

            </div>

          </div>

          {/* Contact */}
          <div>

            <h3 className="text-lg font-bold text-yellow-400 mb-4">
              Contact
            </h3>

            <div className="space-y-3 text-gray-400">

              <a
                href="tel:+919602004099"
                className="block hover:text-yellow-400 transition"
              >
                📞 +91 96020 04099
              </a>

              <a
                href="mailto:studybeehub28@gmail.com"
                className="block hover:text-yellow-400 transition break-all"
              >
                📧 studybeehub28@gmail.com
              </a>

            </div>

          </div>

        </div>

        <div className="border-t border-gray-800 mt-12 pt-6 text-center text-sm text-gray-500">
          © 2026 StudyBee Hub. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}