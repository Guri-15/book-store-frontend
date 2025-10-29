import { useParams, Link, useNavigate } from "react-router-dom";
import { useAtom } from "jotai";
import { Heart } from "lucide-react";
import { books } from "../data/books";
import { addToCartAtom } from "../store/cartStore";
import { addToWishlistAtom, removeFromWishlistAtom, isInWishlistAtom } from "../store/wishlistStore";

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [, addToCart] = useAtom(addToCartAtom);
  const [, addToWishlist] = useAtom(addToWishlistAtom);
  const [, removeFromWishlist] = useAtom(removeFromWishlistAtom);
  const [isInWishlist] = useAtom(isInWishlistAtom);
  const book = books.find(b => b.id === parseInt(id));
  const inWishlist = isInWishlist(book?.id);

  const handleAddToCart = () => {
    addToCart({
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      image: book.image
    });
  };

  const handleWishlistToggle = () => {
    if (inWishlist) {
      removeFromWishlist(book.id);
    } else {
      addToWishlist({
        id: book.id,
        title: book.title,
        author: book.author,
        price: book.price,
        originalPrice: book.originalPrice,
        rating: book.rating,
        image: book.image,
        inStock: true
      });
    }
  };

  const handleBuyNow = () => {
    const item = {
      id: book.id,
      title: book.title,
      author: book.author,
      price: book.price,
      image: book.image,
      quantity: 1
    };
    navigate('/checkout', { 
      state: { 
        items: [item], 
        total: book.price 
      } 
    });
  };

  if (!book) {
    return (
      <div className="py-12 px-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900">Book not found</h1>
        <Link to="/shop" className="text-blue-600 hover:underline">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="py-12 px-6 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <Link to="/shop" className="text-blue-600 hover:underline mb-6 inline-block">
          ← Back to Shop
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <img 
              src={book.image} 
              alt={book.title}
              className="w-full max-w-md mx-auto rounded-lg shadow-lg"
            />
          </div>
          
          <div>
            <span className="text-sm bg-blue-100 text-blue-600 px-3 py-1 rounded">
              {book.category}
            </span>
            <h1 className="text-4xl font-bold text-gray-900 mt-4 mb-2">
              {book.title}
            </h1>
            <p className="text-xl text-gray-600 mb-4">by {book.author}</p>
            
            <div className="flex items-center gap-2 mb-6">
              <span className="text-yellow-500 text-lg">★</span>
              <span className="text-gray-600">{book.rating} ({book.reviews} reviews)</span>
            </div>
            
            <p className="text-gray-700 mb-6 leading-relaxed">
              {book.description}
            </p>
            
            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-bold text-gray-900">${book.price}</span>
              <span className="text-xl text-gray-500 line-through">${book.originalPrice}</span>
              <span className="bg-green-100 text-green-600 px-2 py-1 rounded text-sm">
                Save ${(book.originalPrice - book.price).toFixed(2)}
              </span>
            </div>
            
            <div className="flex gap-4">
              <button 
                onClick={handleAddToCart}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition flex-1"
              >
                Add to Cart
              </button>
              <button 
                onClick={handleBuyNow}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition flex-1"
              >
                Buy Now
              </button>
              <button 
                onClick={handleWishlistToggle}
                className={`p-3 rounded-lg font-semibold transition ${inWishlist ? 'bg-red-100 text-red-600 hover:bg-red-200' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
              >
                <Heart className={`w-6 h-6 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}