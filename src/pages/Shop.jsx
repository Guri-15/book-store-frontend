import { Link, useSearchParams } from "react-router-dom";
import { books } from "../data/books";
import { useState, useEffect } from "react";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [filteredBooks, setFilteredBooks] = useState(books);
  const searchQuery = searchParams.get('search') || '';

  useEffect(() => {
    if (searchQuery) {
      const filtered = books.filter(book => 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredBooks(filtered);
    } else {
      setFilteredBooks(books);
    }
  }, [searchQuery]);
  return (
    <div className="py-12 px-6 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          {searchQuery ? `Search Results for "${searchQuery}"` : 'Book Shop'}
        </h1>
        
        {searchQuery && (
          <p className="text-gray-600 mb-6">
            Found {filteredBooks.length} book(s) matching your search.
          </p>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBooks.map((book) => (
            <div key={book.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition">
              <img 
                src={book.image} 
                alt={book.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-4">
                <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded">
                  {book.category}
                </span>
                <h3 className="text-lg font-semibold text-gray-900 mt-2 mb-1">
                  {book.title}
                </h3>
                <p className="text-gray-600 text-sm mb-2">by {book.author}</p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-yellow-500">★</span>
                  <span className="text-sm text-gray-600">{book.rating} ({book.reviews})</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-gray-900">${book.price}</span>
                    <span className="text-sm text-gray-500 line-through ml-2">${book.originalPrice}</span>
                  </div>
                  <Link 
                    to={`/book/${book.id}`}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition"
                  >
                    View
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}