import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
      style={{
        background:
          "linear-gradient(135deg, #EEF0FF 0%, #E8F7FF 50%, #F0F9FF 100%)",
      }}
    >
      {/* Decorative background blobs */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-[#2D2A8C]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-[#27B8F4]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-[#F43E9C]/5 rounded-full blur-3xl pointer-events-none" />

      {/* ABC decorative letters */}
      <span className="absolute top-28 left-6 text-6xl font-900 text-[#2D2A8C]/5 select-none pointer-events-none">
        A
      </span>
      <span className="absolute bottom-32 left-10 text-5xl font-900 text-[#27B8F4]/10 select-none pointer-events-none">
        B
      </span>
      <span className="absolute top-40 right-8 text-7xl font-900 text-[#F59D23]/10 select-none pointer-events-none">
        C
      </span>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center py-12">
          {/* Left Content */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Logo */}
            <div className="relative w-28 h-28 mb-6 drop-shadow-xl">
              <Image
                src="/logo.jpg"
                alt="Wunderkind Castle Academy Logo"
                fill
                className="object-contain rounded-full"
                priority
              />
            </div>

            {/* School Name */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-900 leading-tight mb-3">
              <span className="text-[#E63C3C]">W</span>
              <span className="text-[#34B44A]">U</span>
              <span className="text-[#2D2A8C]">N</span>
              <span className="text-[#F59D23]">D</span>
              <span className="text-[#F43E9C]">E</span>
              <span className="text-[#27B8F4]">R</span>
              <span className="text-[#E63C3C]">K</span>
              <span className="text-[#34B44A]">I</span>
              <span className="text-[#2D2A8C]">N</span>
              <span className="text-[#F59D23]">D</span>
              <br />
              <span className="text-[#2D2A8C]">CASTLE ACADEMY</span>
            </h1>

            {/* Tagline */}
            <p className="text-lg sm:text-xl font-500 text-[#27B8F4] italic mb-4">
              ...Nurturing Future Champions...
            </p>

            {/* Description */}
            <p className="text-base text-gray-600 leading-relaxed max-w-md mb-8">
              We provide a safe, creative, and nurturing environment where every
              child is inspired to reach their greatest potential. From Creche to
              Primary — your child&apos;s bright future starts here.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#contact"
                id="hero-apply-btn"
                className="px-8 py-4 bg-[#2D2A8C] text-white font-700 rounded-2xl shadow-lg shadow-blue-300/40 hover:bg-[#27B8F4] hover:shadow-sky-300/40 transition-all duration-300 text-center"
              >
                Apply Now
              </Link>
              <a
                href="tel:08159550550"
                id="hero-call-btn"
                className="px-8 py-4 bg-white text-[#2D2A8C] font-700 rounded-2xl border-2 border-[#2D2A8C] hover:bg-[#2D2A8C] hover:text-white transition-all duration-300 text-center shadow-md"
              >
                📞 Call School
              </a>
            </div>

            {/* Small badges */}
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                { label: "Creche", color: "#E63C3C" },
                { label: "Nursery", color: "#F43E9C" },
                { label: "Primary", color: "#F59D23" },
              ].map((badge) => (
                <span
                  key={badge.label}
                  className="px-4 py-1.5 rounded-full text-white text-sm font-600 shadow-md"
                  style={{ backgroundColor: badge.color }}
                >
                  {badge.label}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Hero Image */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Background card shape */}
              <div
                className="absolute inset-0 rounded-3xl scale-105"
                style={{
                  background:
                    "linear-gradient(135deg, #27B8F4 0%, #2D2A8C 100%)",
                  opacity: 0.12,
                }}
              />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-200/50 max-w-sm mx-auto">
                <Image
                  src="/hero-children.jpg"
                  alt="Happy Wunderkind Castle Academy students"
                  width={500}
                  height={600}
                  className="object-cover w-full h-auto"
                  priority
                />
              </div>

              {/* Floating stats card */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl px-5 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#34B44A]/10 flex items-center justify-center text-lg">
                  🎓
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-500">Students</p>
                  <p className="text-base font-800 text-[#2D2A8C]">500+</p>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 bg-[#F59D23] rounded-2xl shadow-xl px-4 py-2">
                <p className="text-white text-xs font-700">⭐ Top School</p>
                <p className="text-white text-xs font-500">Lagos 2024</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
