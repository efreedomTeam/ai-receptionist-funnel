import { NavbarLink } from "@/sections/Navbar/components/NavbarLink";
import { NavbarDropdown } from "@/sections/Navbar/components/NavbarDropdown";

export const DesktopMenu = () => {
  return (
    <nav
      role="navigation"
      className="fixed bg-white box-border caret-transparent gap-x-8 hidden flex-col float-none min-h-0 min-w-0 gap-y-8 px-2 inset-[0%] md:relative md:bg-transparent md:flex md:flex-row md:float-right md:min-h-[auto] md:min-w-[auto] md:px-0 md:inset-auto"
    >
      <NavbarLink
        href="https://www.zyratalk.com/request-demo"
        text="Get a Demo"
      />
      <NavbarDropdown label="Industries" />
      <NavbarDropdown label="Products" />
      <NavbarLink href="https://www.zyratalk.com/partners" text="Partners" />
      <NavbarLink href="https://www.zyratalk.com/contactus" text="Contact Us" />
    </nav>
  );
};
