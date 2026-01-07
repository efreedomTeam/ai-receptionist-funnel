export type MobileNavbarLinkProps = {
  href: string;
  text: string;
};

export const MobileNavbarLink = (props: MobileNavbarLinkProps) => {
  return (
    <a
      href={props.href}
      className="relative text-black/30 text-xl items-start bg-zinc-50 box-border caret-transparent gap-x-0 flex flex-col justify-center leading-6 max-w-full gap-y-0 w-full border border-zinc-100 overflow-clip my-2 p-5 rounded-[10px] border-solid md:items-center md:bg-transparent md:w-auto md:my-0 md:p-0 md:rounded-none md:border-0 md:border-none md:border-black/30"
    >
      <div className="text-black text-base box-border caret-transparent leading-[19.2px] text-nowrap font-sf_pro_display">
        {props.text}
      </div>
      <div className="absolute text-white items-center bg-blue-100 box-border caret-transparent hidden h-0 justify-center w-full z-[-1] bottom-[0%] inset-x-[0%] md:flex"></div>
    </a>
  );
};
