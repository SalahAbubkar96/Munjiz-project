import React from "react";
import { Code, TestTube, CheckCircle, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const ServicesCard = () => {
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const navigate = useNavigate();

  const handleCardClick = (index) => {
    navigate(`/service/${index}`);
  };

  const { t, i18n } = useTranslation();
  const direction = i18n.language === "ar" ? "rtl" : "ltr";

  const services = [
    {
      icon: <Code className="w-12 h-12" />,
      title: t("Services.service1.title"),
      description: t("Services.service1.description"),
      features: [
        t("Services.service1.features.0"),
        t("Services.service1.features.1"),
        t("Services.service1.features.2"),
        t("Services.service1.features.3"),
      ],
    },
    {
      icon: <TestTube className="w-12 h-12" />,
      title: t("Services.service2.title"),
      description: t("Services.service2.description"),
      features: [
        t("Services.service2.features.0"),
        t("Services.service2.features.1"),
        t("Services.service2.features.2"),
        t("Services.service2.features.3"),
      ],
    },
    {
      icon: <CheckCircle className="w-12 h-12" />,
      title: t("Services.service3.title"),
      description: t("Services.service3.description"),
      features: [
        t("Services.service3.features.0"),
        t("Services.service3.features.1"),
        t("Services.service3.features.2"),
        t("Services.service3.features.3"),
      ],
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: t("Services.service4.title"),
      description: t("Services.service4.description"),
      features: [
        t("Services.service4.features.0"),
        t("Services.service4.features.1"),
        t("Services.service4.features.2"),
        t("Services.service4.features.3"),
      ],
    },
  ];
  return (
    <section
      id="services"
      className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
      dir={direction}
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            {t("Services.title")}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t("Services.subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto cursor-pointer">
          {services.map((service, index) => (
            <div
              key={index}
              onClick={() => handleCardClick(index)}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transform hover:-translate-y-4 transition-all duration-500 border border-gray-100 group"
            >
              <div className="flex items-start space-x-6">
                <div className="text-indigo-600 transform group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-500" />
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesCard;
