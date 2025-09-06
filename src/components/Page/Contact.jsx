import React from 'react'
import { useState, useEffect } from 'react';
import {  MapPin, Mail, Phone, Globe,  CheckCircle } from 'lucide-react';
import { useTranslation } from "react-i18next";


const Contact = () => {
  const { t, i18n } = useTranslation();
  const direction = i18n.language === "ar" ? "rtl" : "ltr";

    const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });
  useEffect(() => {
  window.scrollTo(0, 0);
}, []);

 

  const handleFormChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! We will contact you within 24 hours.');
    setFormData({ name: '', email: '', company: '', service: '', message: '' });
  };
  return (
      <section id="contact" className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">{t("Contact.title")}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-purple-600 mx-auto rounded mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              {t("Contact.description")}
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div>
              <h3 className="text-2xl font-bold text-indigo-400 mb-8">{t("Contact.ContactInformation")}</h3>

              <div className="space-y-6 mb-10">
                <div className="flex items-center space-x-4 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Headquarters</div>
                    <div className="text-gray-300">Khartoum, Sudan</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Email</div>
                    <div className="text-gray-300">info@munjizbusiness.com</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Phone</div>
                    <div className="text-gray-300">+249 123 456 789</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 group">
                  <div className="w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold text-white">Website</div>
                    <div className="text-gray-300">www.munjizbusiness.com</div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-800 p-6 rounded-2xl" dir={direction}>
                <h4 className="text-xl font-bold text-indigo-400 mb-4">{t("Contact.TQu")}</h4>
                <div className="space-y-3">
                  {[
                  t("Contact.quMap.0"),
                  t("Contact.quMap.1"),
                  t("Contact.quMap.2"),
                  t("Contact.quMap.3"),
                  t("Contact.quMap.4"),
                  t("Contact.quMap.5")
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>                    
            </div>

            {/* Contact Form */}
            <div className="bg-gray-800 p-8 rounded-3xl" dir={direction}>
              <h3 className="text-2xl font-bold text-indigo-400 mb-8">{t("Contact.ContactForm.FormTitle")}</h3>
              <div className="space-y-6">
                <div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder={t("Contact.ContactForm.Name")}
                    className="w-full p-4 bg-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleFormChange}
                    placeholder={t("Contact.ContactForm.Email")}
                    className="w-full p-4 bg-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleFormChange}
                    placeholder={t("Contact.ContactForm.Company")}
                    className="w-full p-4 bg-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                  />
                </div>
                <div>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    className="w-full p-4 bg-gray-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all"
                  >
                    <option value="">{t("Contact.selectOptions.placeholder")}</option>
                    <option value="software-development">{t("Contact.selectOptions.option1")}</option>
                    <option value="qa-testing">{t("Contact.selectOptions.option2")}</option>
                    <option value="uat-testing">{t("Contact.selectOptions.option3")}</option>
                    <option value="outsourcing">{t("Contact.selectOptions.option4")}</option>
                    <option value="consulting">{t("Contact.selectOptions.option5")}</option>
                  </select>
                </div>
                <div>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleFormChange}
                    rows="5"
                    placeholder={t("Contact.ContactForm.textareaPlaceholder")}  
                    className="w-full p-4 bg-gray-700 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-600 transition-all resize-none"
                  ></textarea>
                </div>
                <button
                  onClick={handleFormSubmit}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-indigo-500/25"
                >
                  {t("Contact.ContactForm.Submit")}
                </button>
                <p className="text-sm text-gray-400 text-center">
                  {t("Contact.SubmitNote")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Contact