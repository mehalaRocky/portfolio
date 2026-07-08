const TimelineSummary = () => {
  const timeline = [
    {
      year: "2023",
      title:
        "Digital Transformation Intern",
    },
    {
      year: "2024",
      title:
        "Data Analyst",
    },
    {
      year: "2025",
      title:
        "Operations Analyst (ICSAT – Uber)",
    },
  ];

  return (
    <div className="mt-12">
      <h3
        className="
        mb-8
        text-2xl
        font-semibold
        "
      >
        Career Highlights
      </h3>

      <div className="space-y-6">
        {timeline.map((item) => (
          <div
            key={item.year}
            className="
            flex
            gap-4
            "
          >
            <div
              className="
              h-3
              w-3
              rounded-full
              bg-violet-600
              mt-2
              "
            />

            <div>
              <p
                className="
                font-semibold
                "
              >
                {item.year}
              </p>

              <p
                className="
                text-[var(--color-muted)]
                "
              >
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TimelineSummary;