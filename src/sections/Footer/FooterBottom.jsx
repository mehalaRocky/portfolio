import BackToTop from "./BackToTop";

const FooterBottom = () => {
  return (
    <div
      className="
      mt-12
      flex
      flex-col
      items-center
      justify-between
      gap-6
      border-t
      border-white/10
      pt-8
      md:flex-row
      "
    >
      <p
        className="
        text-sm
        text-[var(--color-muted)]
        "
      >
        © {new Date().getFullYear()}
        {" "}
        Mehala.
        All Rights Reserved.
      </p>

      <BackToTop />
    </div>
  );
};

export default FooterBottom;