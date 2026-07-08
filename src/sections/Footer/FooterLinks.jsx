import {
  footerLinks,
} from "../../data/footer";

import scrollToSection from "../../utils/scrollToSection";

const FooterLinks = () => {
  return (
    <>
      <div>
        <h4
          className="
          mb-6
          text-lg
          font-semibold
          "
        >
          Navigation
        </h4>

        <ul className="space-y-3">
          {footerLinks.navigation.map(
            (item) => (
              <li key={item}>
                <button
                  onClick={() =>
                    scrollToSection(
                      item.toLowerCase()
                    )
                  }
                  className="
                  text-[var(--color-muted)]
                  transition-colors
                  hover:text-violet-600
                  "
                >
                  {item}
                </button>
              </li>
            )
          )}
        </ul>
      </div>

      <div>
        <h4
          className="
          mb-6
          text-lg
          font-semibold
          "
        >
          Services
        </h4>

        <ul className="space-y-3">
          {footerLinks.services.map(
            (item) => (
              <li
                key={item}
                className="
                text-[var(--color-muted)]
                "
              >
                {item}
              </li>
            )
          )}
        </ul>
      </div>
    </>
  );
};

export default FooterLinks;