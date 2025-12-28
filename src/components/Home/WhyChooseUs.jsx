import React from "react";
import { Users, Heart, Lightbulb, Smile } from "lucide-react";
import icon1 from "../../assets/images/icon/adoption_12969191 1.svg";
import icon2 from "../../assets/images/icon/consultation_10523215.svg";
import icon3 from "../../assets/images/icon/idea_17318206.svg";
import icon4 from "../../assets/images/icon/worldwide_5723155.svg";
import { useLanguage } from "../../contexts/LanguageContext";

const WhyChooseUs = () => {
  const { t } = useLanguage();
  const features = [
    {
      title: t.choose_expert_title,
      description: t.choose_expert_desc,
      icon: <img src={icon1} alt="Expert Therapists" className="w-20 h-20" />,
    },
    {
      title: t.choose_care_title,
      description: t.choose_care_desc,
      icon: <img src={icon2} alt="Personalized Care" className="w-20 h-20" />,
    },
    {
      title: t.choose_tech_title,
      description: t.choose_tech_desc,
      icon: <img src={icon3} alt="Modern Techniques" className="w-20 h-20" />,
    },
    {
      title: t.choose_env_title,
      description: t.choose_env_desc,
      icon: (
        <img src={icon4} alt="Friendly Environment" className="w-20 h-20" />
      ),
    },
  ];

  return (
    <section className="bg-cyan-50 py-16 px-4 font-sans">
      <div className="max-w-6xl mx-auto text-center">
        {/* Header Section */}
        <h2 className="text-4xl font-bold mb-4">
          <span className="text-teal-600">{t.choose_title_prefix}</span> {t.choose_title_suffix}
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          {t.choose_desc}
        </p>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/60 p-8 rounded-lg flex flex-col items-center text-center shadow-sm border border-cyan-100"
            >
              {/* Icon Circle */}
              <div className=" text-white   rounded-full p-6 mb-6 w-40 h-40 flex items-center justify-center">
                {feature.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-teal-700 text-xl font-bold mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
