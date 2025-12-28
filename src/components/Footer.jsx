import logo from "../assets/images/logo.png";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";
import { useLanguage } from "../contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  return (
    <footer className="bg-teal-50 border-t border-teal-100 pt-16 pb-8 px-6 md:px-20 mt-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo & Info */}
          <div>
            <div>
              <img src={logo} alt="Clinic Logo " className="w-40 h-20" />
            </div>
            <p className="text-sm mb-4 leading-relaxed">
              {t.footer_desc}
            </p>

            {/* Contact moved here */}
            <div className="space-y-3 text-sm mt-4">
              <div className="flex items-start gap-3">
                <FaMapMarkerAlt className="mt-1 text-teal-600" />
                <p>72 Westheimer Rd. Santa Ana, Illinois</p>
              </div>

              <div className="flex items-center gap-3">
                <FaPhoneAlt className="text-teal-600" />
                <p>(704) 555-0127</p>
              </div>

              <div className="flex items-center gap-3">
                <FaEnvelope className="text-teal-600" />
                <p>tim.jennings@example.com</p>
              </div>
            </div>

            <div className="flex space-x-3 text-teal-600 mt-4">
              <FaInstagram className="cursor-pointer hover:opacity-75" />
              <FaFacebookF className="cursor-pointer hover:opacity-75" />
              <FaYoutube className="cursor-pointer hover:opacity-75" />
              <FaLinkedinIn className="cursor-pointer hover:opacity-75" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-800">{t.footer_quick_links}</h3>
            <ul className="space-y-2 text-sm">
              <li className="hover:underline cursor-pointer">{t.nav_home}</li>
              <li className="hover:underline cursor-pointer">{t.nav_about}</li>
              <li className="hover:underline cursor-pointer">{t.nav_services}</li>
              <li className="hover:underline cursor-pointer">{t.nav_testimonial}</li>
              <li className="hover:underline cursor-pointer">{t.nav_contact}</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-800">{t.footer_services}</h3>
            <ul className="space-y-2 text-sm">
              <li>Sports Injury Rehabilitation</li>
              <li>Post-Surgical Therapy</li>
              <li>Pain Management Therapy</li>
              <li>Neurological Rehabilitation</li>
              <li>Orthopedic Rehabilitation</li>
              <li>Pediatric & Geriatric Therapy</li>
            </ul>
          </div>

          {/* Time */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-800">{t.footer_time}</h3>
            <ul className="space-y-2 text-sm">
              <li>{t.footer_mon_fri}</li>
              <li className="text-gray-500">(8:00 - 9:00)</li>
              <li>{t.footer_sat}</li>
              <li className="text-gray-500">(10:00 - 6:00)</li>
              <li>{t.footer_sun}</li>
              <li className="text-gray-500">{t.footer_closed}</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t mt-6 pt-4 text-sm flex flex-col md:flex-col justify-between items-center">
          <p>{t.footer_copyright}</p>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">
              {t.footer_privacy}
            </span>
            <span className="hover:underline cursor-pointer">
              {t.footer_terms}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
