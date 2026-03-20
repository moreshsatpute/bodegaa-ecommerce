import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiPhone, FiMail, FiMapPin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div>
          <div className="mb-4">
            <span className="text-white font-extrabold text-2xl">Bodegaa</span>
            <p className="text-green-200 text-xs mt-0.5">Best in Quality</p>
          </div>
          <div className="space-y-2 text-sm text-green-100">
            <p className="flex items-start gap-2"><FiMapPin className="mt-0.5 flex-shrink-0" size={14} /> Matrusri Nagar, Miyapur, Hyderabad, 500049</p>
            <p className="flex items-center gap-2"><FiPhone size={14} /> +91 8886541155</p>
            <p className="flex items-center gap-2"><FiMail size={14} /> supermarketsbodegaa@gmail.com</p>
            <p className="text-xs text-green-200 mt-2">Work hours: 9:00 AM - 6:00 PM, Mon - Sat</p>
          </div>
        </div>

        {/* Account */}
        <div>
          <h4 className="font-semibold text-lg mb-4">Account</h4>
          <ul className="space-y-2 text-sm text-green-100">
            {["Wishlist", "Cart", "Track Order", "Shipping Details"].map((l) => (
              <li key={l}><Link to="#" className="hover:text-white transition">{l}</Link></li>
            ))}
          </ul>
        </div>

        {/* Useful Links */}
        <div>
          <h4 className="font-semibold text-lg mb-4">Useful Links</h4>
          <ul className="space-y-2 text-sm text-green-100">
            {["About Us", "Contact Us", "Terms And Conditions", "Privacy Policy"].map((l) => (
              <li key={l}><Link to="#" className="hover:text-white transition">{l}</Link></li>
            ))}
          </ul>
        </div>

        {/* Help Center */}
        <div>
          <h4 className="font-semibold text-lg mb-4">Help Center</h4>
          <ul className="space-y-2 text-sm text-green-100">
            {["Return Policy", "Refund Policy", "FAQs"].map((l) => (
              <li key={l}><Link to="#" className="hover:text-white transition">{l}</Link></li>
            ))}
          </ul>
          <div className="flex gap-3 mt-6">
            <a href="https://www.facebook.com" target="_blank" rel="noreferrer" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 transition"><FiFacebook size={16} /></a>
            <a href="https://www.instagram.com" target="_blank" rel="noreferrer" className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/40 transition"><FiInstagram size={16} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-green-700 py-4 text-center text-xs text-green-200">
        © 2025, All copy rights reserved, Bodegaa Supermarkets Private Limited
      </div>
    </footer>
  );
}
