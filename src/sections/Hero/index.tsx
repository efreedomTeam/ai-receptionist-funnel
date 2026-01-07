import { HeroContent } from "@/sections/Hero/components/HeroContent";
import { HeroDecorativeImages } from "@/sections/Hero/components/HeroDecorativeImages";

export const Hero = () => {
  return (
    <div className="relative bg-[linear-gradient(0deg,rgb(23,63,194),rgb(138,161,222)_0%,rgb(238,241,250)_78%,rgb(255,255,255))] box-border caret-transparent overflow-clip pt-20 md:bg-[linear-gradient(0deg,rgb(23,63,194),rgb(138,161,222)_32%,rgb(238,241,250)_78%,rgb(255,255,255))] md:pt-0">
      <div className="relative box-border caret-transparent h-full max-w-[1440px] w-full z-[1] mx-auto px-[4%] md:px-[5%]">
        <HeroContent />
      </div>
      <HeroDecorativeImages />
    </div>
  );
};
