import { MobileNavbarLink } from "@/sections/Navbar/components/MobileNavbarLink";
import { MobileNavbarDropdown } from "@/sections/Navbar/components/MobileNavbarDropdown";
import { MobileAuthButtons } from "@/sections/Navbar/components/MobileAuthButtons";

export const MobileMenu = () => {
  return (
    <div className="fixed bg-white box-border caret-transparent gap-x-4 hidden auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto] h-[1000px] gap-y-4 w-full pt-24 pb-4 px-2 inset-[0%] md:static md:bg-transparent md:gap-x-[normal] md:auto-cols-auto md:grid-cols-none md:grid-rows-none md:h-auto md:gap-y-[normal] md:w-auto md:p-0 md:inset-auto">
      <MobileNavbarLink
        href="https://www.zyratalk.com/request-demo"
        text="Get a Demo"
      />
      <MobileNavbarDropdown label="Industries" />
      <MobileNavbarDropdown label="Products" />
      <MobileNavbarLink
        href="https://www.zyratalk.com/partners"
        text="Partners"
      />
      <MobileNavbarLink
        href="https://www.zyratalk.com/contactus"
        text="Contact Us"
      />
      <MobileAuthButtons />
    </div>
  );
};
