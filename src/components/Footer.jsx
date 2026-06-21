import { 
  Mail, Phone, MapPin, CreditCard, Truck, Shield, RefreshCw, Heart
} from 'lucide-react'
import { SocialIcon } from 'react-social-icons'

const Footer = () => {
  const categories = [
    'Electronics', 'Fashion', 'Shoes', 'Beauty', 
    'Home & Living', 'Sports', 'Toys', 'Books', 'Pet Supplies'
  ]

  const quickLinks = [
    'About Us', 'Contact Us', 'FAQs', 'Shipping Info', 
    'Returns Policy', 'Terms & Conditions', 'Privacy Policy', 'Track Order'
  ]

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Features Bar */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center gap-3">
              <Truck className="text-blue-500" size={32} />
              <div>
                <h4 className="font-semibold text-white">Free Shipping</h4>
                <p className="text-sm text-gray-400">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <RefreshCw className="text-blue-500" size={32} />
              <div>
                <h4 className="font-semibold text-white">30 Days Return</h4>
                <p className="text-sm text-gray-400">Easy returns policy</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Shield className="text-blue-500" size={32} />
              <div>
                <h4 className="font-semibold text-white">Secure Payment</h4>
                <p className="text-sm text-gray-400">100% secure transactions</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Heart className="text-blue-500" size={32} />
              <div>
                <h4 className="font-semibold text-white">24/7 Support</h4>
                <p className="text-sm text-gray-400">Dedicated customer service</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div className="flex flex-col h-full">
            <h3 className="text-xl font-bold text-white mb-4">ShopHub-Store</h3>
            <p className="text-gray-400 mb-4 flex-grow">
              Welcome to ShopHub – your ultimate one-stop destination for all your shopping needs! We bring you an extensive collection of high-quality products ranging from the latest electronics and trendy fashion to home essentials, beauty products, sports gear, toys, books, and much more. At ShopHub, we believe that everyone deserves access to premium products at unbeatable prices. That's why we work directly with top brands and trusted suppliers to offer you the best deals every single day.
            </p>
            <div className="flex gap-3 mt-2">
              <SocialIcon 
                url="https://facebook.com" 
                bgColor="#1877f2"
                fgColor="#ffffff"
                style={{ width: 40, height: 40 }}
                className="hover:scale-110 transition-transform duration-200 rounded-full cursor-pointer"
                target="_blank"
              />
              <SocialIcon 
                url="https://twitter.com" 
                bgColor="#1da1f2"
                fgColor="#ffffff"
                style={{ width: 40, height: 40 }}
                className="hover:scale-110 transition-transform duration-200 rounded-full cursor-pointer"
                target="_blank"
              />
              <SocialIcon 
                url="https://instagram.com" 
                bgColor="#e4405f"
                fgColor="#ffffff"
                style={{ width: 40, height: 40 }}
                className="hover:scale-110 transition-transform duration-200 rounded-full cursor-pointer"
                target="_blank"
              />
              <SocialIcon 
                url="https://youtube.com" 
                bgColor="#ff0000"
                fgColor="#ffffff"
                style={{ width: 40, height: 40 }}
                className="hover:scale-110 transition-transform duration-200 rounded-full cursor-pointer"
                target="_blank"
              />
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Shop by Category</h3>
            <ul className="space-y-2">
              {categories.map((category, idx) => (
                <li key={idx}>
                  <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors duration-200">
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors duration-200">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info & Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-blue-500 flex-shrink-0" />
                <span className="text-gray-400 text-sm">123 Commerce St, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-blue-500 flex-shrink-0" />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-blue-500 flex-shrink-0" />
                <span className="text-gray-400 text-sm">support@shophub.com</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="mt-6">
              <h4 className="text-white mb-2 text-sm font-semibold">Subscribe to Newsletter</h4>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="bg-gray-800 text-white px-4 py-2 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 text-sm"
                />
                <button className="bg-blue-600 px-4 py-2 rounded-r-lg hover:bg-blue-700 transition-colors text-sm whitespace-nowrap">
                  Subscribe
                </button>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="mt-6 pt-4 border-t border-gray-800">
              <p className="text-gray-400 text-sm mb-3">Secure Payment Methods</p>
              <div className="flex flex-wrap gap-3 items-center">
                <CreditCard className="text-gray-400" size={24} />
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSevsRPKCAGaTNdL5p2HJFQE4C-BU0nKh2IVQ&s" 
                  alt="Visa" 
                  className="h-6 w-auto"
                />
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" 
                  alt="Mastercard" 
                  className="h-6 w-auto"
                />
                <img 
                  src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" 
                  alt="PayPal" 
                  className="h-5 w-auto"
                />
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxQ7WnRbQY93-azICgt6lxQQaMRv4SLeJfdA&s" 
                  alt="Amex" 
                  className="h-5 w-auto"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section - Centered */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <p className="text-gray-500 text-sm text-center">
            © 2024 ShopHub. All rights reserved. Made with ❤️ for online shopping
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer