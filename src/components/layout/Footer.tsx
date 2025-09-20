import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About School */}
          <div>
            <h5 className="text-white font-semibold text-lg mb-4">
              About School
            </h5>
            <p className="mb-4 text-sm leading-relaxed">
              Kandenuwara Tamil Maha Vidyalayam is committed to providing
              quality education to students in the Matale district, nurturing
              them to become responsible citizens and future leaders.
            </p>
            <div className="flex space-x-3">
              <a
                href="#"
                className="bg-gray-700 hover:bg-purple-700 p-2 rounded transition-colors"
              >
                <span className="sr-only">Facebook</span>
                📘
              </a>
              <a
                href="#"
                className="bg-gray-700 hover:bg-purple-700 p-2 rounded transition-colors"
              >
                <span className="sr-only">Twitter</span>
                🐦
              </a>
              <a
                href="#"
                className="bg-gray-700 hover:bg-purple-700 p-2 rounded transition-colors"
              >
                <span className="sr-only">Instagram</span>
                📷
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-semibold text-lg mb-4">
              Quick Links
            </h5>
            <div className="space-y-2">
              <Link
                href="/"
                className="block hover:text-purple-400 transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="block hover:text-purple-400 transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/news"
                className="block hover:text-purple-400 transition-colors"
              >
                News
              </Link>
              <Link
                href="/academics"
                className="block hover:text-purple-400 transition-colors"
              >
                Academics
              </Link>
              <Link
                href="/contact"
                className="block hover:text-purple-400 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          {/* Resources */}
          <div>
            <h5 className="text-white font-semibold text-lg mb-4">Resources</h5>
            <div className="space-y-2">
              <Link
                href="#"
                className="block hover:text-purple-400 transition-colors"
              >
                Academic Calendar
              </Link>
              <Link
                href="#"
                className="block hover:text-purple-400 transition-colors"
              >
                Downloads
              </Link>
              <Link
                href="#"
                className="block hover:text-purple-400 transition-colors"
              >
                Photo Gallery
              </Link>
              <Link
                href="#"
                className="block hover:text-purple-400 transition-colors"
              >
                FAQ
              </Link>
              <Link
                href="/achievements"
                className="block hover:text-purple-400 transition-colors"
              >
                Achievements
              </Link>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h5 className="text-white font-semibold text-lg mb-4">Contact</h5>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <span className="text-purple-400">📍</span>
                <span>Kandenuwara, Matale, Central Province, Sri Lanka</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-purple-400">📞</span>
                <span>+94 XX XXX XXXX</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-purple-400">✉️</span>
                <span>info@ktmv.lk</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-purple-400">🕐</span>
                <span>7:30 AM - 4:30 PM (Mon - Fri)</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm">
          <p>
            &copy; 2025 Kandenuwara Tamil Maha Vidyalayam. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
