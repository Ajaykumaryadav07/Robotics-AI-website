'use client';

export default function About() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-yellow-500/5 to-transparent">
        <h1 className="text-6xl md:text-7xl font-black text-yellow-400 mb-6 drop-shadow-lg">
          About TRISHIVRA
        </h1>
        <p className="text-2xl text-gray-100 max-w-3xl leading-relaxed font-semibold">
          TRISHIVRA is at the forefront of robotics and artificial intelligence innovation, designed and developed by Ajay Kumar. We&apos;re committed to creating intelligent solutions that revolutionize how robots interact with the world.
        </p>
      </section>

      {/* Founder Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-black">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl font-black text-yellow-400 mb-6 drop-shadow-lg">Meet the Founder</h2>
            <p className="text-gray-100 mb-4 leading-relaxed text-lg font-semibold">
              Ajay Kumar is a passionate robotics engineer and AI innovator dedicated to creating next-generation robotic solutions. With a vision to transform industries through intelligent automation and companionship robots, Ajay has developed TRISHIVRA as a solo venture.
            </p>
            <p className="text-gray-100 mb-4 leading-relaxed text-lg font-semibold">
              Starting as a solo team, Ajay combines technical expertise with creative problem-solving to develop robots that are not just functional but also intuitive and reliable. Each product in the TRISHIVRA lineup represents years of research, development, and refinement.
            </p>
            <p className="text-gray-100 leading-relaxed text-lg font-semibold">
              The mission is clear: to make robotics accessible, reliable, and transformative for businesses and individuals around the world.
            </p>
          </div>
          <div className="bg-yellow-500/10 border-3 border-yellow-500 rounded-xl p-8">
            <div className="text-center">
              <div className="text-8xl mb-4">👨‍💼</div>
              <h3 className="text-3xl font-black text-yellow-400 mb-2">Ajay Kumar</h3>
              <p className="text-gray-100 mb-4 text-lg font-bold">Founder & Lead Engineer</p>
              <div className="space-y-2 text-base font-semibold text-gray-200">
                <p>📧 aajay7546@gmail.com</p>
                <p>📞 +91 7546888562</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-b from-slate-900 to-black">
        <h2 className="text-5xl font-black text-yellow-400 text-center mb-12 drop-shadow-lg">Vision & Mission</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-yellow-500/10 border-3 border-yellow-500 rounded-xl p-8">
            <h3 className="text-3xl font-black text-yellow-400 mb-4">🎯 Vision</h3>
            <p className="text-gray-100 text-lg font-semibold leading-relaxed">
              To create a future where robots seamlessly integrate into society, enhancing human capabilities in security, companionship, and entertainment while maintaining the highest standards of reliability and ethical operation.
            </p>
          </div>
          <div className="bg-yellow-500/10 border-3 border-yellow-500 rounded-xl p-8">
            <h3 className="text-3xl font-black text-yellow-400 mb-4">🚀 Mission</h3>
            <p className="text-gray-100 text-lg font-semibold leading-relaxed">
              Develop cutting-edge robotic solutions that are intelligent, user-friendly, and transformative. We&apos;re committed to innovation, quality, and customer satisfaction in every product we create.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-black">
        <h2 className="text-5xl font-black text-yellow-400 text-center mb-12 drop-shadow-lg">Core Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-yellow-500/10 border-3 border-yellow-500 rounded-xl p-8 text-center hover:bg-yellow-500/20 transition">
            <div className="text-6xl mb-4">💡</div>
            <h3 className="text-2xl font-black text-yellow-400 mb-3">Innovation</h3>
            <p className="text-gray-200 text-base font-semibold">
              Constantly pushing boundaries to create breakthrough robotics solutions that set industry standards.
            </p>
          </div>
          <div className="bg-yellow-500/10 border-3 border-yellow-500 rounded-xl p-8 text-center hover:bg-yellow-500/20 transition">
            <div className="text-6xl mb-4">⚙️</div>
            <h3 className="text-2xl font-black text-yellow-400 mb-3">Reliability</h3>
            <p className="text-gray-200 text-base font-semibold">
              Engineering robots you can trust, built with meticulous attention to quality and performance.
            </p>
          </div>
          <div className="bg-yellow-500/10 border-3 border-yellow-500 rounded-xl p-8 text-center hover:bg-yellow-500/20 transition">
            <div className="text-6xl mb-4">🤝</div>
            <h3 className="text-2xl font-black text-yellow-400 mb-3">Partnership</h3>
            <p className="text-gray-200 text-base font-semibold">
              Working closely with clients to understand needs and deliver solutions that truly make a difference.
            </p>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-b from-slate-900 to-black">
        <h2 className="text-5xl font-black text-yellow-400 text-center mb-12 drop-shadow-lg">Technology Focus</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { icon: "🤖", label: "Robotics" },
            { icon: "🧠", label: "AI/ML" },
            { icon: "🔌", label: "IoT Integration" },
            { icon: "💻", label: "Autonomous Systems" },
          ].map((tech) => (
            <div
              key={tech.label}
              className="bg-yellow-500/10 border-3 border-yellow-500 rounded-xl p-6 text-center hover:bg-yellow-500/20 hover:border-yellow-400 transition"
            >
              <div className="text-5xl mb-3">{tech.icon}</div>
              <p className="text-gray-100 font-black text-lg">{tech.label}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
