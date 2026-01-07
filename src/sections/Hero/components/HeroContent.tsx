import { HeroHeading } from "@/sections/Hero/components/HeroHeading";
import { HeroForm } from "@/sections/Hero/components/HeroForm";

export const HeroContent = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-[42px] flex flex-col justify-between gap-y-[42px] pt-[5%] md:gap-x-8 md:gap-y-8 md:pt-[2%]">
      <HeroHeading />
      <HeroForm />
      <img
        alt="Site dashboard photo"
        src="https://www.zyratalk.com/assets/newweb/images/Dahboard_2.webp"
        className="aspect-[auto_1171_/_443] box-border caret-transparent h-[443px] max-w-[600px] w-full rounded-t-[10px] md:max-w-[1203px] md:rounded-t-[26.73px]"
      />
    </div>
  );
};
