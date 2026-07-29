import Link from "next/link";
import {
  Facebook,
  Instagram,
  Twitter,
  Music2,
  CompanyLogoLight,
} from "../icons";

const services = [
  "Bonus program",
  "Gift cards",
  "Credit and payment",
  "Service contracts",
  "Non-cash account",
  "Payment",
];

const buyerLinks = [
  "Find an order",
  "Terms of delivery",
  "Exchange and return of goods",
  "Guarantee",
  "Frequently asked questions",
  "Terms of use of the site",
];

const Footer = () => {
  return (
    <footer className="bg-black text-white justify-center items-center flex">
      <div className="container px-6 py-[72px] 2xl:pt-[104px] 2xl:pb-[144px] lg:px-0">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[384px_1fr] md:gap-[113px]">

          {/* About */}
          <div className="flex flex-col">
            <CompanyLogoLight />

            <p className="mt-[24px] max-w-[384px] text-[14px] font-[500] leading-[1.71em] text-[#CFCFCF]">
              We are a residential interior design firm located in
              Portland. Our boutique-studio offers more than
            </p>

            {/* Social Icons */}
            <div className="mt-auto flex items-center gap-[36.33px] pt-16 2xl:pt-[184px]">
              <Link href="#" aria-label="Twitter">
                <Twitter />
              </Link>

              <Link href="#" aria-label="Facebook">
                <Facebook />
              </Link>

              <Link href="#" aria-label="TikTok">
                <Music2 />
              </Link>

              <Link href="#" aria-label="Instagram">
                <Instagram />
              </Link>
            </div>
          </div>

          {/* Services + Buyer Assistance */}
          <div className="grid grid-cols-1 justify-center text-center md:text-left md:grid-cols-[1fr_1fr] gap-[32px]">

            {/* Services */}
            <div>
              <h3 className="mb-[8px] text-[16px] leading-[16px] font-[600] tracking-[0px]">
                Services
              </h3>

              <ul className="space-y-[8px]">
                {services.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-[14px] leading-[32px] font-[400] tracking-[0px] text-[#CFCFCF] transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Buyer Assistance */}
            <div>
              <h3 className="mb-[8px] text-[16px] leading-[16px] font-[600] tracking-[0px]">
                Assistance to the buyer
              </h3>

              <ul className="space-y-[8px]">
                {buyerLinks.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-[14px] leading-[32px] font-[400] tracking-[0px] text-[#CFCFCF] transition-colors hover:text-white"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;