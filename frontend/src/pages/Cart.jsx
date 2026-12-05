
import { Link } from "react-router-dom";

function Cart({ cart, setCart }) {

  const removeFromCart = (index) => {
  setCart((prevCart) => prevCart.filter((_, i) => i !== index));
};

  const increaseQuantity = (index) => {
    setCart((prevCart) =>
      prevCart.map((product, i) =>
        i === index
          ? { ...product, quantity: (product.quantity || 1) + 1 }
          : product
      )
    );
  };

  const decreaseQuantity = (index) => {
    setCart((prevCart) =>
      prevCart.map((product, i) =>
        i === index
          ? { ...product, quantity: Math.max((product.quantity || 1) - 1, 1) }
          : product
      )
    );
  };

  const totalPrice = cart.reduce(
    (total, product) =>
      total + product.priceCents * (product.quantity || 1),
    0
  );

  const totalItems = cart.reduce(
    (sum, product) => sum + (product.quantity || 1),
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 px-6 md:px-12 lg:px-20 py-10">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        My Shopping Cart
      </h1>

      {cart.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center border border-gray-200">
          <i className="bi bi-cart3 text-5xl text-blue-300"></i>

          <h2 className="text-xl font-semibold mt-4 text-gray-700">
            Your cart is empty
          </h2>

          <p className="text-gray-500 mt-2">
            Add some products to your cart!
          </p>

          <Link
            to="/products"
            className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Shop Now
          </Link>
        </div>
      ) : (
        <div>
          {/* Cart Products */}
          <div className="space-y-4">
            {cart.map((product, index) => (
              <div
                key={`${product.id}-${index}`}
                className="bg-white rounded-xl border border-gray-200 p-4 flex items-center gap-5 shadow-sm"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-24 h-24 object-contain"
                />

                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {product.name}
                  </h2>

                  <p className="text-blue-600 font-bold mt-2">
                    ₹{(product.priceCents / 100).toFixed(2)}
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => decreaseQuantity(index)}
                      className="w-8 h-8 bg-gray-200 rounded hover:bg-gray-300"
                    >
                      −
                    </button>

                    <span className="font-semibold">
                      {product.quantity || 1}
                    </span>

                    <button
                      onClick={() => increaseQuantity(index)}
                      className="w-8 h-8 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      +
                    </button>
                  </div>

                  {/* Item Subtotal */}
                  <p className="text-gray-600 mt-2">
                    Subtotal: ₹
                    {(
                      (product.priceCents * (product.quantity || 1)) /
                      100
                    ).toFixed(2)}
                  </p>

                  {/* Remove Button */}
                  <button
                    onClick={() => removeFromCart(index)}
                    className="mt-3 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                  >
                    <i className="bi bi-trash mr-2"></i>
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Summary */}
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm mt-6">
            <h2 className="text-xl font-bold text-gray-900">
              Cart Summary
            </h2>

            <div className="flex justify-between mt-4 text-gray-600">
              <span>Total Items:</span>
              <span>{totalItems}</span>
            </div>

            <div className="flex justify-between mt-3 text-lg font-bold text-gray-900">
              <span>Total Price:</span>
              <span className="text-blue-600">
                ₹{(totalPrice / 100).toFixed(2)}
              </span>
            </div>
          </div>

          {/* Continue Shopping */}
          <Link
            to="/products"
            className="block text-center w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            <i className="bi bi-arrow-left mr-2"></i>
            Continue Shopping
          </Link>

          {/* Checkout */}
          <Link
            to="/checkout"
            className="block text-center w-full mt-3 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition font-semibold"
          >
            Proceed to Checkout
            <i className="bi bi-arrow-right ml-2"></i>
          </Link>
        </div>
      )}
    </div>
  );
}

export default Cart;
