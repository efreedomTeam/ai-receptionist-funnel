export const HeroHeading = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-4 flex flex-col justify-start max-w-[920px] gap-y-4 w-full">
      <div className="relative items-center box-border caret-transparent flex justify-center">
        <h1 className="relative text-[32px] font-bold box-border caret-transparent leading-[35.2px] max-w-[302.547px] text-center capitalize md:text-[88px] md:leading-[96.8px] md:max-w-[832.004px]">
          Turn{" "}
          <span className="relative text-[32px] bg-clip-text bg-[linear-gradient(90deg,rgb(3,65,184)_20%,rgb(81,154,222)_52%,rgb(145,209,255))] box-border caret-transparent inline-block leading-[35.2px] md:text-[88px] md:leading-[96.8px]">
            Missed Calls
          </span>
          Into Revenue Opportunities
        </h1>
        <img
          src="https://www.zyratalk.com/assets/newweb/images/Vector-21517.svg"
          alt="One-line photo"
          className="absolute box-border caret-transparent hidden max-w-[190px] w-full top-2/4 md:block md:max-w-full md:w-auto md:top-[45%]"
        />
      </div>
      <p className="text-black/60 text-base font-light box-border caret-transparent leading-[25.6px] max-w-[605.094px] text-center md:text-xl md:leading-8 md:max-w-[756.367px]">
        Our AI CSR works 24/7 to book jobs, reschedule appointments, and answer
        questions.
      </p>
    </div>
  );
};
