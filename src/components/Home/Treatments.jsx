import React, { useRef } from 'react';
import group1 from '../../assets/images/Maskgroup.png';
import group2 from '../../assets/images/Maskgroup (1).png';
import group3 from '../../assets/images/Maskgroup (2).png';
import group4 from '../../assets/images/Maskgroup (3).png';
import { useQuery } from '@tanstack/react-query';
import { gettestmonial } from '../../api/api.js';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Treatments() {
  const carouselRef = useRef(null);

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

  // console.log(servicesData);

  const FALLBACK_SERVICES = [
    {
      title: t.treatment_sports_title,
      description: t.treatment_sports_desc,
      photo: group1,
    },
    {
      title: t.treatment_surgical_title,
      description: t.treatment_surgical_desc,
      photo: group2,
    },
    {
      title: t.treatment_ortho_title,
      description: t.treatment_ortho_desc,
      photo: group3,
    },
    {
      title: t.treatment_pain_title,
      description: t.treatment_pain_desc,
      photo: group4,
    },
  ];

  const shouldUseFallback = isError || !servicesData;

  const items = shouldUseFallback
    ? FALLBACK_SERVICES
    : Array.isArray(servicesData)
    ? servicesData.filter((s) => s.special) // only special services
    : Array.isArray(servicesData?.results)
    ? servicesData.results.filter((s) => s.special) // only special services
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
    <section className="w-full py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header Section */}
        <div className="max-w-4xl mx-auto mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
            <span className="text-[#00A991]">{t.treatments_title_prefix}</span>{' '}
            {t.treatments_title_suffix}
          </h2>
          <p className="mt-4 text-xl lg:text-[22px] text-[#525252] leading-relaxed">
            {t.treatments_desc}
          </p>
        </div>

        <div
          ref={carouselRef}
          className="carousel gap-6 rounded-box w-full overflow-x-auto scroll-smooth "
        >
          {items.map((item, index) => (
            <div
              key={item.title}
              id={`slide-${index}`}
              className="carousel-item w-full sm:w-1/2 md:w-1/3 lg:w-1/4 flex justify-center"
            >
              <div className="group text-left flex flex-col h-full bg-white rounded-2xl transition-all duration-300 hover:-translate-y-2">
                {/* Image */}
                <div className="w-full max-w-[300px] h-[380px] sm:h-[420px] overflow-hidden rounded-2xl mx-auto">
                  <img
                    src={getImageUrl(item)}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Text */}
                <div className="pt-6 pb-2 text-center sm:text-left">
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#00A991] transition-colors duration-300">
                    {shouldUseFallback ? item.title : getServiceName(item)}
                  </h3>
                  <p className="mt-3 text-sm md:text-base text-gray-600 leading-relaxed">
                    {shouldUseFallback
                      ? item.title
                      : getServiceDescription(item)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-15 justify-center mt-10">
          <button
            className="btn btn-circle btn-outline text-[#00A991]  hover:bg-[#E6F6F4] border-[#00A991]"
            onClick={() => {
              if (!carouselRef.current) return;
              carouselRef.current.scrollBy({
                left: -carouselRef.current.offsetWidth,
                behavior: 'smooth',
              });
            }}
          >
            ❮
          </button>

          <button
            className="btn btn-circle btn-outline text-[#00A991]  hover:bg-[#E6F6F4] border-[#00A991] "
            onClick={() => {
              if (!carouselRef.current) return;
              carouselRef.current.scrollBy({
                left: carouselRef.current.offsetWidth,
                behavior: 'smooth',
              });
            }}
          >
            ❯
          </button>
        </div>
      </div>
    </section>
  );
}
