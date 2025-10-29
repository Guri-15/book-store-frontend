import React from "react";
import { Link } from "react-router-dom";
import { Sparkles, Calendar } from "lucide-react";

const NewArrivals = () => {
  const newarrivals = [
    {
      id: 1,
      title: "The Seven Moons of Maali Almeida",
      author: "Shehan Karunatilaka",
      price: 27.99,
      releaseDate: "Jan 2024",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80",
    },
    {
      id: 2,
      title: "Tomorrow, and Tomorrow, and Tomorrow",
      author: "Gabrielle Zevin",
      price: 25.99,
      releaseDate: "Feb 2024",
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80",
    },
    {
      id: 3,
      title: "The Atlas Six",
      author: "Olivie Blake",
      price: 23.99,
      releaseDate: "Mar 2024",
      image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&q=80",
    },
    {
      id: 4,
      title: "Book Lovers",
      author: "Emily Henry",
      price: 22.99,
      releaseDate: "Mar 2024",
      image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80",
    },
    {
      id: 5,
      title: "The Midnight Library",
      author: "Matt Haig",
      price: 24.99,
      releaseDate: "Apr 2024",
      image: "https://images.unsplash.com/photo-1528209392022-57d42a7130c3?w=400&q=80",
    },
  ];
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="text-green-500" size={24} />
              <span className="text-green-500 font-semibold">Fresh Releases</span>
            </div>
            <h2 className="text-4xl font-bold text-gray-900">
              New Arrivals
            </h2>
            <p className="text-gray-600 mt-2">Latest books just added to our collection</p>
          </div>
          <Link 
            to="/shop" 
            className="bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-3 rounded-2xl font-semibold hover:from-green-700 hover:to-green-800 transform hover:scale-105 transition-all duration-300 shadow-lg"
          >
            EXPLORE NEW BOOKS
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {newarrivals.map((book) => (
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
                    <span className="text-xs font-medium text-gray-600">{book.releaseDate}</span>
                  </div>
                </div>
              </div>

              <div className="relative overflow-hidden">
                <img
                  src={book.image}
                  alt={book.title}
                  className="w-full h-72 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors line-clamp-2">
                  {book.title}
                </h3>
                <p className="text-gray-600 mb-4">by {book.author}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xl font-bold text-gray-900">${book.price}</span>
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
      </div>
    </section>
  );
};

export default NewArrivals;
