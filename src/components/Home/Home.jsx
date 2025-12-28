import Header from "../Header";
import Contact from "./Contact.jsx";
// import ContactForm from "./ContactForm.jsx";
import TestimonialSlider from "./TestimonialSlider.jsx";
import Treatments from "./Treatments.jsx";
// import Treatments from "./Treatments.jsx";
import WhyChooseUs from "./WhyChooseUs.jsx";
import Working from "./Working";

export default function Home() {
  return (
    <>
      <div>
        <Header></Header>
      </div>
      <div>
        <Working></Working>
      </div>
      <div>
        <Treatments></Treatments>
      </div>
      <div>
        <WhyChooseUs></WhyChooseUs>
      </div>
      <div>
        <TestimonialSlider></TestimonialSlider>
      </div>
      <div >
        {/* <ContactForm></ContactForm> */}
        <Contact></Contact>
      </div>
    </>
  );
}
