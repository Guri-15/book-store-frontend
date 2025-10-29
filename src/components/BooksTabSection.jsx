import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Star, TrendingUp, Sparkles, Calendar } from "lucide-react";

const BooksTabSection = () => {
  const [activeTab, setActiveTab] = useState("bestsellers");

  const bestsellers = [
    {
      id: 1,
      title: "The Psychology of Money",
      author: "Morgan Housel",
      price: 24.99,
      originalPrice: 34.99,
      rating: 4.8,
      sales: "15K+ sold",
      badge: "#1 Bestseller",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      price: 22.99,
      originalPrice: 29.99,
      rating: 4.9,
      sales: "12K+ sold",
      badge: "Trending",
      image:
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80",
    },
    {
      id: 3,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      price: 19.99,
      originalPrice: 26.99,
      rating: 4.7,
      sales: "8K+ sold",
      badge: "Hot",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    },
    {
      id: 4,
      title: "Educated",
      author: "Tara Westover",
      price: 21.99,
      originalPrice: 28.99,
      rating: 4.6,
      sales: "6K+ sold",
      badge: "Popular",
      image:
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80",
    },
    {
      id: 5,
      title: "Sapiens",
      author: "Yuval Noah Harari",
      price: 26.99,
      originalPrice: 35.99,
      rating: 4.5,
      sales: "10K+ sold",
      badge: "Classic",
      image:
        "https://shop.creativemox.com/laautor/wp-content/uploads/sites/13/2021/08/7-300x500.jpg",
    },
  ];

  const newArrivals = [
    {
      id: 6,
      title: "The Seven Moons of Maali Almeida",
      author: "Shehan Karunatilaka",
      price: 27.99,
      releaseDate: "Jan 2024",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    },
    {
      id: 7,
      title: "Tomorrow, and Tomorrow, and Tomorrow",
      author: "Gabrielle Zevin",
      price: 25.99,
      releaseDate: "Feb 2024",
      image:
        "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80",
    },
    {
      id: 8,
      title: "The Atlas Six",
      author: "Olivie Blake",
      price: 23.99,
      releaseDate: "Mar 2024",
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    },
    {
      id: 9,
      title: "Book Lovers",
      author: "Emily Henry",
      price: 22.99,
      releaseDate: "Mar 2024",
      image:
        "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80",
    },
    {
      id: 10,
      title: "The Midnight Library",
      author: "Matt Haig",
      price: 24.99,
      releaseDate: "Apr 2024",
      image:
        "https://shop.creativemox.com/laautor/wp-content/uploads/sites/13/2021/08/1-300x500.jpg",
    },
  ];

  const renderBestsellers = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {bestsellers.map((book, index) => (
        <div
          key={book.id}
          className="group bg-white rounded-3xl shadow-lg overflow-hidden transform hover:-translate-y-4 hover:shadow-2xl transition-all duration-500 relative"
        >
          <div className="absolute top-4 left-4 z-10">
            <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-red-500">
              {book.badge}
            </span>
          </div>

          <div className="absolute top-4 right-4 z-10">
            <div className="w-8 h-8 bg-gray-900 text-white rounded-full flex items-center justify-center text-sm font-bold">
              #{index + 1}
            </div>
          </div>

          <div className="relative overflow-hidden">
            <img
              src={book.image}
              alt={book.title}
              className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
              {book.title}
            </h3>
            <p className="text-gray-600 mb-3">by {book.author}</p>

            <div className="flex items-center gap-1 mb-3">
              <Star className="text-yellow-400 fill-current" size={16} />
              <span className="text-sm font-medium text-gray-700">
                {book.rating}
              </span>
              <span className="text-xs text-gray-500 ml-2">{book.sales}</span>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div>
                <span className="text-xl font-bold text-gray-900">
                  ${book.price}
                </span>
                <span className="text-sm text-gray-500 line-through ml-2">
                  ${book.originalPrice}
                </span>
              </div>
            </div>

            <Link
              to={`/book/${book.id}`}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-xl font-semibold transition-colors block text-center"
            >
              View Details
            </Link>
          </div>
        </div>
      ))}
    </div>
  );

  const renderNewArrivals = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
      {newArrivals.map((book) => (
        <div
          key={book.id}
          className="group bg-white rounded-3xl shadow-lg overflow-hidden transform hover:-translate-y-4 hover:shadow-2xl transition-all duration-500 relative border border-gray-100"
        >
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold">
              NEW
            </span>
          </div>

          <div className="absolute top-4 right-4 z-10">
            <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
              <div className="flex items-center gap-1">
                <Calendar size={12} className="text-gray-600" />
                <span className="text-xs font-medium text-gray-600">
                  {book.releaseDate}
                </span>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden">
            <img
              src={book.image}
              alt={book.title}
              className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          <div className="p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
              {book.title}
            </h3>
            <p className="text-gray-600 mb-4">by {book.author}</p>

            <div className="flex items-center justify-between mb-4">
              <span className="text-xl font-bold text-gray-900">
                ${book.price}
              </span>
              <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded-full font-semibold">
                Just Released!
              </span>
            </div>

            <Link
              to={`/book/${book.id}`}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-xl font-semibold transition-colors block text-center"
            >
              Pre-Order Now
            </Link>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Collections
          </h2>
          <p className="text-xl text-gray-600">
            Discover trending books and latest releases
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-200 flex">
            <button
              onClick={() => setActiveTab("bestsellers")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === "bestsellers"
                  ? "bg-blue-600 text-white shadow-lg"
                  : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
              }`}
            >
              <TrendingUp size={20} />
              Best Sellers
            </button>
            <button
              onClick={() => setActiveTab("newarrivals")}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeTab === "newarrivals"
                  ? "bg-green-600 text-white shadow-lg"
                  : "text-gray-600 hover:text-green-600 hover:bg-green-50"
              }`}
            >
              <Sparkles size={20} />
              New Arrivals
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[600px]">
          {activeTab === "bestsellers" && renderBestsellers()}
          {activeTab === "newarrivals" && renderNewArrivals()}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/shop"
            className={`inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl ${
              activeTab === "bestsellers"
                ? "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800"
                : "bg-gradient-to-r from-green-600 to-green-700 text-white hover:from-green-700 hover:to-green-800"
            }`}
          >
            {activeTab === "bestsellers"
              ? "VIEW ALL BESTSELLERS"
              : "EXPLORE NEW BOOKS"}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BooksTabSection;
