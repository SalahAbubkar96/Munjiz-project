import React from 'react'
import { ChevronDown, Code, TestTube, Users, Smartphone, Building2, Heart, Shield, Truck, MapPin, Mail, Phone, Globe, Menu, X, CheckCircle, Star, Home } from 'lucide-react';
import { useTranslation } from "react-i18next";
const IndustriesServe = () => {
    const { t } = useTranslation();
    const domains = [
    {
      icon: <Building2 className="w-16 h-16" />,
      title: t("IndustriesServe.domains.0.title"),
      description: t("IndustriesServe.domains.0.description"),
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Heart className="w-16 h-16" />,
      title: t("IndustriesServe.domains.1.title"),
      description: t("IndustriesServe.domains.1.description"),
      color: 'from-red-500 to-red-600'
    },
    {
      icon: <Shield className="w-16 h-16" />,
      title: t("IndustriesServe.domains.2.title"),
      description: t("IndustriesServe.domains.2.description"),
      color: 'from-green-500 to-green-600'
    },
    {
      icon: <Smartphone className="w-16 h-16" />,
      title: t("IndustriesServe.domains.3.title"),
      description: t("IndustriesServe.domains.3.description"),
      color: 'from-purple-500 to-purple-600'
    }
  ];

  return (
    <section id="domains" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">{t("IndustriesServe.title")}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t("IndustriesServe.description")}
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {domains.map((domain, index) => (
              <div
  key={index}
  className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-6 transition-all duration-500 overflow-hidden"
>
  <div className={`absolute inset-0 bg-gradient-to-br ${domain.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
  <div className="p-8 text-center relative z-10">
    <div className="text-indigo-600 mb-6 transform group-hover:scale-110 transition-transform duration-300 flex justify-center">
      {domain.icon}
    </div>
    <h3 className="text-xl font-bold text-gray-800 mb-4">{domain.title}</h3>
    <p className="text-gray-600 leading-relaxed">{domain.description}</p>
  </div>
  <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${domain.color} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}></div>
</div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default IndustriesServe