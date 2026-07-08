import { TypeAnimation } from "react-type-animation";

import { roles } from "../../data/roles";

const RoleSwitcher = () => {
  const sequence = [];

  roles.forEach((role) => {
    sequence.push(role);
    sequence.push(1500);
  });

  return (
    <div
      className="
      mt-4
      text-xl
      font-semibold
      md:text-3xl
      "
    >
      <span className="gradient-text">
        <TypeAnimation
          sequence={sequence}
          speed={50}
          repeat={Infinity}
        />
      </span>
    </div>
  );
};

export default RoleSwitcher;