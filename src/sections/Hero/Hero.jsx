import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import RoleSwitcher from "./RoleSwitcher";
import FloatingShapes from "./FloatingShapes";
import ScrollIndicator from "./ScrollIndicator";
import Container from "../../components/shared/Container/Container";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center bg-radial pt-[var(--navbar-height)] pb-20 overflow-x-hidden"
    >
      <FloatingShapes />

      <Container>
        <div className="grid items-center gap-10 sm:gap-14 lg:gap-20 lg:grid-cols-2">
          {/* Content always first in DOM = first on mobile */}
          <div className="order-1">
            <HeroContent />
            <RoleSwitcher />
          </div>

          <div className="order-2 flex justify-center lg:justify-end">
            <HeroImage />
          </div>
        </div>
      </Container>

      <ScrollIndicator />
    </section>
  );
};

export default Hero;
