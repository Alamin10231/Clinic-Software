import React, { useRef } from 'react';
import group1 from "../../assets/images/Maskgroup.png";
import group2 from "../../assets/images/Maskgroup (1).png";
import group3 from "../../assets/images/Maskgroup (2).png";
import group4 from "../../assets/images/Maskgroup (3).png";
import { useQuery } from '@tanstack/react-query';
import { gettestmonial } from "../../api/api.js";
import { useLanguage } from "../../contexts/LanguageContext";


// const items = [
//   {
//     title: "Musculoskeletal Physiotherapy",
//     description: "Expert care for back, neck, joint, and muscle pain.",
//     image: group1,
//     alt: "Patient receiving musculoskeletal physiotherapy",
//   },
//   {
//     title: "Sports Injury Rehabilitation",
//     description: "Get back to your sport stronger and safer after an injury.",
//     image: group2,
//     alt: "Athlete doing rehab with therapist",
//   },
//   {
//     title: "Post-Surgical Rehabilitation",
//     description: "Guided recovery to restore function after surgery.",
//     image: group3,
//     alt: "Senior in wheelchair assisted by therapist",
//   },
//   {
//     title: "Physiotherapy",
//     description: "Regaining independence after a stroke or neurological condition.",
//     image: group4,
//     alt: "Therapist supporting patient during physiotherapy",
//   },
// ];

export default function Treatments() {

  const carouselRef = useRef(null);

  const { t } = useLanguage();
    const API_BASE = import.meta.env.VITE_API_BASE_URL || "";
    const API_ORIGIN = (() => {
      try {
        return new URL(API_BASE).origin;
      } catch {
        return "";
      }
    })();
  
    const {
      data: servicesData,
      isLoading,
      isError,
    } = useQuery({
      queryKey: ["services"],
      queryFn: gettestmonial,
      retry: false,
    });
  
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
      if (item.photo && item.photo.startsWith("/")) {
        return API_ORIGIN + item.photo;
      }
      return item.photo;
    };
  
    const showLoading = isLoading && !servicesData && !isError;

  return (
    <section className="w-full py-12 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Header Section */}
        <div className="max-w-3xl mx-auto mb-10 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gray-900">
            <span className="text-[#00A991]">{t.treatments_title_prefix}</span> {t.treatments_title_suffix}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#525252] leading-relaxed">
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
            {item.title}
          </h3>
          <p className="mt-3 text-sm md:text-base text-gray-600 leading-relaxed">
            {item.description}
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
        behavior: "smooth",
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
        behavior: "smooth",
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

