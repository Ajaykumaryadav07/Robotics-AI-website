'use client';

import Image from "next/image";

export default function Home() {
  const products = [
    {
      name: "Security Robot",
      description: "Advanced autonomous security solutions with AI-powered surveillance and threat detection.",
      icon: "🤖",
      features: ["24/7 Surveillance", "AI Threat Detection", "Autonomous Patrol"],
    },
    {
      name: "Companion Robot",
      description: "AI-powered robot for personal assistance, companionship, and elderly care support.",
      icon: "🦾",
      features: ["Voice Recognition", "Health Monitoring", "Emergency Alert"],
    },
    {
      name: "RoboDog for IPL",
      description: "High-tech robotic dog spectacle for IPL entertainment and stadium experiences.",
      icon: "🐕",
      features: ["Interactive Performance", "LED Display", "Real-time Control"],
    },
  ];

  const stats = [
    { label: "Products", value: "3+" },
    { label: "Global Reach", value: "15+" },
    { label: "Team Members", value: "50+" },
    { label: "Years Innovation", value: "5+" },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative md:min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 via-transparent to-cyan-500/10 pointer-events-none"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-16 right-6 w-72 h-72 md:w-96 md:h-96 bg-yellow-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-16 left-6 w-72 h-72 md:w-96 md:h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20 text-center">
          <div className="mb-6 md:mb-8 animate-float">
            <div className="w-20 h-20 md:w-32 md:h-32 mx-auto mb-4 md:mb-6">
              <Image
                src="/logo.png"
                alt="TRISHIVRA Logo"
                width={128}
                height={128}
                className="w-full h-full drop-shadow-2xl"
              />
            </div>
          </div>
          
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-black mb-3 md:mb-4 bg-gradient-to-r from-yellow-400 via-yellow-300 to-orange-400 bg-clip-text text-transparent drop-shadow-lg leading-tight">
            TRISHIVRA
          </h1>
          
          <p className="text-sm sm:text-lg md:text-2xl font-bold text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text mb-3 md:mb-4">
            Next Generation Robotics & AI
          </p>
          
          <p className="text-sm md:text-base text-gray-300 mb-8 md:mb-12 max-w-3xl mx-auto leading-relaxed">
            Cutting-edge autonomous robots engineered for security, companionship, and entertainment. 
            Led by Ajay Kumar&apos;s vision of transforming robotics innovation and reshaping the future of intelligent automation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10 md:mb-16">
            <a
              href="#products"
              className="group relative px-6 sm:px-8 py-2 md:py-3 rounded-full font-bold text-sm md:text-base text-black bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 transition shadow-lg hover:shadow-xl transform hover:scale-105 inline-block"
              aria-label="Explore Products"
            >
              Explore Products
            </a>
            <a
              href="/contact"
              className="group relative px-6 sm:px-8 py-2 md:py-3 rounded-full font-bold text-sm md:text-base text-yellow-400 border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black transition shadow-lg transform hover:scale-105 inline-block focus:outline-none focus:ring-2 focus:ring-yellow-400"
              aria-label="Get in Touch"
            >
              Get in Touch
            </a>
          </div>

          {/* Stats section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 md:mt-16">
            {stats.map((stat) => (
              <div key={stat.label} className="group">
                <div className="text-2xl md:text-3xl font-black text-yellow-400 group-hover:text-yellow-300 transition">{stat.value}</div>
                <div className="text-xs md:text-sm text-gray-400 font-semibold mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-yellow-500/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-3xl md:text-5xl font-black text-transparent bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text mb-4 md:mb-6">
              Our Products
            </h2>
            <p className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto">
              Innovative robotics solutions designed to revolutionize industries and improve lives.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.map((product, idx) => (
              <div
                key={idx}
                className="group relative bg-gradient-to-br from-slate-900 to-slate-800 border border-transparent hover:border-yellow-400/40 rounded-2xl p-8 transition hover:shadow-2xl hover:shadow-yellow-500/20 overflow-hidden"
              >
                {/* Background glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/0 to-cyan-400/0 group-hover:from-yellow-400/10 group-hover:to-cyan-400/10 transition"></div>

                <div className="relative z-10">
                  <div className="text-6xl mb-6 transform group-hover:scale-125 transition-transform duration-300">
                    {product.icon}
                  </div>
                  
                  <h3 className="text-lg md:text-xl font-bold text-yellow-400 mb-2 group-hover:text-yellow-300 transition">
                    {product.name}
                  </h3>
                  
                  <p className="text-sm md:text-base text-gray-300 mb-4 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="space-y-2 mb-6">
                    {product.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-gray-300">
                        <span className="w-2 h-2 bg-cyan-400 rounded-full"></span>
                        {feature}
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-lg font-bold transition shadow-lg hover:shadow-yellow-500/50 group-hover:shadow-xl transform group-hover:scale-105">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-black text-center text-transparent bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text mb-12 md:mb-20">
            Why Choose TRISHIVRA
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "AI-Powered",
                description: "Advanced machine learning and AI algorithms for intelligent autonomous operation.",
                icon: "🧠",
              },
              {
                title: "Highly Reliable",
                description: "Enterprise-grade reliability with 99.9% uptime and redundant systems.",
                icon: "⚙️",
              },
              {
                title: "Scalable Solution",
                description: "Deploy single units or large-scale fleets with our flexible platform.",
                icon: "📈",
              },
              {
                title: "World-Class Support",
                description: "24/7 technical support and continuous updates for maximum performance.",
                icon: "🛠️",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="group flex gap-6 p-8 rounded-2xl border border-cyan-400/20 hover:border-cyan-400/60 bg-gradient-to-br from-slate-900/50 to-slate-800/50 hover:from-cyan-500/10 hover:to-blue-500/10 transition"
              >
                <div className="text-4xl flex-shrink-0 group-hover:scale-125 transition-transform duration-300">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-cyan-400 mb-2 group-hover:text-cyan-300 transition">
                    {feature.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-300 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-yellow-500/10 to-cyan-500/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 md:mb-6">
            Ready to Transform Your Future?
          </h2>
          <p className="text-base md:text-lg text-gray-300 mb-8">
            Join thousands of organizations leveraging TRISHIVRA robotics solutions.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 md:px-12 py-3 md:py-4 rounded-full font-bold text-sm md:text-base text-black bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 transition shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Start Your Journey
          </a>
        </div>
      </section>
    </main>
  );
}
