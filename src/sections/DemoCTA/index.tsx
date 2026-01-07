import { DemoForm } from "@/sections/DemoCTA/components/DemoForm";

export const DemoCTA = () => {
  return (
    <div className="box-border caret-transparent">
      <div className="relative box-border caret-transparent h-full max-w-[1440px] w-full z-[1] mx-auto px-[4%] md:px-[5%]">
        <div className="items-center box-border caret-transparent flex justify-center py-[15%] md:py-[5%]">
          <div className="relative items-center bg-[radial-gradient(circle_closest-side,rgb(58,134,255),rgb(20,47,121)_0%,rgb(13,30,94)_60%,rgb(7,15,71)_79%,rgb(1,0,48))] box-border caret-transparent flex flex-col justify-end max-w-[1204px] min-h-[380px] w-full overflow-clip rounded-[14px] md:bg-[radial-gradient(circle_closest-side,rgb(58,134,255),rgb(20,47,121)_42%,rgb(13,30,94)_60%,rgb(7,15,71)_79%,rgb(1,0,48))] md:min-h-[1009px] md:overflow-visible md:rounded-[32px]">
            <div className="absolute items-center box-border caret-transparent gap-x-[18px] flex flex-col h-full justify-start gap-y-[18px] z-[1] top-[30px] inset-x-[0%] md:gap-x-6 md:h-auto md:gap-y-6 md:top-[6%]">
              <div className="items-center bg-[linear-gradient(90deg,rgba(255,255,255,0.3),rgba(255,255,255,0))] box-border caret-transparent block justify-center max-w-[226px] min-h-[auto] min-w-[auto] w-full pl-[1.5px] pr-px pt-[1.5px] pb-px rounded-[150px] md:hidden md:max-w-64 md:min-h-0 md:min-w-0">
                <div className="items-center backdrop-blur-[100px] bg-white/10 box-border caret-transparent flex h-8 justify-center max-w-[226px] w-full rounded-[150px] md:h-11 md:max-w-64">
                  <div className="text-white/80 text-xs font-light box-border caret-transparent leading-[18px] max-w-[206.889px] min-h-[auto] min-w-[auto] text-left md:text-sm md:leading-[21px] md:max-w-[233.584px] md:min-h-0 md:min-w-0 md:text-center">
                    Trusted by thousands of businesses.
                  </div>
                </div>
              </div>
              <h2 className="text-white text-[32px] font-semibold box-border caret-transparent leading-[35.2px] max-w-[177.969px] text-center capitalize mt-2 md:text-7xl md:leading-[79.2px] md:max-w-[800.859px] md:mt-0">
                Interested In A Demo?
              </h2>
              <p className="text-white/80 text-sm box-border caret-transparent leading-[16.8px] max-w-[233.584px] text-center md:text-xl md:leading-6 md:max-w-[433.799px]">
                Give us your email and one of our experts will walk you through
                our platform.
              </p>
              <DemoForm />
            </div>
            <div className="absolute items-center box-border caret-transparent hidden h-full justify-between w-full z-0 overflow-hidden pb-[42px] bottom-[0%] inset-x-[0%] md:items-end md:flex md:h-auto md:w-auto md:z-auto">
              <img
                src="https://www.zyratalk.com/assets/newweb/images/Group-2085665243.svg"
                alt="Illustration"
                className="absolute bottom-[-28%] box-border caret-transparent invert-[0.44] left-[-20%] max-w-[180px] min-h-0 min-w-0 opacity-40 w-full md:static md:max-w-[520px] md:min-h-[auto] md:min-w-[auto] md:opacity-100 md:left-auto md:bottom-auto"
              />
              <img
                src="https://www.zyratalk.com/assets/newweb/images/Group-2085666107.svg"
                alt="Illustration"
                className="absolute box-border caret-transparent hidden max-w-full z-[1] bottom-[0%] inset-x-[0%] md:block"
              />
              <div className="absolute items-center box-border caret-transparent flex justify-center w-full bottom-[5%] inset-x-[0%]">
                <img
                  alt="Site dashboard photo"
                  src="https://www.zyratalk.com/assets/newweb/images/Dahboard_1.webp"
                  className="aspect-[auto_995_/_484] box-border caret-transparent hidden h-[484px] min-h-0 min-w-0 w-[85%] z-0 bottom-[0%] md:block md:min-h-[auto] md:min-w-[auto]"
                />
              </div>
              <img
                src="https://www.zyratalk.com/assets/newweb/images/Group-2085665241.svg"
                alt="Illustration"
                className="absolute bottom-[-28%] box-border caret-transparent grayscale-[1] max-w-[180px] min-h-0 min-w-0 opacity-40 right-[-20%] w-full md:static md:max-w-[520px] md:min-h-[auto] md:min-w-[auto] md:opacity-100 md:right-auto md:bottom-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
