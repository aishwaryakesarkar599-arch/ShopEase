
import { Link } from 'react-router-dom';

function Wishlist({ wishlist = [], setWishlist, cart, setCart }) {
  const removeFromWishlist = (productId) => {
    setWishlist((prev) => prev.filter((item) => item.id !== productId));
  };
  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  return (
    <div className="min-h-screen bg-blue-50 px-6 py-16">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm p-8">

        <h1 className="text-3xl font-bold text-gray-900">
          My Wishlist <span className="text-blue-600">♡</span>
        </h1>

        <p className="text-gray-500 mt-3">
          Your favorite products will appear here.
        </p>

        {/* Wishlist Products */}
        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

            {wishlist.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                {/* Product Image */}
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-contain"
                  />

                  {/* Remove Heart */}
                  <button
                    onClick={() => removeFromWishlist(product.id)}
                    className="absolute top-2 right-2 bg-white shadow rounded-full w-10 h-10 flex items-center justify-center hover:scale-110 transition"
                    title="Remove from wishlist"
                  >
                    <i className="bi bi-heart-fill text-red-500 text-xl"></i>
                  </button>
                </div>

                {/* Product Details */}
                <div className="mt-4">
                  <p className="text-sm text-blue-600 capitalize">
                    {product.category}
                  </p>

                  <h2 className="text-lg font-semibold text-gray-800 mt-1">
                    {product.name}
                  </h2>

                  <p className="text-xl font-bold text-gray-900 mt-3">
                    ₹{(product.priceCents / 100).toFixed(2)}
                  </p>

                  {/* Add to Cart Later */}
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    <i className="bi bi-cart-plus mr-2"></i>
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty Wishlist */
          <div className="text-center py-16">
            <i className="bi bi-heart text-6xl text-blue-300"></i>

            <h2 className="text-xl font-semibold text-gray-700 mt-5">
              Your wishlist is empty
            </h2>

            <p className="text-gray-400 mt-2">
              Start adding products you love!
            </p>

            <Link
              to="/products"
              className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
            >
              Explore Products
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}

export default Wishlist;
