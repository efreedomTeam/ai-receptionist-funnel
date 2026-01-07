import { FooterBrand } from "@/sections/Footer/components/FooterBrand";
import { FooterColumn } from "@/sections/Footer/components/FooterColumn";

export const FooterContent = () => {
  return (
    <div className="box-border caret-transparent py-[7%] md:py-[5%]">
      <div className="items-center box-border caret-transparent gap-x-8 flex flex-col justify-between gap-y-8 w-full md:items-start md:gap-x-6 md:flex-row md:gap-y-6">
        <FooterBrand />
        <div className="items-center box-border caret-transparent gap-x-5 flex flex-col auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto] justify-between gap-y-5 w-full md:items-start md:gap-x-[37px] md:flex-row md:grid-cols-[1fr_1fr_1fr_1fr] md:grid-rows-[auto] md:justify-end md:gap-y-[37px] md:w-auto">
          <FooterColumn
            title="Explore Our Services"
            links={[
              {
                href: "https://www.zyratalk.com/",
                text: "Home",
                title: "home",
              },
              {
                href: "https://www.zyratalk.com/home-services",
                text: "Home Services",
              },
              { href: "https://www.zyratalk.com/legal", text: "Legal" },
              {
                href: "https://www.zyratalk.com/health-care",
                text: "Health Care",
              },
              {
                href: "https://www.zyratalk.com/ai-webchat-for-industries",
                text: "AI Webchat Solutions",
              },
              {
                href: "https://www.zyratalk.com/use-ai-as-your-frontline",
                text: "Use AI as Your Frontline",
              },
              {
                href: "https://www.zyratalk.com/analytics-that-tell-a-story",
                text: "Analytics That Tell a Story",
              },
              {
                href: "https://www.zyratalk.com/request-demo",
                text: "Request Demo",
              },
            ]}
          />
          <FooterColumn
            title="Support & Legal"
            links={[
              {
                href: "https://www.zyratalk.com/partnerterms",
                text: "Partner Terms & Agreement",
              },
              {
                href: "https://www.zyratalk.com/privacy-policy",
                text: "Privacy Policy",
              },
              { href: "https://www.zyratalk.com/terms", text: "Terms" },
            ]}
          />
          <FooterColumn
            title="Get to Know Us"
            links={[
              { href: "https://www.zyratalk.com/about-us", text: "About Us" },
              {
                href: "https://www.zyratalk.com/contactus",
                text: "Contact Us",
              },
              { href: "https://www.zyratalk.com/partners", text: "Partners" },
            ]}
          />
          <FooterColumn
            title="Contact us"
            contactInfo={[
              { label: "Address", value: "Phoenix, AZ" },
              { label: "Phone Number", value: "(888)435-9109" },
              { label: "Email Address", value: "support@zyratalk.co" },
            ]}
          />
        </div>
      </div>
    </div>
  );
};
