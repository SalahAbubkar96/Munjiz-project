import React from 'react'
import { useTranslation } from "react-i18next";
import { useEffect } from 'react';

const About = () => {
    useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
    const { t } = useTranslation();
    const stats = [
        { number: '100+', label: 'Projects Completed' },
        { number: '50+', label: 'Happy Clients' },
        { number: '10+', label: 'Years Experience' },
        { number: '99.9%', label: 'Uptime Guarantee' }
      ];
  return (
    <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">{t("about.title")}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded mb-8"></div>
            <p className="text-xl text-gray-600 leading-relaxed">
              {t("about.description")}
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-indigo-600 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{t(`about.label.${index}.text`)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
  )
}

export default About