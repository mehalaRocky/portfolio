import {
  processSteps,
} from "../../data/services";

import ProcessCard from "./ProcessCard";

const ProcessSection = () => {
  return (
    <div className="mt-24">
      <h3
        className="
        mb-12
        text-center
        text-2xl sm:text-3xl lg:text-4xl
        font-bold
        "
      >
        My Process
      </h3>

      <div
        className="
        grid
        gap-6
        md:grid-cols-2
        lg:grid-cols-4
        "
      >
        {processSteps.map(
          (item) => (
            <ProcessCard
              key={item.step}
              {...item}
            />
          )
        )}
      </div>
    </div>
  );
};

export default ProcessSection;