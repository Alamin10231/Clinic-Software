import { useQuery } from '@tanstack/react-query';
import { gettestmonial } from '../../api/api.js';
import img1 from '../../assets/images/Maskgroup.png';
import img2 from '../../assets/images/Maskgroup (1).png';
import img3 from '../../assets/images/Maskgroup (2).png';
import img4 from '../../assets/images/Maskgroup (3).png';
import img5 from '../../assets/images/image 7.png';
import img6 from '../../assets/images/image 8.png';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Services() {
  const { t, language } = useLanguage();
  const API_BASE = import.meta.env.VITE_API_BASE_URL || '';
  const API_ORIGIN = (() => {
    try {
      return new URL(API_BASE).origin;
    } catch {
      return '';
    }
  })();

  const {
    data: servicesData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ['services'],
    queryFn: gettestmonial,
    retry: false,
  });

  console.log('servicesData', servicesData);

  const FALLBACK_SERVICES = [
    {
      title: 'Sports Injury Rehabilitation',
      description:
        'Recover from sprains, strains, and sports-related injuries with targeted, performance-focused therapy.',
      photo: img1,
    },
    {
      title: 'Post-Surgical Therapy',
      description:
        'Restore strength, mobility, and confidence after surgery through safe, personalized rehabilitation.',
      photo: img2,
    },
    {
      title: 'Orthopedic Physiotherapy',
      description:
        'Effective treatment for joint pain, fractures, and musculoskeletal conditions to improve daily movement.',
      photo: img3,
    },
    {
      title: 'Pain Management Therapy',
      description:
        'Reduce chronic or acute pain using evidence-based techniques designed to enhance comfort and function.',
      photo: img4,
    },
    {
      title: 'Manual Therapy & Massage',
      description:
        'Hands-on treatment to relieve tension, improve flexibility, and support your body’s natural healing.',
      photo: img5,
    },
    {
      title: 'Pediatric Therapy',
      description:
        'Specialized care for children to support development, mobility, and independence.',
      photo: img6,
    },
  ];

  const shouldUseFallback = isError || !servicesData;
  // If API returns array (directly) or object with results. Adjust based on previous API structure
  const items = shouldUseFallback
    ? FALLBACK_SERVICES
    : Array.isArray(servicesData)
    ? servicesData
    : Array.isArray(servicesData?.results)
    ? servicesData.results
    : FALLBACK_SERVICES;

  const getImageUrl = (item) => {
    if (shouldUseFallback) return item.photo;
    if (item.photo && item.photo.startsWith('/')) {
      return API_ORIGIN + item.photo;
    }
    return item.photo;
  };

  const showLoading = isLoading && !servicesData && !isError;

  const getServiceName = (item) => {
    if (language === 'ES') {
      return item.name_es || item.name_eng;
    }
    return item.name_eng || item.name_es;
  };

  const getServiceDescription = (item) => {
    if (language === 'ES') {
      return item.description_es || item.description;
    }
    return item.description || item.description_es;
  };

  return (
    <section className="py-16 px-4 bg-[#f8fbfd]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#003d2b]">
            {t.services_page_title}
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
            {t.services_page_desc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {showLoading &&
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="group">
                <div className="w-full h-56 md:h-80 rounded-lg bg-gray-200 animate-pulse" />
                <div className="mt-4 h-6 w-2/3 rounded bg-gray-200 animate-pulse" />
                <div className="mt-2 h-4 w-full rounded bg-gray-200 animate-pulse" />
              </div>
            ))}

          {!showLoading &&
            items.map((s, i) => (
              <div key={i} className="group">
                <img
                  src={getImageUrl(s)}
                  alt={s.title}
                  className="w-full h-56 md:h-100 object-cover rounded-lg shadow-sm ring-1 ring-gray-200/60"
                />
                <h3 className="mt-4 text-2xl font-semibold text-gray-800">
                  {shouldUseFallback ? s.title : getServiceName(s)}
                </h3>
                <p className="text-md text-gray-600 mt-2">
                  {shouldUseFallback ? s.description : getServiceDescription(s)}
                </p>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
}
