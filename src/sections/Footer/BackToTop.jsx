import { ArrowUp } from "lucide-react";

const BackToTop = () => {
  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      onClick={handleClick}
      aria-label="Back To Top"
      className="
      flex
      h-12
      w-12
      items-center
      justify-center
      rounded-full
      bg-gradient-to-r
      from-violet-600
      to-pink-500
      text-white
      transition-transform
      hover:scale-110
      "
    >
      <ArrowUp size={20} />
    </button>
  );
};

export default BackToTop;