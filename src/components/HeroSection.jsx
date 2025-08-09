import heroImg from "../assets/hero.png"; // Add your illustration image to assets folder

export default function HeroSection() {
  return (
    <section className="bg-gray-300 py-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 px-6">
        {/* Left Text Section */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-snug">
            Create High-Converting Ads in Seconds — <span className="text-blue-600">Powered by AI</span>
          </h1>
          <p className="mt-4 text-gray-600 text-lg">
            No design or copywriting needed. Just enter your product and let GrowthAI do the rest.
          </p>
          <button className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Book Free Demo
          </button>
        </div>

        {/* Right Image */}
        <div className="flex-1 flex justify-center">
          <img src={heroImg} alt="AI Illustration" className="w-100 h-100 md:w-96 rounded-xl" />
        </div>
      </div>
    </section>
  );
}
