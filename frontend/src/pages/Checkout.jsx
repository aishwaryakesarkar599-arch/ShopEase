import { useState } from 'react';
import { Link } from 'react-router-dom';

function Checkout({ cart, setCart }) {
  const [customer, setCustomer] = useState({
    fullname: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });

  const handleChange = (e) => {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  };

  const totalPrice = cart.reduce(
    (total, product) =>
      total + (Number(product.priceCents) || 0) * (product.quantity || 1),
    0
  );

  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderError, setOrderError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setOrderError('');

    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    if (
      !customer.fullname ||
      !customer.email ||
      !customer.phone ||
      !customer.address ||
      !customer.city ||
      !customer.state ||
      !customer.pincode
    ) {
      alert('Please fill in all shipping details!');
      return;
    }

    const token = localStorage.getItem('access');

    if (!token) {
      setOrderError('Please login before placing an order.');
      return;
    }

    try {
      const response = await fetch('http://127.0.0.1:8000/api/orders/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          customer_name: customer.fullname,
          email: customer.email,
          address: `${customer.address}, ${customer.city}, ${customer.state}, ${customer.pincode}, Phone: ${customer.phone}`,
          total_amount: totalPrice / 100,
          items: cart,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setOrderError(data.message || 'Failed to place order.');
        return;
      }

      setOrderPlaced(true);
      setCart([]);
    } catch (error) {
      setOrderError('Unable to connect to the backend. Please try again.');
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white shadow-lg rounded-2xl p-10 text-center max-w-lg w-full">
          <div className="text-green-500 text-6xl mb-4">
            <i className="bi bi-check-circle-fill"></i>
          </div>

          <h1 className="text-3xl font-bold text-gray-900">
            Order Placed Successfully!
          </h1>

          <p className="text-gray-500 mt-3">
            Thank you for shopping with ShopEase. Your order has been placed successfully.
          </p>

          <Link
            to="/products"
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg mt-6 hover:bg-blue-700 transition"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Checkout
          </h1>
          <p className="text-gray-500 mt-2">
            Complete your order by filling in your shipping details.
          </p>
        </div>

        {/* Checkout Form */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* Shipping Details */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Shipping Details
            </h2>

            {/* Full Name */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="fullname"
                value={customer.fullname}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={customer.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Phone */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone"
                value={customer.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Address */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">
                Full Address
              </label>
              <textarea
                name="address"
                value={customer.address}
                onChange={handleChange}
                placeholder="Enter your full address"
                rows="3"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* City */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">
                City
              </label>
              <input
                type="text"
                name="city"
                value={customer.city}
                onChange={handleChange}
                placeholder="Enter your city"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* State */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">
                State
              </label>
              <input
                type="text"
                name="state"
                value={customer.state}
                onChange={handleChange}
                placeholder="Enter your state"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Pincode */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">
                Pincode
              </label>
              <input
                type="text"
                name="pincode"
                value={customer.pincode}
                onChange={handleChange}
                placeholder="Enter your pincode"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 md:col-span-1">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Order Summary
            </h2>

            {cart.length === 0 ? (
              <p className="text-gray-500 text-center py-6">
                Your cart is empty.
              </p>
            ) : (
              <div className="space-y-4">
                {cart.map((product, index) => (
                  <div
                    key={`${product.id}-${index}`}
                    className="flex justify-between items-center border-b border-gray-100 pb-4"
                  >
                    <div>
                      <h3 className="font-medium text-gray-800">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500">
                        Qty: {product.quantity || 1}
                      </p>
                    </div>

                    <p className="font-semibold text-gray-900">
                      ₹{(
                        ((Number(product.priceCents) || 0) * (product.quantity || 1)) / 100
                      ).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Price Details */}
            <div className="border-t border-gray-200 mt-6 pt-4 space-y-3">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>₹{(totalPrice / 100).toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>

              <div className="flex justify-between text-lg font-bold text-gray-900 border-t pt-3">
                <span>Total</span>
                <span>₹{(totalPrice / 100).toFixed(2)}</span>
              </div>
            </div>
          </div>


          {orderError && (
            <p className="md:col-span-2 text-red-600 text-center">
              {orderError}
            </p>
          )}
          {/* Place Order Button */}
          <button
            type="submit"
            disabled={cart.length === 0}
            className="md:col-span-2 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-semibold disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            Place Order
          </button>
        </form>

      </div>
    </div>
  );

}

export default Checkout
