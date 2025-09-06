import React from 'react'
import { useTranslation } from "react-i18next";

const Footer = () => {
  const { t } = useTranslation();

  return (
      <footer className="bg-gray-800 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold text-indigo-400 mb-4">{t("Footer.companyInfo.title")}</h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {t("Footer.companyInfo.description")}
              </p>
              <div className="flex space-x-4">
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center hover:bg-indigo-700 transition-colors cursor-pointer">
                  <span className="text-white font-bold">Li</span>
                </div>
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors cursor-pointer">
                  <span className="text-white font-bold">Tw</span>
                </div>
                <div className="w-10 h-10 bg-blue-800 rounded-full flex items-center justify-center hover:bg-blue-900 transition-colors cursor-pointer">
                  <span className="text-white font-bold">Fb</span>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
              <ul className="space-y-2">
                {['About Us', 'Services', 'Our Product', 'Industries', 'Contact'].map((link, idx) => (
                  <li key={idx}>
                    <a href="#" className="text-gray-300 hover:text-indigo-400 transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-white mb-4">Services</h4>
              <ul className="space-y-2">
                {['Software Development', 'QA Testing', 'UAT Testing', 'IT Outsourcing', 'Mobile Apps'].map((service, idx) => (
                  <li key={idx}>
                    <a href="#" className="text-gray-300 hover:text-indigo-400 transition-colors">{service}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-gray-400 mb-2">
              &copy; 2025 Munjiz Business Solutions. All rights reserved.
            </p>
            <p className="text-indigo-400 font-semibold">
              🏢 Headquarters: Khartoum, Sudan | Transforming Ideas Into Digital Reality
            </p>
          </div>
        </div>
      </footer>
  )
}

export default Footer