import TimelineItem from "./TimelineItem";

import {
  experienceData,
} from "../../data/experience";

const Timeline = () => {
  return (
    <div className="relative mt-20">
      <div
        className="
        absolute
        left-1/2
        top-0
        hidden
        h-full
        w-1
        -translate-x-1/2
        bg-gradient-to-b
        from-violet-600
        to-pink-500
        lg:block
        "
      />

      {experienceData.map(
        (
          item,
          index
        ) => (
          <TimelineItem
            key={item.id}
            item={item}
            index={index}
          />
        )
      )}
    </div>
  );
};

export default Timeline;