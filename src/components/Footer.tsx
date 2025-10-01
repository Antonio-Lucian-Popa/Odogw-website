import { Link } from 'react-router-dom';
import { Leaf, Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-700 to-green-900 rounded-full flex items-center justify-center">
                <Leaf className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">ODOGWU</span>
            </Link>
            <p className="text-gray-400 text-sm mb-4">
              Cubana Trading and Investment Co. Ltd. Premium Herbal Alcoholic Brand - Crafted with tradition, served with excellence.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 bg-gray-800 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Home</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-green-500 transition-colors text-sm">About Us</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Products</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Blog</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Products</h3>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Odogwu Bitters</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Odogwu Hammer</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Herbal Collection</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Classic Blend</Link></li>
              <li><Link to="/products" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Special Editions</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">Lagos, Nigeria</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-400 text-sm">+234 (0) 123 456 7890</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-gray-400 text-sm">info@odogwubitters.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              {currentYear} Vision Software. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <Link to="#" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Privacy Policy</Link>
              <Link to="#" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Terms of Service</Link>
              <Link to="#" className="text-gray-400 hover:text-green-500 transition-colors text-sm">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
