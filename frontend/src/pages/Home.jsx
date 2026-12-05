import { Link } from "react-router-dom";

function Home({ cart, setCart, wishlist, setWishlist }) {

  const featuredProducts = [
    {
      id: "home-sneakers",
      name: "Stylish Sneakers",
      category: "Footwear",
      image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      priceCents: 159900,
      rating: 4.5,
      oldPrice: 1999,
      discount: "20% OFF",
    },
    {
      id: "home-headphones",
      name: "Wireless Headphones",
      category: "Electronics",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
      priceCents: 254900,
      rating: 4.0,
      oldPrice: 2999,
      discount: "15% OFF",
    },
    {
      id: "home-watch",
      name: "Classic Wrist Watch",
      category: "Accessories",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      priceCents: 224900,
      rating: 5.0,
      oldPrice: 2999,
      discount: "25% OFF",
    },
    {
      id: "home-handbag",
      name: "Elegant Handbag",
      category: "Fashion",
      image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa",
      priceCents: 139900,
      rating: 4.0,
      oldPrice: 1999,
      discount: "30% OFF",
    },
  ];

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);

      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      }

      return [...prev, product];
    });
  };


  return (
    <div className="bg-white">

      {/* Hero Section */}
      <section className="bg-blue-50 min-h-500px flex items-center px-6 md:px-16 lg:px-24 py-12">

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-10">

          {/* Left Content */}
          <div>
            <p className="text-blue-600 font-semibold uppercase tracking-widest mb-4">
              Welcome to ShopEase
            </p>

            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Find Your
              <span className="text-blue-600"> Perfect Style</span>
            </h1>

            <p className="text-gray-600 mt-6 text-lg max-w-lg">
              Discover amazing products, unbeatable prices, and everything
              you need in one place. Your shopping journey starts here.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-8">
              <Link
                to="/products"
                className="bg-blue-600 text-white px-7 py-3 rounded-lg hover:bg-blue-700 transition duration-300 text-center"
              >
                Shop Now
              </Link>

              <Link
                to="/products"
                className="border border-blue-600 text-blue-600 px-7 py-3 rounded-lg hover:bg-blue-100 transition duration-300 text-center"
              >
                Explore Collection
              </Link>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center">
            <img
              src="https://gharplans.pk/_next/image/?url=https%3A%2F%2Fapi.gharplans.pk%2Fimages%2F1788953372087-org4prie8qzzovzhjpbm.avif&w=3840&q=75"
              alt="Shopping collection"
              className="w-full max-w-lg h-350px object-cover rounded-2xl shadow-lg"
            />
          </div>

        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-6 md:px-16 lg:px-24">

        <div className="max-w-7xl mx-auto">

          {/* Heading */}
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Shop by Category
            </h2>

            <p className="text-gray-500 mt-3">
              Explore our wide range of products
            </p>
          </div>

          {/* Category Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

            {/* Electronics */}
            <div className="group cursor-pointer text-center">
              <div className="overflow-hidden rounded-xl bg-blue-50">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ66t-ttt-5EaGdFcT1cZfqO2V7KdnYdrkRQQfsZodpMw&s=10"
                  alt="Electronics"
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-lg font-semibold mt-4 text-gray-800">
                Electronics
              </h3>
            </div>

            {/* Fashion */}
            <div className="group cursor-pointer text-center">
              <div className="overflow-hidden rounded-xl bg-blue-50">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrwxY9tn80SQi2uAawZLGwKhNz1azEEE1J1SgIEypGNw&s=10"
                  alt="Fashion"
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-lg font-semibold mt-4 text-gray-800">
                Fashion
              </h3>
            </div>

            {/* Beauty */}
            <div className="group cursor-pointer text-center">
              <div className="overflow-hidden rounded-xl bg-blue-50">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8fCQNULNsLx7_qbyqQ2MiYb-7A1sem3ifwloyC9QIHQ&s=10"
                  alt="Beauty products"
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-lg font-semibold mt-4 text-gray-800">
                Beauty
              </h3>
            </div>

            {/* Home & Living */}
            <div className="group cursor-pointer text-center">
              <div className="overflow-hidden rounded-xl bg-blue-50">
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSc1Ts6cGgj37MKAF98ulpBKu_GvseJiivkiZIy1DY1w&s=10"
                  alt="Home and Living"
                  className="w-full h-48 object-cover group-hover:scale-110 transition duration-500"
                />
              </div>
              <h3 className="text-lg font-semibold mt-4 text-gray-800">
                Home & Living
              </h3>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 px-6 md:px-16 lg:px-24 bg-white">
        <div className="max-w-7xl mx-auto">

          {/* Section Heading */}
          <div className="flex justify-between items-center mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Featured Products
              </h2>
              <p className="text-gray-500 mt-2">
                Our most popular picks for you
              </p>
            </div>

            <Link
              to="/products"
              className="hidden sm:block text-blue-600 font-semibold hover:text-blue-800"
            >
              View All →
            </Link>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            {featuredProducts.map((product) => {
              const isLiked = wishlist.some(
                (item) => item.id === product.id
              );

              return (
                <div
                  key={product.id}
                  className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition duration-300 group"
                >
                  {/* Product Image */}
                  <div className="relative bg-gray-50 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                    />

                    <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                      {product.discount}
                    </span>

                    {/* Wishlist Button */}
                    <button
                      onClick={() => toggleWishlist(product)}
                      className="absolute top-3 right-3 bg-white w-9 h-9 rounded-full shadow flex items-center justify-center hover:text-red-500 transition"
                      aria-label="Toggle wishlist"
                    >
                      <i
                        className={`bi ${isLiked
                          ? "bi-heart-fill text-red-500"
                          : "bi-heart text-gray-500"
                          }`}
                      ></i>
                    </button>
                  </div>

                  {/* Product Details */}
                  <div className="p-4">
                    <p className="text-sm text-gray-400">
                      {product.category}
                    </p>

                    <h3 className="font-semibold text-gray-800 mt-1">
                      {product.name}
                    </h3>

                    {/* Rating */}
                    <div className="text-yellow-400 text-sm mt-2">
                      <i className="bi bi-star-fill"></i>
                      <span className="text-gray-400 ml-2">
                        ({product.rating.toFixed(1)})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-2 mt-3">
                      <span className="font-bold text-gray-900">
                        ₹{(product.priceCents / 100).toLocaleString("en-IN")}
                      </span>

                      <span className="text-sm text-gray-400 line-through">
                        ₹{product.oldPrice.toLocaleString("en-IN")}
                      </span>
                    </div>

                    {/* Add to Cart */}
                    <button
                      onClick={() => addToCart(product)}
                      className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700 transition"
                    >
                      <i className="bi bi-bag-plus mr-2"></i>
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })}

          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="px-6 md:px-16 lg:px-24 py-10">
        <div className="max-w-7xl mx-auto bg-blue-600 rounded-2xl overflow-hidden">

          <div className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-12 gap-8">

            {/* Left Content */}
            <div className="text-white text-center md:text-left">
              <p className="uppercase tracking-widest text-blue-100 font-semibold text-sm">
                Limited Time Offer
              </p>

              <h2 className="text-3xl md:text-5xl font-bold mt-3">
                Up to 60% OFF
              </h2>

              <p className="text-blue-100 mt-4 text-lg">
                On selected products. Don't miss out on amazing deals!
              </p>

              <button className="mt-6 bg-white text-blue-400 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition duration-300">
                Shop Deals
                <i className="bi bi-arrow-right ml-2"></i>
              </button>
            </div>

            {/* Right Image */}
            <div className="w-full md:w-1/2 flex justify-center">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2fBzHNaVILUoDWE2XmTJoPSi7IUif9gMx25p5W2VUwA&s=10"
                alt="Shopping sale offer"
                className="w-full max-w-lg h-64 object-cover rounded-xl"
              />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;