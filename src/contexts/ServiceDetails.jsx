import React from 'react';
import { useParams } from 'react-router-dom';
import { Code, TestTube, CheckCircle, Users } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

const icons = [<Code />, <TestTube />, <CheckCircle />, <Users />];

const ServiceDetails = () => {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const direction = i18n.language === "ar" ? "rtl" : "ltr";
  useEffect(() => {
  window.scrollTo(0, 0);
}, []);
  const service = {
    icon: icons[id],
    title: t(`Services.service${+id + 1}.title`),
    description: t(`Services.service${+id + 1}.description`),
    features: Array.from({ length: 4 }, (_, i) =>
      t(`Services.service${+id + 1}.features.${i}`)
    ),
  };

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50" dir={direction}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">{service.title}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded mb-6"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{service.description}</p>
        </div>

        <div className="max-w-4xl mx-auto bg-white p-8 rounded-3xl shadow-lg border border-gray-100">
          <div className="flex items-start space-x-6">
            <div className="text-indigo-600">{service.icon}</div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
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
      </div>
    </section>
  );
};

export default ServiceDetails;