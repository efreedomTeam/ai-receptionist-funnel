import { NavbarLogo } from "@/sections/Navbar/components/NavbarLogo";
import { DesktopMenu } from "@/sections/Navbar/components/DesktopMenu";
import { DesktopAuthButtons } from "@/sections/Navbar/components/DesktopAuthButtons";
import { MobileMenuToggle } from "@/sections/Navbar/components/MobileMenuToggle";
import { MobileMenu } from "@/sections/Navbar/components/MobileMenu";

export const Navbar = () => {
  return (
    <div className="sticky bg-white box-border caret-transparent z-[10000] top-0 md:z-[1000]">
      <div
        role="banner"
        className="absolute bg-white box-border caret-transparent z-[1000] py-[18px] top-0 inset-x-[0%] font-sf_pro_display md:relative md:top-auto md:inset-x-auto before:accent-auto before:caret-transparent before:text-black before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-[16.8px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-sf_pro_display after:accent-auto after:caret-transparent after:clear-both after:text-black after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-[16.8px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-sf_pro_display"
      >
        <div className="relative items-center box-border caret-transparent gap-x-7 flex h-11 justify-between max-w-[1440px] gap-y-7 w-full z-[2] mx-auto px-[3%] md:static md:z-auto md:px-[5%]">
          <div className="items-center box-border caret-transparent gap-x-0 flex justify-start gap-y-0">
            <NavbarLogo />
          </div>
          <DesktopMenu />
          <DesktopAuthButtons />
          <MobileMenuToggle />
        </div>
        <MobileMenu />
        <div className="absolute box-border caret-transparent hidden w-full overflow-hidden top-full inset-x-0"></div>
      </div>
    </div>
  );
};
