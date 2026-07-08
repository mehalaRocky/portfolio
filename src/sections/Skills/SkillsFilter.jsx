const categories = [
  { id: "programming", label: "Programming" },
  { id: "data-tools", label: "Data Tools" },
  { id: "analytics", label: "Analytics" },
  { id: "operations", label: "Operations" },
];

const SkillsFilter = ({ activeCategory, setActiveCategory }) => {
  return (
    <div className="mb-8 sm:mb-12 flex flex-wrap justify-center gap-2 sm:gap-4">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => setActiveCategory(category.id)}
          className={`min-h-[44px] rounded-full px-4 sm:px-5 py-2 text-sm font-medium transition-all transition-colors duration-300 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500/60 ${
            activeCategory === category.id
              ? "bg-gradient-to-r from-violet-600 to-pink-500 text-white"
              : "bg-white/95 text-[#1F2937] border border-[#E5E7EB] shadow-sm hover:bg-white dark:bg-zinc-900/70 dark:text-gray-100 dark:border-white/10 hover:dark:bg-zinc-900/90"
          }`}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default SkillsFilter;



