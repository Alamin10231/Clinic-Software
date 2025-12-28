import React from "react";
import img1 from "../../assets/images/image 8.png";
import img3 from "../../assets/images/image 7.png";
import img2 from "../../assets/images/image 9.png";
import { useLanguage } from "../../contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  const hero = {
    title: t.about_hero_title,
    description: t.about_hero_desc,
  };

  const sections = [
    {
      highlight: t.about_trusted_highlight,
      title: t.about_trusted_title,
      description: t.about_trusted_desc,
      image: img1,
    },
    {
      highlight: t.about_focused_highlight,
      title: t.about_focused_title,
      description: t.about_focused_desc,
      image: img2,
    },
    {
      highlight: t.about_meet_highlight,
      title: t.about_meet_title,
      description: t.about_meet_desc,
      image: img3,
    },
  ];

  return (
    <section className=" py-16 px-4">
      <div className="max-w-8xl mx-auto px-20">
        {/* Hero */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-6xl font-bold text-teal-900">
            {hero.title}
          </h1>
          <p className="text-gray-600 mt-3 text-md max-w-2xl mx-auto">
            {hero.description}
          </p>
        </div>

        {/* Sections mapped from dummy data */}
        {sections.map((item, idx) => (
          <div
            key={idx}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 items-center"
          >
            {" "}
            {/* Text */}
            <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
              <h2 className="text-2xl md:text-5xl font-bold mb-2">
                <span className="text-teal-600">{item.highlight}</span>{" "}
                {item.title}
              </h2>
              <p className="text-gray-700 leading-relaxed">
                {item.description}
              </p>
            </div>
            {/* Image */}
            <div className={idx % 2 === 2 ? "lg:order-2" : ""}>
              <img
                src={item.image}
                alt={`${item.highlight} ${item.title}`}
                className="w-full h-[340px] md:h-[820px] object-cover rounded-xl shadow-md"
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
