import Container from '../../components/shared/Container/Container';
import FooterBrand from './FooterBrand';
import FooterLinks from './FooterLinks';
import FooterSocials from './FooterSocials';
import FooterBottom from './FooterBottom';

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-radial pt-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-4">
          <FooterBrand />
          <FooterLinks />
          <FooterSocials />
        </div>

        <FooterBottom />
      </Container>
    </footer>
  );
};

export default Footer;
