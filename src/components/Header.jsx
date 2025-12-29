import rightsideimage from '../assets/images/rightheader.png';
import wpicon from '../assets/images/icon/logos_whatsapp-icon.png';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useQuery } from '@tanstack/react-query';
import { getClinicData } from '../api/api';

export default function Header() {
  const { t } = useLanguage();
  // const phone = import.meta.env.VITE_WHATSAPP_NUMBER || "";

  const { data: clinicdata } = useQuery({
    queryKey: ['clinicdata'],
    queryFn: getClinicData,
    retry: false,
  });

  console.log('Phoene number from clinic data:', clinicdata?.whatsapp_numbers);

  const phone =
    clinicdata?.whatsapp_numbers || clinicdata?.phone_numbers?.[0] || '';
  const msg = encodeURIComponent("Hello! I'd like to book an appointment.");
  const waUrl = phone
    ? `https://wa.me/${phone}?text=${msg}`
    : `https://wa.me/?text=${msg}`;
  return (
    <div className="flex flex-col-reverse gap-5 md:gap-0 md:flex-row items-center justify-between xl:gap-10 px-4 lg:px-10 xl:px-0">
      {/* Left: Text */}
      <div className="w-full md:w-1/2 h-auto md:h-[620px] flex flex-col justify-center text-center md:text-left">
        <div>
          <p className="font-medium text-2xl md:text-3xl xl:text-5xl tracking-wide uppercase text-teal-500 md:mb-5">
            {t.hero_tag}
          </p>
          <h1 className="text-5xl md:text-6xl xl:text-8xl font-bold text-teal-700 md:mb-3">
            {t.hero_title}
          </h1>
          <h2 className="mt-2 text-xl xl:text-4xl font-semibold text-gray-900">
            {t.hero_subtitle}
          </h2>
          <p className="mt-4 text-gray-600 xl:text-lg max-w-xl mx-auto md:mx-0">
            {t.hero_desc}
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-3xl bg-teal-600 text-white hover:bg-teal-700 transition"
            aria-label="Book on WhatsApp"
          >
            <img className="w-6 h-6" src={wpicon} alt="WhatsApp Icon" />
            {t.hero_wa_btn}
          </a>

          <Link to="/services">
            <button className="px-5 py-3 rounded-3xl border border-teal-600 text-teal-700 hover:bg-teal-50 transition">
              {t.hero_view_btn}
            </button>
          </Link>
        </div>
      </div>

      {/* Right: Image */}
      <div className="w-full md:w-1/2 h-[300px] sm:h-[400px] md:h-[520px] lg:h-[620px] xl:h-[720px] flex items-center justify-center">
        <img
          className="w-full h-full object-contain md:object-cover rounded-lg"
          src={rightsideimage}
          alt="Physiotherapy"
        />
      </div>
    </div>
  );
}
