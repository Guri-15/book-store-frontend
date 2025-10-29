import { Link } from "react-router-dom";

export default function AudiobookSection() {
  const books = [
    {
      id: 1,
      title: "Story Of Legend",
      description:
        "A lectus ac pulvinar tincidunt accumsan. Ullamcorper dolor at lectus facilisis hac.",
      image:
        "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=400&q=80",
    },
    {
      id: 2,
      title: "Story Of Legend",
      description:
        "A lectus ac pulvinar tincidunt accumsan. Ullamcorper dolor at lectus facilisis hac.",
      image:
        "https://shop.creativemox.com/laautor/wp-content/uploads/sites/13/2025/08/01_Book_Mockup.png",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start gap-2 mb-4">
              <div className="w-3 h-3 bg-orange-500 rounded-full animate-pulse"></div>
              <span className="uppercase text-orange-600 tracking-widest font-bold text-sm">
                🎧 AUDIOBOOK EXPERIENCE
              </span>
            </div>

            <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Try our new feature{" "}
              <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                Audiobook
              </span>{" "}
              here for{" "}
              <span className="bg-gradient-to-r from-green-500 to-emerald-500 bg-clip-text text-transparent">
                Free!
              </span>
            </h2>

            <p className="text-xl text-gray-600 mb-10 leading-relaxed">
              Immerse yourself in stories like never before. Listen to your
              favorite books with professional narration, perfect for commuting,
              exercising, or relaxing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/shop"
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold px-8 py-4 text-lg rounded-2xl hover:from-orange-600 hover:to-red-600 transform hover:scale-105 transition-all duration-300 shadow-xl"
              >
                🎵 EXPLORE AUDIOBOOKS
              </Link>
              <button className="border-2 border-orange-500 text-orange-600 font-semibold px-8 py-4 text-lg rounded-2xl hover:bg-orange-500 hover:text-white transition-all duration-300">
                📚 Learn More
              </button>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="space-y-6">
            {books.map((book) => (
              <div
                key={book.id}
                className="group bg-white/80 backdrop-blur-sm border border-white/50 shadow-xl hover:shadow-2xl transition-all duration-500 rounded-3xl overflow-hidden transform hover:-translate-y-2"
              >
                <div className="flex items-center gap-6 p-6">
                  <div className="relative">
                    <img
                      src={book.image}
                      alt={book.title}
                      className="w-24 h-32 object-cover rounded-2xl shadow-lg group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
                    <div className="absolute top-2 left-2">
                      <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold">
                        FREE
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                      {book.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                      {book.description}
                    </p>

                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-600 transition-all duration-300 transform hover:scale-105">
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                            clipRule="evenodd"
                          />
                        </svg>
                        PLAY NOW
                      </button>

                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span>2h 45m</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
