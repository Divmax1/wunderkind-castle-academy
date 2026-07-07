const programmes = [
  {
    id: "creche",
    title: "Creche",
    emoji: "👶",
    gradient: "from-[#E63C3C] to-[#F43E9C]",
    shadow: "shadow-red-200/50",
    hoverBorder: "hover:border-[#E63C3C]",
    age: "0 – 2 years",
    description:
      "A warm, safe, and loving environment where your infant receives tender care and early stimulation to support healthy brain development.",
    features: ["Qualified caregivers", "Nutritious meals", "Play-based learning"],
  },
  {
    id: "nursery",
    title: "Nursery",
    emoji: "🎨",
    gradient: "from-[#F43E9C] to-[#F59D23]",
    shadow: "shadow-pink-200/50",
    hoverBorder: "hover:border-[#F43E9C]",
    age: "3 – 5 years",
    description:
      "A vibrant, creative space where curious young minds explore letters, numbers, art, and social skills through structured play and guided learning.",
    features: ["Phonics & literacy", "Creative arts", "Social development"],
  },
  {
    id: "primary",
    title: "Primary",
    emoji: "📚",
    gradient: "from-[#F59D23] to-[#34B44A]",
    shadow: "shadow-orange-200/50",
    hoverBorder: "hover:border-[#F59D23]",
    age: "6 – 12 years",
    description:
      "A rigorous yet enjoyable academic programme that builds strong foundations in core subjects, critical thinking, and character formation.",
    features: ["Core subjects", "STEM activities", "Character formation"],
  },
];

export default function Programmes() {
  return (
    <section
      id="programmes"
      className="section-padding"
      style={{
        background:
          "linear-gradient(180deg, #F8FAFF 0%, #EEF0FF 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-[#27B8F4]/10 text-[#27B8F4] text-sm font-600 rounded-full mb-3">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-800 text-[#2D2A8C] mb-4">
            Our Programmes
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            We offer age-appropriate programmes designed to nurture every stage
            of your child&apos;s development from infancy to primary school.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {programmes.map((prog) => (
            <div
              key={prog.id}
              id={`programme-${prog.id}`}
              className={`group bg-white rounded-3xl p-8 border-2 border-transparent ${prog.hoverBorder} shadow-xl ${prog.shadow} hover:shadow-2xl transition-all duration-300 flex flex-col`}
            >
              {/* Icon */}
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${prog.gradient} flex items-center justify-center text-3xl mb-5 shadow-lg`}
              >
                {prog.emoji}
              </div>

              {/* Age badge */}
              <span
                className={`inline-block px-3 py-1 rounded-full text-xs font-600 text-white bg-gradient-to-r ${prog.gradient} mb-3 self-start`}
              >
                {prog.age}
              </span>

              <h3 className="text-2xl font-800 text-[#2D2A8C] mb-3">
                {prog.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5 flex-1">
                {prog.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {prog.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-2 text-sm text-gray-600">
                    <span className="w-5 h-5 rounded-full bg-[#34B44A]/10 flex items-center justify-center text-[#34B44A] text-xs font-700 shrink-0">
                      ✓
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-6 block text-center py-3 rounded-xl font-600 text-white bg-gradient-to-r ${prog.gradient} hover:opacity-90 transition-opacity text-sm shadow-md`}
              >
                Enrol Now
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
