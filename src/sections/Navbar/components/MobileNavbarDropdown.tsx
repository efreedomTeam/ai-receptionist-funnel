export type MobileNavbarDropdownProps = {
  label: string;
  variant?: string;
};

export const MobileNavbarDropdown = (props: MobileNavbarDropdownProps) => {
  return (
    <div
      className={`relative items-start bg-zinc-50 box-border caret-transparent flex flex-col justify-start text-left z-[900] border border-zinc-100 py-5 rounded-[10px] border-solid md:[align-items:normal] md:bg-transparent md:inline-block md:flex-row md:justify-normal md:py-0 md:rounded-none md:border-0 md:border-none md:border-black ${props.variant || ""}`}
    >
      <div
        role="button"
        className="relative text-indigo-950 items-center box-border caret-transparent flex justify-start text-nowrap align-top w-full mx-0 px-5 md:[align-items:normal] md:inline-block md:justify-normal md:w-auto md:mx-auto md:pl-0 hover:text-violet-500 hover:border-violet-500"
      >
        <div className="absolute box-border caret-transparent h-3.5 leading-[14px] text-nowrap w-3.5 ml-auto mr-5 my-auto right-0 inset-y-0 font-webflow_icons md:mr-[5px] before:accent-auto before:caret-transparent before:text-indigo-950 before:text-sm before:not-italic before:normal-nums before:font-normal before:tracking-[normal] before:leading-[14px] before:list-outside before:list-disc before:pointer-events-auto before:text-left before:indent-[0px] before:normal-case before:text-nowrap before:visible before:border-separate before:font-webflow_icons"></div>
        <div className="text-black text-base box-border caret-transparent leading-[19.2px] text-nowrap font-sf_pro_display">
          {props.label}
        </div>
      </div>
    </div>
  );
};
