export const DesktopAuthButtons = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-3 hidden justify-end max-w-[234px] min-h-0 min-w-0 gap-y-3 w-full md:flex md:min-h-[auto] md:min-w-[auto]">
      <a
        href="https://www.zyratalk.com/sign-in"
        className="text-blue-700 items-center bg-white shadow-[rgba(16,24,40,0.05)_0px_1px_2px_0px] box-border caret-transparent hidden h-11 justify-center max-w-[85px] min-h-0 min-w-0 w-full border border-gray-300 rounded-lg border-solid md:flex md:min-h-[auto] md:min-w-[auto]"
      >
        <div className="relative box-border caret-transparent min-h-0 min-w-0 overflow-clip md:min-h-[auto] md:min-w-[auto]">
          <div className="text-slate-700 text-base box-border caret-transparent tracking-[-0.36px] leading-[26px] font-sf_pro_display">
            Sign In
          </div>
          <div className="absolute text-black text-base box-border caret-transparent tracking-[-0.36px] leading-[26px] -bottom-full inset-x-[0%] font-sf_pro_display">
            Sign In
          </div>
        </div>
      </a>
      <a
        href="https://www.zyratalk.com/request-demo"
        className="text-blue-700 items-center bg-blue-800 shadow-[rgba(22,45,255,0.25)_0px_3px_12px_0px,rgba(0,0,0,0.1)_0px_-27px_19px_-9px] box-border caret-transparent hidden h-11 justify-center max-w-[137px] min-h-0 min-w-0 w-full overflow-clip px-4 rounded-lg font-sf_pro_display md:flex md:min-h-[auto] md:min-w-[auto]"
      >
        <div className="relative box-border caret-transparent min-h-0 min-w-0 overflow-clip md:min-h-[auto] md:min-w-[auto]">
          <div className="text-white text-base box-border caret-transparent tracking-[-0.36px] leading-[26px]">
            Get Started
          </div>
          <div className="absolute text-white text-base box-border caret-transparent tracking-[-0.36px] leading-[26px] -bottom-full inset-x-[0%]">
            Get Started
          </div>
        </div>
      </a>
    </div>
  );
};
