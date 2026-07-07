export default function About() {
  return (
    <section id="about" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-[#2D2A8C]/10 text-[#2D2A8C] text-sm font-600 rounded-full mb-3">
            Who We Are
          </span>
          <h2 className="text-3xl sm:text-4xl font-800 text-[#2D2A8C] mb-4">
            About Wunderkind Castle Academy
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
            At Wunderkind Castle Academy, we believe every child is a champion
            in the making. We combine academic excellence with moral values and
            creative expression to shape well-rounded individuals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <div className="relative bg-gradient-to-br from-[#2D2A8C] to-[#27B8F4] rounded-3xl p-8 text-white overflow-hidden shadow-xl shadow-blue-200/50">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-28 h-28 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl mb-5 shadow-lg">
                🎯
              </div>
              <h3 className="text-2xl font-700 mb-3">Our Mission</h3>
              <p className="text-blue-100 leading-relaxed">
                To provide a safe, stimulating, and inclusive learning
                environment that nurtures the intellectual, social, emotional,
                and moral development of every child, empowering them to become
                confident, creative, and responsible global citizens.
              </p>
            </div>
          </div>

          {/* Vision */}
          <div className="relative bg-gradient-to-br from-[#F59D23] to-[#F43E9C] rounded-3xl p-8 text-white overflow-hidden shadow-xl shadow-orange-200/50">
            <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-28 h-28 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
            <div className="relative">
              <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center text-2xl mb-5 shadow-lg">
                🌟
              </div>
              <h3 className="text-2xl font-700 mb-3">Our Vision</h3>
              <p className="text-orange-50 leading-relaxed">
                To be a leading centre of excellence in early childhood and
                primary education — raising future champions who are
                academically sound, morally upright, and socially responsible,
                making a lasting impact in their communities and the world at
                large.
              </p>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { value: "500+", label: "Happy Students", color: "#2D2A8C" },
            { value: "20+", label: "Qualified Teachers", color: "#27B8F4" },
            { value: "10+", label: "Years of Excellence", color: "#34B44A" },
            { value: "3", label: "Levels of Learning", color: "#F59D23" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white border border-gray-100 rounded-2xl p-5 text-center shadow-md hover:shadow-lg transition-shadow"
            >
              <p
                className="text-3xl font-800 mb-1"
                style={{ color: stat.color }}
              >
                {stat.value}
              </p>
              <p className="text-gray-500 text-sm font-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
