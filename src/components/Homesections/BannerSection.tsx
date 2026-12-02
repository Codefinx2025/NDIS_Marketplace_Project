
export default function Banner() {
  return (
    <section className="bg-gradient-to-r from-blue-700 to-cyan-500 px-8 py-24 text-white">
      <div className="max-w-6xl mx-auto">
        <span className="text-sm uppercase tracking-widest font-semibold">
          Welcome to Our Platform
        </span>

        <h1 className="text-4xl md:text-6xl font-bold mt-5 max-w-3xl">
          Build Your Future With Innovative Solutions
        </h1>

        <p className="mt-6 text-lg text-blue-50 max-w-2xl">
          Discover modern solutions designed to help you grow,
          improve your business and achieve your goals.
        </p>

        <div className="flex gap-4 mt-8">
          <button className="bg-white text-blue-700 px-7 py-3 rounded-lg font-semibold">
            Explore More
          </button>

          <button className="border border-white px-7 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-700">
            Contact Us
          </button>
        </div>
      </div>
    </section>
  );
}
