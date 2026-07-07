const reasons = [
  {
    id: "qualified-teachers",
    emoji: "👩‍🏫",
    title: "Qualified Teachers",
    description:
      "Our educators are certified professionals passionate about early childhood development and academic excellence.",
    color: "#2D2A8C",
    bg: "bg-blue-50",
  },
  {
    id: "safe-environment",
    emoji: "🛡️",
    title: "Safe Learning Environment",
    description:
      "We maintain a fully secured, clean, and child-friendly campus where every pupil is protected and cared for.",
    color: "#27B8F4",
    bg: "bg-sky-50",
  },
  {
    id: "creative-learning",
    emoji: "🎨",
    title: "Creative Learning",
    description:
      "Through arts, crafts, music, and storytelling, we stimulate imagination and make every lesson an adventure.",
    color: "#F43E9C",
    bg: "bg-pink-50",
  },
  {
    id: "affordable-fees",
    emoji: "💰",
    title: "Affordable Fees",
    description:
      "We believe quality education should be accessible. Our fees are structured to be fair and family-friendly.",
    color: "#34B44A",
    bg: "bg-green-50",
  },
  {
    id: "moral-excellence",
    emoji: "✨",
    title: "Moral Excellence",
    description:
      "Character and values are at the heart of our school culture. We raise children who are respectful, honest, and kind.",
    color: "#F59D23",
    bg: "bg-orange-50",
  },
  {
    id: "modern-education",
    emoji: "💻",
    title: "Modern Education",
    description:
      "We integrate technology and innovative teaching methods to prepare children for a rapidly changing 21st-century world.",
    color: "#E63C3C",
    bg: "bg-red-50",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-[#34B44A]/10 text-[#34B44A] text-sm font-600 rounded-full mb-3">
            Our Advantage
          </span>
          <h2 className="text-3xl sm:text-4xl font-800 text-[#2D2A8C] mb-4">
            Why Choose Us?
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            We go beyond books. Here&apos;s what makes Wunderkind Castle Academy
            the right choice for your child&apos;s future.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason) => (
            <div
              key={reason.id}
              id={`whyus-${reason.id}`}
              className={`group ${reason.bg} rounded-2xl p-6 border border-transparent hover:border-current hover:shadow-lg transition-all duration-300 cursor-default`}
              style={{ "--tw-border-opacity": "0.2", color: reason.color } as React.CSSProperties}
            >
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-md"
                style={{ backgroundColor: `${reason.color}20` }}
              >
                {reason.emoji}
              </div>
              <h3
                className="text-lg font-700 mb-2"
                style={{ color: reason.color }}
              >
                {reason.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
