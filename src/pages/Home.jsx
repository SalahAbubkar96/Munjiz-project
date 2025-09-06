import { useState ,useEffect} from 'react';
import { ChevronDown } from 'lucide-react';
import About from '../components/Page/About';
import ServicesCard from '../components/UI/ServicesCard';
import Product from './Product';
import IndustriesServe from '../components/UI/IndustriesServe';
import TecSection from './TecSection';
import Contact from '../components/Page/Contact';
import { useTranslation } from "react-i18next";

const Home = () => {
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const { t } = useTranslation();
    const [ setIsMenuOpen] = useState(false);
          const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };
    useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      const element = document.getElementById(hash);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, []);

  return (
    <>
      {/* Hero Section */}
      <section id="home" className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 text-white relative overflow-hidden flex items-center">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-10 w-32 h-32 bg-white bg-opacity-5 rounded-full animate-pulse"></div>
          <div className="absolute top-1/2 right-10 w-24 h-24 bg-white bg-opacity-10 rounded-full animate-bounce"></div>
          <div className="absolute bottom-1/4 left-1/4 w-16 h-16 bg-white bg-opacity-5 rounded-full animate-ping"></div>
          <div className="absolute top-3/4 right-1/4 w-20 h-20 bg-white bg-opacity-5 rounded-full animate-pulse"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="block mb-2">{t("Hmoe.title")}</span>
              <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                {t("Hmoe.subtitle")}
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed">
              {t("Hmoe.description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:from-orange-600 hover:to-red-700 transform hover:-translate-y-2 transition-all duration-300 shadow-2xl hover:shadow-orange-500/25"
              >
                {t("Hmoe.buttonText")}
              </button>
              <button
                onClick={() => scrollToSection('product')}
                className="border-2 border-white text-white px-10 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-indigo-600 transform hover:-translate-y-2 transition-all duration-300"
              >
                {t("Hmoe.buttonText2")}
              </button>
            </div>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-white opacity-70" />
        </div>
      </section>
      <section id="about">
        <About />
      </section>
      <section id="services">
        <ServicesCard />
      </section>
      <section id="product">
        <Product />
      </section>
      <section id="industries">
        <IndustriesServe />
      </section>
      <section id="technology">
        <TecSection />
      </section>
    
      
          </>

  )
}

export default Home