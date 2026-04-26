"use client";

import { FormEvent, useState } from "react";

export default function Contact() {
  const [status, setStatus] = useState<null | "idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  }

  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-cyan-400 mb-6">
          Get In Touch
        </h1>
        <p className="text-xl text-gray-300 max-w-3xl">
          Have questions about our robotics solutions? Ready to discuss your project? We&apos;d love to hear from you!
        </p>
      </section>

      {/* Contact Information */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {/* Email */}
          <div className="bg-slate-800/50 backdrop-blur border border-yellow-500/20 rounded-xl p-8 text-center hover:border-yellow-500/50 transition">
            <div className="text-5xl mb-4">📧</div>
            <h3 className="text-2xl font-bold text-yellow-400 mb-2">Email</h3>
            <a
              href="mailto:aajay7546@gmail.com"
              className="text-gray-300 hover:text-yellow-400 transition text-lg"
            >
              aajay7546@gmail.com
            </a>
          </div>

          {/* Phone */}
          <div className="bg-slate-800/50 backdrop-blur border border-yellow-500/20 rounded-xl p-8 text-center hover:border-yellow-500/50 transition">
            <div className="text-5xl mb-4">📞</div>
            <h3 className="text-2xl font-bold text-yellow-400 mb-2">Phone</h3>
            <a
              href="tel:+917546888562"
              className="text-gray-300 hover:text-yellow-400 transition text-lg"
            >
              +91 7546888562
            </a>
          </div>

          {/* Location */}
          <div className="bg-slate-800/50 backdrop-blur border border-yellow-500/20 rounded-xl p-8 text-center hover:border-yellow-500/50 transition">
            <div className="text-5xl mb-4">📍</div>
            <h3 className="text-2xl font-bold text-yellow-400 mb-2">Based In</h3>
            <p className="text-gray-300 text-lg">India</p>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-slate-800/50 backdrop-blur border border-yellow-500/20 rounded-xl p-12">
          <h2 className="text-3xl font-bold text-white mb-8">Send Us a Message</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-gray-300 font-semibold mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your name"
                  className="w-full bg-slate-900/50 border border-yellow-500/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 transition"
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-gray-300 font-semibold mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  placeholder="your@email.com"
                  className="w-full bg-slate-900/50 border border-yellow-500/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 transition"
                  required
                />
              </div>
            </div>

            <div>
              <label htmlFor="phone" className="block text-gray-300 font-semibold mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                placeholder="+91 XXXXXXXXXX"
                className="w-full bg-slate-900/50 border border-yellow-500/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 transition"
              />
            </div>

            <div>
              <label htmlFor="subject" className="block text-gray-300 font-semibold mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                placeholder="What is this about?"
                className="w-full bg-slate-900/50 border border-yellow-500/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 transition"
                required
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-gray-300 font-semibold mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                placeholder="Tell us more about your inquiry..."
                className="w-full bg-slate-900/50 border border-yellow-500/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-500/50 transition resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-yellow-600 hover:bg-yellow-700 text-white py-3 rounded-lg font-semibold transition text-lg disabled:opacity-60"
            >
              {status === "sending" ? "Sending..." : "Send Message"}
            </button>

            {status === "sent" && <p className="text-green-400 mt-2">Message sent — we will get back to you shortly.</p>}
            {status === "error" && <p className="text-red-400 mt-2">There was an error sending your message. Please try again later.</p>}
          </form>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="text-4xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
        <div className="space-y-6">
          {[
            {
              question: "What products does TRISHIVRA offer?",
              answer: "TRISHIVRA specializes in three main products: Security Robot for advanced surveillance, Companion Robot for personal assistance and care, and RoboDog for IPL entertainment and stadium experiences.",
            },
            {
              question: "How can I purchase a TRISHIVRA robot?",
              answer: "Contact Ajay Kumar directly via email or phone to discuss your requirements. We provide customized solutions based on your specific needs.",
            },
            {
              question: "Do you offer customization?",
              answer: "Yes! Each TRISHIVRA robot can be customized to meet specific requirements. Reach out to discuss your custom needs.",
            },
            {
              question: "What is the warranty or after-sales support?",
              answer: "We provide comprehensive support for all our products. Contact us to learn more about our warranty and service options.",
            },
            {
              question: "Where is TRISHIVRA based?",
              answer: "TRISHIVRA is based in India and serves customers globally with our innovative robotics solutions.",
            },
            {
              question: "How can I stay updated?",
              answer: "Subscribe to our email updates or follow our announcements. Check back here for the latest news and product launches!",
            },
          ].map((faq, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur border border-yellow-500/20 rounded-xl p-8"
            >
              <h3 className="text-xl font-bold text-yellow-400 mb-3">{faq.question}</h3>
              <p className="text-gray-300">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-gradient-to-r from-yellow-600/20 to-cyan-600/20 border border-yellow-500/30 rounded-xl p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Connect?</h2>
          <p className="text-gray-300 text-lg mb-8">
            Reach out to Ajay Kumar directly to discuss your robotics needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:aajay7546@gmail.com"
              className="inline-block bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-full font-semibold transition"
            >
              📧 Send Email
            </a>
            <a
              href="tel:+917546888562"
              className="inline-block bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-full font-semibold transition"
            >
              📞 Call Now
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
