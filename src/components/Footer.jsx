import { Link } from "react-router-dom";
import { footerData, policyLinks, socialLinks } from "../data/footer";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-blue-50 to-yellow-50 pt-20 pb-8 px-6 lg:px-24">
      <div className="max-w-[1300px] m-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 border-2 border-blue-600 flex items-center justify-center text-blue-600 font-bold text-lg">
                E
              </div>
              <h2 className="text-2xl font-extrabold text-gray-900">
                BookChimp
              </h2>
            </div>
            <p className="text-gray-600 mb-6">
              A lectus ac pulvinar tincidunt accumsan. Ulla mcorper dolor at
              lectus ac sed facilis isaclect. Molestie aliquam ut blandit nibh
              vulputatctus in sit egestas in dolor dui purus tincidunt.
            </p>
            <h3 className="font-semibold text-gray-900 mb-2">Follow Us</h3>
            <div className="flex items-center gap-3">
              {socialLinks.map((social, i) => (
                <Link
                  key={i}
                  to={social.path}
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white hover:opacity-80 transition bg-blue-600"
                >
                  <i className={`${social.icon} text-lg`}></i>
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Columns */}
          {footerData.map((section, i) => (
            <div key={i}>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {section.title}
              </h3>
              <ul className="space-y-2 text-gray-600">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <Link
                      to={link.path}
                      className=" transition"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 border-t border-gray-300 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
          <p>© Copyright 2025 BookChimp</p>
          <div className="flex items-center gap-4 mt-3 md:mt-0">
            {policyLinks.map((item, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span>–</span>}
                <Link to={item.path} className="hover:text-blue-600 transition">
                  {item.name}
                </Link>
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
