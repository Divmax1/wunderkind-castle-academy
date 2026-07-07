import Image from "next/image";

const galleryItems = [
  {
    id: "gallery-classroom",
    src: "/gallery-classroom.jpg",
    alt: "Students learning in a bright classroom at Wunderkind Castle Academy",
    label: "Classroom Activities",
    span: "md:col-span-2",
  },
  {
    id: "gallery-outdoor",
    src: "/gallery-outdoor.jpg",
    alt: "Children playing outdoors at Wunderkind Castle Academy playground",
    label: "Outdoor Play",
    span: "",
  },
  {
    id: "gallery-placeholder-1",
    src: null,
    alt: "Arts and craft session",
    label: "Arts & Crafts",
    span: "",
    gradient: "from-[#F43E9C] to-[#F59D23]",
    emoji: "🎨",
  },
  {
    id: "gallery-placeholder-2",
    src: null,
    alt: "Reading time",
    label: "Reading Corner",
    span: "",
    gradient: "from-[#2D2A8C] to-[#27B8F4]",
    emoji: "📚",
  },
  {
    id: "gallery-placeholder-3",
    src: null,
    alt: "Graduation ceremony",
    label: "Graduation Day",
    span: "md:col-span-2",
    gradient: "from-[#34B44A] to-[#27B8F4]",
    emoji: "🎓",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="section-padding"
      style={{
        background: "linear-gradient(180deg, #EEF0FF 0%, #F8FAFF 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 bg-[#F43E9C]/10 text-[#F43E9C] text-sm font-600 rounded-full mb-3">
            School Life
          </span>
          <h2 className="text-3xl sm:text-4xl font-800 text-[#2D2A8C] mb-4">
            Our Gallery
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            A glimpse into the vibrant, joyful, and enriching life at
            Wunderkind Castle Academy.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[220px]">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              id={item.id}
              className={`relative rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] group ${item.span}`}
            >
              {item.src ? (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              ) : (
                <div
                  className={`w-full h-full bg-gradient-to-br ${item.gradient} flex flex-col items-center justify-center`}
                >
                  <span className="text-5xl mb-2">{item.emoji}</span>
                  <span className="text-white font-600 text-sm">
                    {item.label}
                  </span>
                </div>
              )}
              {/* Label overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-600">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
