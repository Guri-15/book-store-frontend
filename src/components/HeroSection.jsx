import React from "react";
import { Link } from "react-router-dom";

function HeroSection() {
  const books = [
    {
      title: "Business Plan",
      img: "https://shop.creativemox.com/laautor/wp-content/uploads/sites/13/2021/08/12-300x500.jpg",
    },
    {
      title: "Lotlight Ebook",
      img: "https://shop.creativemox.com/laautor/wp-content/uploads/sites/13/2021/08/11-300x500.jpg",
    },
    {
      title: "Palvery Ebook",
      img: "https://shop.creativemox.com/laautor/wp-content/uploads/sites/13/2021/08/10-300x500.jpg",
    },
    {
      title: "Business Plan 2",
      img: "https://shop.creativemox.com/laautor/wp-content/uploads/sites/13/2021/08/9-300x500.jpg",
    },
    {
      title: "Delivering the Best Innovation",
      img: "https://shop.creativemox.com/laautor/wp-content/uploads/sites/13/2021/08/8-300x500.jpg",
    },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-blue-50 via-white to-yellow-50 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        {/* Hero Content */}
        <div className="text-center max-w-5xl mx-auto mb-20">
          <div className="mb-8">
            <span className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-bounce">
              📚 Welcome to BookChimp
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
            Your favourite books,{" "}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              all in one place
            </span>
          </h1>

          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover thousands of books, from bestsellers to hidden gems. Start
            your reading journey today with our curated collection.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              to="/shop"
              className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl"
            >
              🛍️ SHOP NOW
            </Link>
            <Link
              to="/about"
              className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-2xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
            >
              Learn More
            </Link>
          </div>
        </div>

        {/* Featured Books */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Featured Books
          </h2>
          <p className="text-gray-600">
            Handpicked selections from our collection
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {books.map((book, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl shadow-lg overflow-hidden transform hover:-translate-y-4 hover:rotate-1 transition-all duration-500 hover:shadow-2xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={book.img}
                  alt={book.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-sm font-semibold truncate">{book.title}</p>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 text-sm text-center group-hover:text-blue-600 transition-colors duration-300 truncate">
                  {book.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">10K+</div>
            <div className="text-gray-600">Books Available</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">5K+</div>
            <div className="text-gray-600">Happy Readers</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
            <div className="text-gray-600">Categories</div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">24/7</div>
            <div className="text-gray-600">Support</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
