import Button from "../../components/ui/Button/Button";
import scrollToSection from "../../utils/scrollToSection";

const ServicesCTA = () => {
  return (
    <div className="mt-16 sm:mt-20 lg:mt-24 rounded-[28px] sm:rounded-[40px] bg-gradient-to-r from-violet-600 to-pink-500 p-7 sm:p-10 lg:p-12 text-center text-white">
      <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug">
        Let's Turn Data Into Better Decisions
      </h3>

      <p className="mx-auto mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base text-white/90">
        Ready to transform your data into actionable insights? I'm here to help with data analysis, process optimization, reporting, and business intelligence solutions that drive smarter decisions.
      </p>

      <Button className="mt-6 sm:mt-8 w-full sm:w-auto bg-white text-slate-900 hover:bg-white/90" onClick={() => scrollToSection("contact")}>
        Get In Touch
      </Button>
    </div>
  );
};

export default ServicesCTA;
