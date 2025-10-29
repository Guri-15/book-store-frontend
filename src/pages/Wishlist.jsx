import { useAtom } from "jotai";
import { Heart, ShoppingCart, Trash2, BookOpen, Star } from "lucide-react";
import { wishlistAtom, removeFromWishlistAtom } from "../store/wishlistStore";
import { addToCartAtom } from "../store/cartStore";

export default function Wishlist() {
  const [wishlistItems] = useAtom(wishlistAtom);
  const [, removeFromWishlist] = useAtom(removeFromWishlistAtom);
  const [, addToCart] = useAtom(addToCartAtom);

  const handleRemoveFromWishlist = (id) => {
    removeFromWishlist(id);
  };

  const handleAddToCart = (item) => {
    addToCart({
      id: item.id,
      title: item.title,
      author: item.author,
      price: item.price,
      image: item.image
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
            <BookOpen className="w-8 h-8 text-blue-600" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">My Wishlist</h1>
          <p className="text-blue-200">Books you want to read ({wishlistItems.length} items)</p>
        </div>

        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div key={item.id} className="bg-white/95 backdrop-blur-lg rounded-3xl p-6 shadow-2xl border border-blue-200/50 group hover:scale-105 transition-transform duration-300">
                <div className="relative mb-4">
                  <div className="w-full h-48 bg-gray-200 rounded-xl overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={() => handleRemoveFromWishlist(item.id)}
                    className="absolute top-2 right-2 bg-white/90 p-2 rounded-full text-red-500 hover:bg-red-50 hover:text-red-600 transition-colors shadow-lg"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                  {!item.inStock && (
                    <div className="absolute bottom-2 left-2 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-semibold">
                      Out of Stock
                    </div>
                  )}
                </div>

                <div className="space-y-3">
                  <div>
                    <h3 className="font-bold text-blue-900 text-lg leading-tight line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-blue-600 text-sm">by {item.author}</p>
                  </div>

                  <div className="flex items-center gap-1">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(item.rating)
                              ? "text-yellow-400 fill-current"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-blue-600">({item.rating})</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-blue-900">${item.price}</span>
                    <span className="text-sm text-gray-500 line-through">${item.originalPrice}</span>
                    <span className="text-sm bg-green-100 text-green-800 px-2 py-1 rounded-full font-semibold">
                      {Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)}% OFF
                    </span>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(item)}
                      disabled={!item.inStock}
                      className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-xl hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      {item.inStock ? "Add to Cart" : "Unavailable"}
                    </button>
                    <button
                      onClick={() => handleRemoveFromWishlist(item.id)}
                      className="bg-red-100 text-red-600 p-2 rounded-xl hover:bg-red-200 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-12 shadow-2xl border border-blue-200/50 text-center">
            <Heart className="w-16 h-16 text-blue-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-blue-900 mb-2">Your Wishlist is Empty</h3>
            <p className="text-blue-600 mb-6">Add books you love to your wishlist and never lose track of them</p>
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
              Browse Books
            </button>
          </div>
        )}
      </div>
    </div>
  );
}