import { FooterContent } from "@/sections/Footer/components/FooterContent";

export const Footer = () => {
  return (
    <div className="box-border caret-transparent">
      <div className="bg-slate-950 box-border caret-transparent">
        <div className="relative box-border caret-transparent h-full max-w-[1440px] w-full z-[1] mx-auto px-[4%] md:px-[5%]">
          <FooterContent />
        </div>
      </div>
    </div>
  );
};
