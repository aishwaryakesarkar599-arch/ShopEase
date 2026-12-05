
import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';

function Products({ cart, setCart, wishlist = [], setWishlist }) {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortOption, setSortOption] = useState('default');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchParams] = useSearchParams();
  const searchTerm = (searchParams.get('search') || '').trim().toLowerCase();

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    console.log('Added to cart:', product.name);
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) => {
      const alreadyLiked = prev.some((item) => item.id === product.id);

      if (alreadyLiked) {
        return prev.filter((item) => item.id !== product.id);
      }

      return [...prev, product];
    });
  };

  // Fetch Products
  useEffect(() => {
    fetch('https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Search + Category Filter
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === 'all' || product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm);

    return matchesCategory && matchesSearch;
  });

  // Sort Products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'low') {
      return a.priceCents - b.priceCents;
    }

    if (sortOption === 'high') {
      return b.priceCents - a.priceCents;
    }

    return 0;
  });

  return (
    <div className="min-h-screen bg-gray-50 px-6 md:px-12 lg:px-20 py-10">

      {/* Page Heading */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            All Products
          </h1>

          <p className="text-gray-500 mt-2">
            Explore our collections and find your favourite one.
          </p>

          {/* Search Result Message */}
          {searchTerm && (
            <p className="text-blue-600 mt-2">
              Search results for: "{searchTerm}"
            </p>
          )}
        </div>

        {/* Category and Sort */}
        <div className="flex flex-wrap items-center gap-3 md:justify-end">

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2.5 text-gray-600 outline-none focus:border-blue-500 bg-white"
          >
            <option value="all">All Categories</option>
            <option value="Electronics & Gadgets">Electronics</option>
            <option value="Fashion & Apparel">Fashion</option>
            <option value="Beauty & Personal Care">Beauty</option>
            <option value="Home & Kitchen">Home & Living</option>
          </select>

          {/* Sort */}
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-2.5 text-gray-600 outline-none focus:border-blue-500 bg-white"
          >
            <option value="default">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Product Count */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600 text-sm">
          Showing {sortedProducts.length} products
        </p>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-20">
          <p className="text-blue-600 text-lg font-medium">
            Loading products...
          </p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="text-center py-20">
          <p className="text-red-500 font-medium">
            Error: {error}
          </p>
        </div>
      )}

      {/* Product Grid */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {sortedProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 hover:shadow-lg transition duration-300"
            >
              {/* Product Image & Wishlist Button */}
              <div className="relative">
                <Link to={`/products/${product.id}`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-contain cursor-pointer hover:scale-105 transition duration-300"
                  />
                </Link>

                <button
                  onClick={() => toggleWishlist(product)}
                  className="absolute top-2 right-2 bg-white shadow-md rounded-full w-10 h-10 flex items-center justify-center hover:scale-110 transition"
                >
                  <i
                    className={`bi ${wishlist.some((item) => item.id === product.id)
                      ? 'bi-heart-fill text-red-500'
                      : 'bi-heart text-gray-500'
                      } text-xl`}
                  ></i>
                </button>
              </div>

              {/* Product Details */}
              <div className="mt-4">
                <p className="text-sm text-blue-600 capitalize">
                  {product.category}
                </p>

                <Link
                  to={`/products/${product.id}`}
                  className="text-lg font-semibold text-gray-800 mt-1 line-clamp-1 hover:text-blue-600 transition cursor-pointer"
                >
                  {product.name}
                </Link>

                <div className="flex justify-between items-center mt-4">
                  <span className="text-xl font-bold text-gray-900">
                    ₹{(product.priceCents / 100).toFixed(2)}
                  </span>

                  <span className="text-yellow-500 text-sm">
                    <i className="bi bi-star-fill"></i>
                    {' '}{product.rating?.stars ?? 'N/A'}
                    <span className="text-gray-400 ml-1">
                      ({product.rating?.count ?? 0})
                    </span>
                  </span>
                </div>

                {/* Add to Cart */}
                <button
                  onClick={() => addToCart(product)}
                  className="w-full bg-blue-600 text-white py-2 rounded-lg mt-4 hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}

          {/* Empty State */}
          {sortedProducts.length === 0 && (
            <div className="col-span-full text-center py-20 bg-white rounded-xl border border-gray-200">
              <i className="bi bi-box-seam text-5xl text-blue-300"></i>

              <h2 className="text-xl font-semibold text-gray-700 mt-4">
                No products found
              </h2>

              <p className="text-gray-400 mt-2">
                {searchTerm
                  ? `No products match "${searchTerm}". Try another name.`
                  : 'No products available in this category.'}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Products;
