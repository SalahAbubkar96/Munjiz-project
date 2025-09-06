import React from 'react'
import { ChevronDown, Code, TestTube, Users, Smartphone, Building2, Heart, Shield, Truck, MapPin, Mail, Phone, Globe, Menu, X, CheckCircle, Star, Home } from 'lucide-react';
import { useTranslation } from "react-i18next";
import { useEffect } from 'react';

const Product = () => {
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
      const { t , i18n } = useTranslation();
      const direction = i18n.language === "ar" ? "rtl" : "ltr";

      const productFeatures = [
        t("Product.productFeatures.0"),
        t("Product.productFeatures.1"),
        t("Product.productFeatures.2"),
        t("Product.productFeatures.3"),
        t("Product.productFeatures.4"),
        t("Product.productFeatures.5"),
        t("Product.productFeatures.6"),
        t("Product.productFeatures.7"),
        t("Product.productFeatures.8"),
        t("Product.productFeatures.9"),
        
      ];

  return (
     <section id="product" className="py-20 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 text-white" dir={direction}>
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">{t("Product.title")}</h2>
              <h3 className="text-2xl md:text-3xl font-semibold mb-6 text-blue-100">
                {t("Product.subtitle")}
              </h3>
              <p className="text-xl mb-8 opacity-90 leading-relaxed">
                {t("Product.description")}
              </p>
              
              <div className="grid md:grid-cols-2 gap-4 mb-8">
                {productFeatures.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-sm md:text-base">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-gradient-to-r from-orange-500 to-red-600 px-8 py-4 rounded-full font-semibold hover:from-orange-600 hover:to-red-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg">
                 {t("Product.buttonText")}
                </button>
                <button className="border-2 border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-indigo-600 transform hover:-translate-y-1 transition-all duration-300">
                  {t("Product.buttonText2")}
                </button>
              </div>
            </div>
            
            {/* Enhanced Phone Mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="w-72 h-[600px] bg-gray-900 rounded-[3.5rem] p-4 shadow-2xl transform hover:scale-105 transition-transform duration-300">
                  <div className="w-full h-full bg-gradient-to-br from-green-400 via-blue-500 to-purple-600 rounded-[2.5rem] flex flex-col relative overflow-hidden">
                    {/* Phone Status Bar */}
                    <div className="absolute top-0 left-0 right-0 h-12 bg-black bg-opacity-20 flex items-center justify-between px-6 text-white text-xs">
                      <span>9:41 AM</span>
                      <div className="flex space-x-1">
                        <div className="w-4 h-2 bg-white rounded-sm"></div>
                        <div className="w-4 h-2 bg-white rounded-sm"></div>
                        <div className="w-4 h-2 bg-white rounded-sm"></div>
                      </div>
                    </div>

                    {/* App Interface */}
                    <div className="flex-1 flex flex-col items-center justify-center text-white p-6 mt-12">
                      <div className="text-8xl mb-6 animate-pulse">🚖</div>
                      <h4 className="text-3xl font-bold mb-4">{t("Product.ProductInterface.title")}</h4>
                      <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4 mb-6 w-full text-center cursor-pointer ">
                        <p className="text-lg font-semibold text-gray-800">{t("Product.ProductInterface.description")}</p>
                        <div className="flex justify-between items-center mt-2 text-sm text-gray-800">
                          <span>{t("Product.ProductInterface.carModel")}</span>
                          <span>{t("Product.ProductInterface.carNumber")}</span>
                        </div>
                      </div>
                      
                      <div className="space-y-3 w-full">
                        <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 text-center font-semibold hover:bg-opacity-30 transition-all cursor-pointer text-gray-800">
                          📍 {t("Product.ProductInterface.features.0")}
                        </div>
                        <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-4 text-center font-semibold hover:bg-opacity-30 transition-all cursor-pointer text-gray-800">
                          💳 {t("Product.ProductInterface.features.1")}
                        </div>
                        <div className="bg-orange-500 bg-opacity-90 rounded-xl p-4 text-center font-semibold hover:bg-opacity-100 transition-all cursor-pointer text-white shadow-lg">
                          📞 {t("Product.ProductInterface.features.2")}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Floating elements around phone */}
                <div className="absolute -top-4 -right-4 w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce">
                  <Star className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-green-400 rounded-full flex items-center justify-center animate-pulse">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Product