import React from 'react';

import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { postContact } from '../../api/api.js';
import {
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  Send,
  Navigation,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext';
import { useQuery } from '@tanstack/react-query';
import { getClinicData, getWorkingHours } from '../../api/api.js';
import wpicon from '../../assets/images/icon/logos_whatsapp-icon.png';

export default function Contacts() {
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
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const { data: workingHours } = useQuery({
    queryKey: ['workingHours'],
    queryFn: getWorkingHours,
    retry: false,
  });

  console.log('workingHours:', workingHours);

  const DAY_ORDER = [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ];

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
      if (item.closed) {
        return `${item.day} (Closed)`;
      }

      const open = formatTime(item.opening_time);
      const close = formatTime(item.closing_time);

      return `${item.day} (${open}–${close})`;
    });
  }, [workingHours]);

  const infos = [
    {
      icon: <Mail className="w-5 h-5 text-teal-800" />,
      title: 'Email Address',
      lines: ['debbie.baker@example.com', 'debra.holt@example.com'],
    },
    {
      icon: <Phone className="w-5 h-5 text-teal-800" />,
      title: 'Phone Number',
      lines: ['(310) 555-0118', '(224) 555-0116'],
    },
    {
      icon: <MapPin className="w-5 h-5 text-teal-800" />,
      title: 'Hospital Location',
      lines: ['21 Ranchview Dr. Richardson', 'California 62639'],
    },
    {
      icon: <CalendarDays className="w-5 h-5 text-teal-800" />,
      title: 'Working Day',
      lines: ['Mon–Fri (09:00–20:00)', 'Sun (10:00–16:00), Sat (Closed)'],
    },
  ];

  const info = [
    {
      icon: <Mail className="w-5 h-5 text-teal-800" />,
      title: t.contact_info_email || 'Email Address',
      lines: clinicdata?.emails?.length ? clinicdata.emails : ['—'],
    },
    {
      icon: <Phone className="w-5 h-5 text-teal-800" />,
      title: t.contact_info_phone || 'Phone Number',
      lines: clinicdata?.phone_numbers?.length
        ? clinicdata.phone_numbers
        : ['—'],
    },
    {
      icon: <MapPin className="w-5 h-5 text-teal-800" />,
      title: t.contact_info_location || 'Hospital Location',
      lines: clinicdata?.location ? [clinicdata.location] : ['—'],
    },
    {
      icon: <CalendarDays className="w-5 h-5 text-teal-800" />,
      title: t.contact_info_working || 'Working Day',
      lines: workingDayLines,
    },
  ];

  const updateField = (field, value) =>
    setFormData((prev) => ({ ...prev, [field]: value }));
  const { mutate, isPending, isSuccess, isError, error, reset } = useMutation({
    mutationFn: postContact,
    onSuccess: () => {
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(formData);
  };

  return (
    <section className=" py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-teal-800">
            {t.contact_title_prefix} {t.contact_title_suffix}
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            {t.contact_desc}
          </p>
        </div>

        {/* Info grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 bg-white/70 rounded-xl p-8 border border-teal-100">
          {info.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="bg-[#B0E4DD] p-4 text-teal-800 w-16 h-16 flex items-center justify-center rounded-full shadow-sm mb-6">
                {/* Clone element to increase icon size if needed, or rely on wrapper */}
                <div className="scale-125">{item.icon}</div>
              </div>
              <h3 className="text-xl font-bold text-[#003d2b] mb-3">
                {item.title}
              </h3>
              <div className="space-y-1">
                {item.lines.map((line, idx) => (
                  <p key={idx} className="text-gray-600 text-sm">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Framed contact area */}
        <div className="mt-8 rounded-xl  bg-[#E6F6F4]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
            {/* Left: Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="font-semibold text-xl text-gray-800 text-center">
                {t.contact_title_prefix} {t.contact_title_suffix}
              </h3>
              <p className="text-gray-600 text-md text-center max-w-xs mx-auto">
                {t.contact_desc}
              </p>

              {isSuccess && (
                <div className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-md p-2 text-center">
                  Message sent successfully. We'll get back to you soon.
                </div>
              )}
              {isError && (
                <div className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md p-2 text-center">
                  {error?.response?.data?.message ||
                    error?.message ||
                    'Failed to send message.'}
                </div>
              )}

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  {t.contact_form_name}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="w-full border-b rounded-md h-10 px-3 bg-[#D9F2EF] focus:outline-none focus:ring-2 focus:ring-teal-300"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  {t.contact_form_email}
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className="w-full border-b rounded-md h-10 px-3 bg-[#D9F2EF] focus:outline-none focus:ring-2 focus:ring-teal-300"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  Phone*
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="w-full border-b rounded-md h-10 px-3 bg-[#D9F2EF] focus:outline-none focus:ring-2 focus:ring-teal-300"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  {t.contact_form_subject}
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  className="w-full border-b rounded-md h-10 px-3 bg-[#D9F2EF] focus:outline-none focus:ring-2 focus:ring-teal-300"
                >
                  <option value="">Select…</option>
                  <option value="General">General </option>
                  <option value="Appointment">Appointment</option>
                  <option value="Billing">Billing</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">
                  {t.contact_form_message}
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  className="w-full border-b rounded-md min-h-[130px] p-3 bg-[#D9F2EF] focus:outline-none focus:ring-2 focus:ring-teal-300"
                  required
                />
              </div>

              <div className="flex items-center gap-3">
                <button
                  disabled={isPending}
                  className="px-5 py-2 rounded-full bg-teal-600 text-white hover:bg-teal-700 disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {isPending ? 'Sending...' : t.contact_form_btn}{' '}
                  <Send className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      subject: '',
                      message: '',
                    })
                  }
                  className="px-5 py-2 rounded-full border hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>

            {/* Right: Map + Directions */}
            <div className="flex flex-col h-full">
              <div className="flex-grow min-h-[400px] bg-gray-200 rounded-xl overflow-hidden shadow-sm">
                <iframe
                  title="Hospital Location"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  scrolling="no"
                  marginHeight="0"
                  marginWidth="0"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d539.3130275481457!2d-88.29301198613906!3d40.124121828926654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880cd07ae5a210e3%3A0xb2fdfcb068161cd0!2zU2FudGEgQW5hIFJkLCBDaGFtcGFpZ24sIElMIDYxODIyLCDgpq7gpr7gprDgp43gppXgpr_gpqgg4Kav4KeB4KaV4KeN4Kak4Kaw4Ka-4Ka34KeN4Kaf4KeN4Kaw!5e0!3m2!1sbn!2sbd!4v1766793761116!5m2!1sbn!2sbd"
                  className="w-full h-full"
                ></iframe>
              </div>
              <div className="mt-4 flex justify-end">
                <a
                  href="https://www.google.com/maps?q=Santa+Ana+Rd,+Champaign,+IL+61822"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2.5 rounded-full bg-[#00A991] text-white hover:bg-[#008f7a] flex items-center gap-2 shadow-md transition-all hover:scale-105"
                >
                  <Navigation className="w-4 h-4" /> Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <div className="flex flex-col items-center gap-2 mt-8 text-center bg-[#B0E4DD] rounded-xl p-6 border border-teal-100">
          <h4 className="text-2xl font-semibold text-teal-800">
            {t.contact_whatsapp_title || 'Prefer to book directly?'}
          </h4>
          <p className="text-gray-600 text-md max-w-xl mx-auto mt-1">
            {t.contact_whatsapp_desc ||
              'Visit our desk for quick appointments and in‑person support. You can also follow the phone and book directly via WhatsApp.'}
          </p>
          <div className="mt-3 w-60 ">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-3xl bg-teal-600 text-white hover:bg-teal-700 transition"
              aria-label="Book on WhatsApp"
            >
              <img className="w-6 h-6" src={wpicon} alt="WhatsApp Icon" />
              {t.contact_whatsapp_btn}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
