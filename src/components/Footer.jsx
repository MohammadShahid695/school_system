import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-blue-600 text-white py-10 mt-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-6">
        {/* Newsletter Section */}
        <div>
          <h2 className="text-lg font-semibold mb-2">
            Subscribe to our Newsletter
          </h2>
          <p className="text-sm mb-4">
            Get updated about admission forms, deadlines and articles to help
            you through the process.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter email here..."
              className="px-3 py-2 rounded-l-md text-black w-full focus:outline-none"
            />
            <button className="bg-yellow-400 text-black px-4 py-2 rounded-r-md font-semibold hover:bg-yellow-500">
              Subscribe
            </button>
          </div>
        </div>

        {/* Important Links */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Important Links</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/">Schools in India</Link>
            </li>
            <li>
              <Link to="/">Other Schools in India</Link>
            </li>
            <li>
              <Link to="/">Colleges in India</Link>
            </li>
            <li>
              <Link to="/">Advertise With Us</Link>
            </li>
            <li>
              <Link to="/">Common Admissions</Link>
            </li>
            <li>
              <Link to="/">Edunify India</Link>
            </li>
          </ul>
        </div>

        {/* Support Links */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Support</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link to="/">Privacy Policy</Link>
            </li>
            <li>
              <Link to="/">Terms and Conditions</Link>
            </li>
            <li>
              <Link to="/">Refund Policy</Link>
            </li>
            <li>
              <Link to="/">Contact Us</Link>
            </li>
            <li>
              <Link to="/">About Us</Link>
            </li>
            <li>
              <Link to="/">CGPA Converter</Link>
            </li>
            <li>
              <Link to="/">Uniform Application by Edunify</Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="mt-10 border-t border-blue-400 pt-4 text-center text-sm">
        © {new Date().getFullYear()} Uniform Ventures Pvt. Ltd. All rights
        reserved.
      </div>
    </footer>
  );
}
