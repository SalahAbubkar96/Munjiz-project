import { useState, useEffect } from "react";
import { Link, NavLink , useNavigate} from "react-router-dom";

import {
  ChevronDown,
  Code,
  TestTube,
  Users,
  Smartphone,
  Building2,
  Heart,
  Shield,
  Truck,
  MapPin,
  Mail,
  Phone,
  Globe,
  Menu,
  X,
  CheckCircle,
  Star,
} from "lucide-react";
import "../Styles/Header.css"; // تأكد من إنشاء هذا الملف
import { useTranslation } from "react-i18next";
import LanguageIcon from "@mui/icons-material/Language";
import navData from "../assets/data"; // تأكد من إنشاء هذا الملف
const LanguageSwitcher = ({ className }) => {
  const { i18n } = useTranslation();

  return (
    <button
      className={className}
      onClick={() => i18n.changeLanguage(i18n.language === "en" ? "ar" : "en")}
    >
      {i18n.language === "en" ? "AR" : "EN"}
      <LanguageIcon className="cursor-pointer" />
    </button>
  );
};
const Header = () => {
    

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const sections = ["home", "about", "services", "product", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

 const navigate = useNavigate();

  const scrollToSection = (sectionId) => {
    if (sectionId === "contact") {
      // انتقل إلى صفحة مستقلة
      navigate("/contact");
    } else {
      // انتقل داخل صفحة Home
      navigate("/");
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100); // تأخير بسيط لضمان تحميل الصفحة
    }
    setIsMenuOpen(false);
  };


  return (
    <header className={`header ${scrollY > 50 ? "header-scrolled" : ""}`}>
      <nav className="nav-container">
        <div className="nav-flex">
          <div
            className={`nav-title ${scrollY > 50 ? "nav-title-scrolled" : ""}`}
          >
            Munjiz Business Solutions
          </div>
          {/* Desktop Menu */}
          <ul className="nav-list">
            {navData.map((item, index) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`nav-btn ${
                    activeSection === item.id ? "nav-btn-active" : ""
                  } ${scrollY > 50 ? "nav-btn-scrolled" : ""}`}
                >
                  {/* <h3 className="text-white">{t(`services.${index}.title`)}</h3> */}
                  <NavLink to={`/#${item.id}`}> {t(`nav.${index}.title`)}</NavLink>
                </button>
              </li>
            ))}
            <li>
              <LanguageSwitcher className="nav-btn " />
            </li>
          </ul>
          {/* Mobile Menu Button */}
          <button
            className={`menu-btn ${scrollY > 50 ? "menu-btn-scrolled" : ""}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="menu-icon" />
            ) : (
              <Menu className="menu-icon" />
            )}
          </button>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="mobile-menu">
            <ul className="mobile-list">
              {navData.map((item, index) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className="mobile-btn"
                  >
                    {t(`nav.${index}.title`)}
                  </button>
                </li>
              ))}
              <li>
                <LanguageSwitcher className="nav-btn bg-blue-500 " />
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
