export const HeroForm = () => {
  return (
    <div className="relative items-center box-border caret-transparent flex flex-col h-12 justify-start max-w-xs w-full -top-10 bottom-[0%] md:static md:h-auto md:max-w-none md:inset-y-auto">
      <div className="items-center box-border caret-transparent flex flex-col justify-center max-w-xs w-full md:[align-items:normal] md:block md:flex-row md:justify-normal md:max-w-[550px]">
        <form
          name="email-form"
          aria-label="Email Form"
          className="items-center bg-transparent box-border caret-transparent gap-x-2 flex flex-col h-auto justify-start max-w-xs min-h-[auto] gap-y-2 w-full border-blue-800/30 px-0 py-2 rounded-[14px] border-0 border-none md:bg-white/40 md:gap-x-[normal] md:flex-row md:h-[67px] md:max-w-[549px] md:min-h-0 md:gap-y-[normal] md:border md:pl-6 md:pr-2 md:border-solid"
        >
          <input
            name="email"
            placeholder="Your work email"
            type="email"
            aria-label="your work email"
            className="text-slate-950 text-sm bg-white/40 box-border caret-transparent block h-12 leading-5 align-middle w-full border border-blue-800/30 px-2 py-0 rounded-lg border-solid md:text-base md:bg-transparent md:h-4/5 md:leading-[22.8571px] md:px-3 md:rounded-none md:border-0 md:border-none md:border-transparent"
          />
          <input
            type="submit"
            value="Request Demo"
            className="text-white text-[15px] font-light bg-blue-800 shadow-[rgba(22,45,255,0.25)_0px_3px_12px_0px,rgba(0,0,0,0.1)_0px_27px_19px_-9px] box-border caret-transparent block h-10 leading-[18px] max-w-none text-center text-nowrap w-full px-0 py-[9px] rounded-lg md:text-sm md:h-full md:leading-[16.8px] md:max-w-[137px] md:px-[15px] hover:bg-violet-300"
          />
        </form>
        <div
          role="region"
          aria-label="Email Form success"
          className="bg-white box-border caret-transparent hidden h-[67px] max-w-[549px] text-center border pt-[15px] px-5 rounded-[14px] border-solid border-black/10 md:pt-[22px]"
        >
          <div className="text-slate-950 font-medium box-border caret-transparent">
            Thank you! Your submission has been received!
          </div>
        </div>
        <div
          role="region"
          aria-label="Email Form failure"
          className="bg-red-50 box-border caret-transparent hidden max-w-[549px] border border-red-400 mt-2.5 p-2.5 rounded-lg border-solid"
        >
          <div className="text-slate-950 font-medium box-border caret-transparent">
            Oops! Something went wrong while submitting the form.
          </div>
        </div>
      </div>
    </div>
  );
};
