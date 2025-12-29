import logo from '../assets/images/logo.png';
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { gettestmonial, getWorkingHours } from '../api/api';
import React from 'react';
const DAY_ORDER = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

const Footer = () => {
  const { t, language } = useLanguage(); // `t` for translations, `language` for EN/ES

  // Fetch services data
  const { data: servicesData, isError } = useQuery({
    queryKey: ['services'],
    queryFn: gettestmonial,
    retry: false,
  });

  // Fallback services if API fails
  const FALLBACK_SERVICES = [
    {
      title: t.treatment_sports_title,
      description: t.treatment_sports_desc,
    },
    {
      title: t.treatment_surgical_title,
      description: t.treatment_surgical_desc,
    },
    {
      title: t.treatment_ortho_title,
      description: t.treatment_ortho_desc,
    },
    {
      title: t.treatment_pain_title,
      description: t.treatment_pain_desc,
    },
  ];

  // Decide which data to show
  const shouldUseFallback = isError || !servicesData;

  const items = shouldUseFallback
    ? FALLBACK_SERVICES
    : Array.isArray(servicesData)
    ? servicesData.filter((s) => s.special)
    : Array.isArray(servicesData?.results)
    ? servicesData.results.filter((s) => s.special)
    : FALLBACK_SERVICES;

  // Get service name based on language
  const getServiceName = (item) => {
    if (language === 'ES') return item.name_es || item.name_eng || item.title;
    return item.name_eng || item.name_es || item.title;
  };
  const navigate = useNavigate();

  const { data: workingHours } = useQuery({
    queryKey: ['workingHours'],
    queryFn: getWorkingHours,
    retry: false,
  });

  const formatTime = (time) => {
    if (!time || time === '00:00:00') return '00:00';
    return time.slice(0, 5); // HH:mm
  };

  const workingDayLines = React.useMemo(() => {
    if (!Array.isArray(workingHours)) return ['—'];

    // sort days properly
    const sorted = [...workingHours].sort(
      (a, b) => DAY_ORDER.indexOf(a.day) - DAY_ORDER.indexOf(b.day)
    );

    return sorted.map((item) => {
      let dayName = item.day;

      // translate day names if language is ES
      if (language === 'ES') {
        const dayTranslations = {
          Monday: 'Lunes',
          Tuesday: 'Martes',
          Wednesday: 'Miércoles',
          Thursday: 'Jueves',
          Friday: 'Viernes',
          Saturday: 'Sábado',
          Sunday: 'Domingo',
        };
        dayName = dayTranslations[item.day] || item.day;
      }

      if (item.closed) {
        return `${dayName} (${t.footer_closed})`;
      }

      const open = formatTime(item.opening_time);
      const close = formatTime(item.closing_time);

      return `${dayName} (${open}–${close})`;
    });
  }, [workingHours, language, t.footer_closed]);

  return (
    <footer className="bg-teal-50 border-t border-teal-100 pt-16 pb-8 px-6 md:px-20 mt-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Logo & Info */}
          <div>
            <div>
              <img src={logo} alt="Clinic Logo " className="w-40 h-20" />
            </div>
            <p className="text-sm mb-4 leading-relaxed">{t.footer_desc}</p>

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
            <h3 className="font-semibold mb-4 text-gray-800">
              {t.footer_quick_links}
            </h3>

            <ul className="space-y-2 text-sm">
              <li
                className="hover:underline cursor-pointer"
                onClick={() => {
                  navigate('/');
                  window.scrollTo(0, 0);
                }}
              >
                {t.nav_home}
              </li>

              <li
                className="hover:underline cursor-pointer"
                onClick={() => {
                  navigate('/about');
                  window.scrollTo(0, 0);
                }}
              >
                {t.nav_about}
              </li>

              <li
                className="hover:underline cursor-pointer"
                onClick={() => {
                  navigate('/services');
                  window.scrollTo(0, 0);
                }}
              >
                {t.nav_services}
              </li>

              <li
                className="hover:underline cursor-pointer"
                onClick={() => {
                  navigate('/testmonial');
                  window.scrollTo(0, 0);
                }}
              >
                {t.nav_testimonial}
              </li>

              <li
                className="hover:underline cursor-pointer"
                onClick={() => {
                  navigate('/contact');
                  window.scrollTo(0, 0);
                }}
              >
                {t.nav_contact}
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-800">
              {t.footer_services}
            </h3>
            <ul className="space-y-2 text-sm">
              {items.map((item, index) => (
                <li key={index} className="hover:underline cursor-pointer">
                  {getServiceName(item)}
                </li>
              ))}
            </ul>
          </div>

          {/* Time */}
          <div>
            <h3 className="font-semibold mb-4 text-gray-800">
              {t.footer_time}
            </h3>
            <ul className="space-y-2 text-sm">
              {workingDayLines.map((line, index) => (
                <li key={index}>{line}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t mt-6 pt-4 text-sm flex flex-col md:flex-col justify-between items-center">
          <p>© 2026 ANA ESPAÑA</p>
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
