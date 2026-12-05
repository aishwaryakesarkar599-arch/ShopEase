import { Link } from 'react-router-dom';
import { SiShopify } from 'react-icons/si';

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">

      <div className="max-w-7xl mx-auto px-6 md:px-16 lg:px-24 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <SiShopify className="text-blue-500 text-3xl" />
              <span className="text-2xl font-bold text-white">ShopEase</span>
            </Link>

            <p className="text-sm text-gray-400 leading-6">
              Your one-stop destination for quality products, amazing deals,
              and a wonderful shopping experience.
            </p>

            {/* Social Media */}
            <div className="flex gap-4 mt-6 text-xl">
              <a href="#" className="hover:text-blue-400 transition">
                <i className="bi bi-facebook"></i>
              </a>

              <a href="#" className="hover:text-blue-400 transition">
                <i className="bi bi-instagram"></i>
              </a>

              <a href="#" className="hover:text-blue-400 transition">
                <i className="bi bi-twitter-x"></i>
              </a>

              <a href="#" className="hover:text-blue-400 transition">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Quick Links</h3>

            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
              <li><Link to="/products" className="hover:text-blue-400 transition">Shop</Link></li>
              <li><Link to="/wishlist" className="hover:text-blue-400 transition">Wishlist</Link></li>
              <li><Link to="/cart" className="hover:text-blue-400 transition">My Cart</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Customer Service</h3>

            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition">Contact Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">FAQs</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition">Returns & Refunds</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-5">Contact Info</h3>

            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <i className="bi bi-geo-alt text-blue-400"></i>
                <span>Pune, Maharashtra, India</span>
              </li>

              <li className="flex items-center gap-3">
                <i className="bi bi-envelope text-blue-400"></i>
                <span>support@shopease.com</span>
              </li>

              <li className="flex items-center gap-3">
                <i className="bi bi-telephone text-blue-400"></i>
                <span>+91 877235 87362</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">

          <p>
            © {new Date().getFullYear()} ShopEase. All rights reserved.
          </p>

          <div className="flex gap-5">
            <a href="#" className="hover:text-blue-400 transition">Privacy Policy</a>
            <a href="#" className="hover:text-blue-400 transition">Terms & Conditions</a>
          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;