import { FeatureCard } from "@/sections/WhyChooseSection/components/FeatureCard";

export const WhyChooseSection = () => {
  return (
    <div className="box-border caret-transparent">
      <div className="relative box-border caret-transparent h-full max-w-[1440px] w-full z-[1] mx-auto px-[4%] md:px-[5%]">
        <div className="items-center box-border caret-transparent gap-x-6 flex flex-col justify-start gap-y-6 py-[10%] md:gap-x-16 md:gap-y-16 md:py-[5%]">
          <div className="items-center box-border caret-transparent gap-x-4 flex flex-col justify-start gap-y-4">
            <h2 className="text-[32px] font-bold box-border caret-transparent leading-[35.2px] max-w-[284.75px] text-center capitalize md:text-[88px] md:leading-[96.8px] md:max-w-[783.062px]">
              Why Choose ZyraTalk?
            </h2>
          </div>
          <div className="items-start box-border caret-transparent gap-x-3 flex flex-wrap auto-cols-[1fr] grid-flow-dense grid-cols-[1fr_1fr] grid-rows-[auto_auto_auto] justify-center justify-items-center gap-y-3 w-full md:items-center md:gap-x-8 md:grid md:flex-nowrap md:justify-normal md:gap-y-8 md:w-auto">
            <FeatureCard
              iconSrc="https://www.zyratalk.com/assets/newweb/images/Frame-2085665982-1.svg"
              title="Best Support in the Industry"
              description="We’re here for you all day everyday, ensuring that your business never misses a beat. Our dedicated team goes above and beyond to provide support tailored to your needs."
              decoratorVariant="bg-[linear-gradient(rgba(209,193,250,0.3),rgb(255,255,255))]"
            />
            <FeatureCard
              iconSrc="https://www.zyratalk.com/assets/newweb/images/Frame-2085665982-2.svg"
              title="#1 Product on the Market"
              description="Trusted by thousands, our innovative platform delivers unmatched quality and results, setting the industry standard."
              illustrationSrc="https://www.zyratalk.com/assets/newweb/images/Group-2085666105.png"
              decoratorVariant="bg-[linear-gradient(0deg,rgba(209,193,250,0),rgba(209,193,250,0.3)_47%,rgb(255,255,255))]"
            />
            <FeatureCard
              iconSrc="https://www.zyratalk.com/assets/newweb/images/Frame-2085665982-3.svg"
              title="Personalized to Your Business"
              description="No cookie-cutter solutions here. We customize our services to fit your unique goals, brand, and processes."
              decoratorVariant="bg-[linear-gradient(rgba(209,193,250,0.3),rgb(255,255,255))]"
            />
            <FeatureCard
              iconSrc="https://www.zyratalk.com/assets/newweb/images/Frame-2085665982-4.svg"
              title="Work with Industry Experts"
              description="Our team of professionals brings years of experience and proven success to help your business thrive."
              decoratorVariant="bg-[linear-gradient(rgba(209,193,250,0.3),rgb(255,255,255))]"
            />
            <FeatureCard
              iconSrc="https://www.zyratalk.com/assets/newweb/images/Frame-2085665982-5.svg"
              title="Guaranteed ROI"
              description="We’re so confident in our results that we guarantee a return on your investment. No risks, just rewards."
              decoratorVariant="bg-[linear-gradient(rgba(209,193,250,0.3),rgb(255,255,255))]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
