export default function About() {
  return (
    <div className="py-12 px-6 lg:px-24">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">About BookChimp</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <div>
            <img 
              src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80" 
              alt="About us"
              className="rounded-lg shadow-lg"
            />
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">Our Story</h2>
            <p className="text-gray-600 mb-4">
              BookChimp was founded with a simple mission: to make quality books accessible to everyone. 
              We believe that reading transforms lives and opens new worlds of possibility.
            </p>
            <p className="text-gray-600">
              From bestsellers to hidden gems, we curate a diverse collection that caters to every reader's taste.
            </p>
          </div>
        </div>
        
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-600 mb-2">Quality Books</h3>
              <p className="text-gray-600">Carefully selected books from top authors and publishers.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-600 mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Quick and reliable shipping to your doorstep.</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold text-blue-600 mb-2">Great Prices</h3>
              <p className="text-gray-600">Competitive prices and regular discounts.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}