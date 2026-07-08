import {
  socialLinks,
} from "../../data/footer";

const FooterSocials = () => {
  return (
    <div>
      <h4
        className="
        mb-6
        text-lg
        font-semibold
        "
      >
        Connect
      </h4>

      <div className="flex gap-4">
        {socialLinks.map(
          (
            item,
            index
          ) => {
            const Icon =
              item.icon;

            return (
              <a
                key={index}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="
                glass
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-full
                transition-all
                hover:scale-110
                "
              >
                <Icon
                  size={18}
                />
              </a>
            );
          }
        )}
      </div>

      <div className="mt-8">
        <p
          className="
          text-[var(--color-muted)] break-all
          "
        >
          mehalaramachandran.66@gmail.com
        </p>

        <p
          className="
          mt-2
          text-[var(--color-muted)]
          "
        >
          +91 78716 05051
        </p>
      </div>
    </div>
  );
};

export default FooterSocials;