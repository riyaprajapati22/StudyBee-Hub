"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const mailtoLink = `mailto:studybeehub28@gmail.com?subject=${encodeURIComponent(
      form.subject
    )}&body=${encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
    )}`;

    window.location.href = mailtoLink;
  };

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="py-24 bg-gradient-to-b from-yellow-50 via-white to-white">
        <div className="max-w-5xl mx-auto px-6 text-center">

          <span className="bg-yellow-200 text-yellow-700 px-4 py-2 rounded-full font-medium">
            💬 Contact Us
          </span>

          <h1 className="font-luxury text-5xl md:text-6xl font-bold mt-6 text-black">
            Let's Discuss Your{" "}
            <span className="text-yellow-500">Academic Needs</span>
          </h1>

          <p className="mt-6 text-xl text-gray-600">
            Have questions? Need assistance? We're here to help.
          </p>

        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid md:grid-cols-3 gap-8">

            <a
              href="tel:+919602004099"
              className="bg-white border border-yellow-300 rounded-3xl p-8 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-2xl font-bold text-black">Call Us</h3>
              <p className="mt-4 text-gray-600">+91 96020 04099</p>
            </a>

            <a
              href="mailto:studybeehub28@gmail.com"
              className="bg-white border border-yellow-300 rounded-3xl p-8 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-5xl mb-4">📧</div>
              <h3 className="text-2xl font-bold text-black">Email Us</h3>
              <p className="mt-4 text-gray-600 break-all">
                studybeehub28@gmail.com
              </p>
            </a>

            <a
              href="https://wa.me/919602004099"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-yellow-300 rounded-3xl p-8 text-center hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-5xl mb-4">💬</div>
              <h3 className="text-2xl font-bold text-black">WhatsApp</h3>
              <p className="mt-4 text-gray-600">Fastest Response</p>
            </a>

          </div>

        </div>
      </section>

      {/* Form */}
      <section className="py-24 bg-yellow-50">
        <div className="max-w-3xl mx-auto px-6">

          <div className="bg-white rounded-3xl p-10 shadow-xl border border-yellow-200">

            <h2 className="text-4xl font-bold text-center text-black">
              Send Us A Message
            </h2>

            <form
              className="space-y-6 mt-10 text-yellow-700"
              onSubmit={handleSubmit}
            >

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full p-4 rounded-xl border border-yellow-200 focus:outline-none focus:border-yellow-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={form.email}
                onChange={handleChange}
                className="w-full p-4 rounded-xl border border-yellow-200 focus:outline-none focus:border-yellow-500"
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={form.subject}
                onChange={handleChange}
                className="w-full p-4 rounded-xl border border-yellow-200 focus:outline-none focus:border-yellow-500"
              />

              <textarea
                name="message"
                rows={5}
                placeholder="Tell us about your requirement..."
                value={form.message}
                onChange={handleChange}
                className="w-full p-4 rounded-xl border border-yellow-200 focus:outline-none focus:border-yellow-500"
              />

              <button
                type="submit"
                className="w-full bg-black text-white py-4 rounded-xl font-semibold hover:bg-yellow-500 hover:text-black transition-all duration-300"
              >
                Send Message 🚀
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-yellow-100 text-black">
        <div className="max-w-4xl mx-auto px-6 text-center">

          <h2 className="text-5xl font-bold">
            Ready To Get Started?
          </h2>

          <p className="mt-6 text-gray-800 text-lg">
            Let StudyBee Hub help you achieve academic success.
          </p>

          <a
            href="https://wa.me/919602004099"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-yellow-400 text-black px-8 py-4 rounded-2xl font-semibold hover:bg-yellow-300 transition-all duration-300"
          >
            💬 Chat On WhatsApp
          </a>

        </div>
      </section>

      <Footer />
    </>
  );
}