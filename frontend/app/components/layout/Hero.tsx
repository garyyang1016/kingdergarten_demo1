export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-600 to-blue-400 text-white pt-24 pb-20 md:pt-32 md:pb-28">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4">
          快樂陽光幼兒園
        </h1>
        <p className="text-lg md:text-xl opacity-90 mb-8 max-w-2xl mx-auto">
          讓每個孩子，在陽光下快樂成長 🌱
        </p>
        <a
          href="#booking"
          className="inline-block bg-yellow-500 text-blue-900 font-bold rounded-xl px-10 py-4 text-lg hover:bg-yellow-700 transition-colors shadow-lg"
        >
          預約參觀 →
        </a>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-10 left-10 w-24 h-24 bg-yellow-300/20 rounded-full blur-xl" />
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-yellow-300/10 rounded-full blur-xl" />
    </section>
  );
}
