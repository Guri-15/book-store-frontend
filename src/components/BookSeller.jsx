import React from "react";
import { Link } from "react-router-dom";
import { Star, TrendingUp } from "lucide-react";

const BookSeller = () => {
  const books = [
    {
      id: 1,
      title: "The Psychology of Money",
      author: "Morgan Housel",
      price: 24.99,
      originalPrice: 34.99,
      rating: 4.8,
      sales: "15K+ sold",
      badge: "#1 Bestseller",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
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
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80",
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
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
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
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80",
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
      image: "https://images.unsplash.com/photo-1528209392022-57d42a7130c3?w=400&q=80",
    },
  ];
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="text-orange-500" size={24} />
              <span className="text-orange-500 font-semibold">This Week's Favorites</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              Best Sellers of the Week
            </h2>
            <p className="text-gray-600 mt-2">Most loved books by our readers</p>
          </div>
          <Link 
            to="/shop" 
            className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-2xl font-semibold hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            VIEW ALL BESTSELLERS
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {books.map((book, index) => (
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
                  <span className="text-sm font-medium text-gray-700">{book.rating}</span>
                  <span className="text-xs text-gray-500 ml-2">{book.sales}</span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-xl font-bold text-gray-900">${book.price}</span>
                    <span className="text-sm text-gray-500 line-through ml-2">${book.originalPrice}</span>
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
      </div>
    </section>
  );
};

export default BookSeller;
