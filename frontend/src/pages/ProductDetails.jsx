
import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

function ProductDetails({ setCart, wishlist = [], setWishlist }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        return response.json();
      })
      .then((data) => {
        const foundProduct = data.find(
          (item) => String(item.id) === String(id)
        );

        if (!foundProduct) {
          throw new Error('Product not found');
        }

        setProduct(foundProduct);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  const addToCart = () => {
    setCart((prevCart) => [...prevCart, product]);
  };

  const toggleWishlist = () => {
    setWishlist((prev) => {
      const alreadyLiked = prev.some((item) => item.id === product.id);

      if (alreadyLiked) {
        return prev.filter((item) => item.id !== product.id);
      }

      return [...prev, product];
    });
  };

  const isWishlisted = product
    ? wishlist.some((item) => item.id === product.id)
    : false;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-blue-600 text-lg font-medium">Loading product...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 gap-4">
        <p className="text-red-500 font-medium">{error}</p>
        <Link
  to="/products"
  className="inline-flex items-center bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition duration-300 mb-8"
>
  <i className="bi bi-arrow-left mr-2"></i>
  Back to Products
</Link>
      </div>
  );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 md:px-12 lg:px-20 py-12">
      <div className="max-w-6xl mx-auto">

       <Link
  to="/products"
  className="inline-flex items-center bg-blue-600 text-white px-5 py-2.5 rounded-lg hover:bg-blue-700 transition duration-300 mb-8"
>
  <i className="bi bi-arrow-left mr-2"></i>
  Back to Products
</Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-10">

          {/* Product Image */}
          <div className="bg-gray-50 rounded-xl flex items-center justify-center p-6">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 object-contain"
            />
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">
            <p className="text-blue-600 capitalize font-medium">
              {product.category}
            </p>

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mt-3">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mt-4 text-yellow-500">
              <i className="bi bi-star-fill"></i>
              <span>{product.rating?.stars ?? 'N/A'}</span>
              <span className="text-gray-400">
                ({product.rating?.count ?? 0} reviews)
              </span>
            </div>

            <p className="text-3xl font-bold text-gray-900 mt-6">
              ₹{(product.priceCents / 100).toFixed(2)}
            </p>

            <p className="text-gray-600 leading-7 mt-5">
              {product.description || `Explore ${product.name}, a great addition to your collection. Check out its details and add it to your shopping cart.`}
            </p>

            {/* Add to Cart */}
            <button
              onClick={addToCart}
              className="w-full bg-blue-600 text-white py-3 rounded-lg mt-8 hover:bg-blue-700 transition font-semibold"
            >
              <i className="bi bi-bag-plus mr-2"></i>
              Add to Cart
            </button>

            {/* Wishlist */}
            <button
              onClick={toggleWishlist}
              className="w-full border border-gray-300 text-gray-700 py-3 rounded-lg mt-3 hover:bg-gray-50 transition font-semibold"
            >
              <i className={`bi ${isWishlisted ? 'bi-heart-fill text-red-500' : 'bi-heart'} mr-2`}></i>
              {isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
