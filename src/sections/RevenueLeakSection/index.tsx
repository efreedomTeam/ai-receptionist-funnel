export const RevenueLeakSection = () => {
  return (
    <div className="bg-[linear-gradient(90deg,rgb(3,2,51),rgb(8,5,133))] box-border caret-transparent overflow-clip">
      <div className="relative box-border caret-transparent h-full max-w-[1440px] w-full z-[1] mx-auto px-[4%] md:px-[5%]">
        <div className="items-center box-border caret-transparent flex flex-col justify-center min-h-0 w-full py-[15%] md:flex-row md:justify-between md:min-h-[452px] md:w-auto md:py-0">
          <div className="box-border caret-transparent w-full md:w-auto">
            <div className="items-center box-border caret-transparent gap-x-1.5 flex flex-col justify-start gap-y-1.5 w-full md:[align-items:normal] md:justify-normal md:w-auto">
              <h3 className="text-white text-[32px] font-semibold box-border caret-transparent leading-[38.4px] max-w-[409.328px] text-center md:text-[56px] md:font-bold md:leading-[67.2px] md:max-w-[560.602px] md:text-start">
                Businesses Are Leaking Revenue
              </h3>
              <p className="text-zinc-400 text-base font-light box-border caret-transparent leading-6 max-w-[373.734px] text-center md:text-2xl md:leading-9 md:max-w-[573.949px] md:text-start">
                Missed calls cost businesses thousands, and in some cases
                millions, in lost opportunities. Our data shows that most
                businesses miss anywhere from 15%-35% of their phone calls.
              </p>
              <a
                href="https://www.zyratalk.com/request-demo"
                className="text-white items-center bg-indigo-200 box-border caret-transparent flex h-10 justify-center max-w-none w-full mt-[18px] rounded-[100px] md:h-12 md:max-w-[175px] md:w-auto"
              >
                <div className="relative box-border caret-transparent overflow-clip">
                  <div className="text-indigo-950 font-medium box-border caret-transparent">
                    Request Demo
                  </div>
                  <div className="absolute text-indigo-950 font-medium box-border caret-transparent -bottom-full inset-x-[0%]">
                    Request Demo
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="relative items-center box-border caret-transparent hidden h-full justify-center max-w-none min-h-[360px] min-w-0 w-full md:flex md:max-w-[486.49px] md:min-h-[452px] md:min-w-[auto]">
            <img
              alt="Illustrations"
              src="https://www.zyratalk.com/assets/newweb/images/business-leaking.webp"
              className="absolute aspect-[auto_486_/_551] box-border caret-transparent h-[551px] max-w-[340px] w-full z-[5] bottom-auto inset-x-auto md:max-w-full md:bottom-[0%] md:inset-x-[0%]"
            />
            <div className="absolute items-center bg-[radial-gradient(circle_closest-corner,rgba(0,0,0,0)_51%,rgb(255,255,255))] box-border caret-transparent blur-[80px] h-4/5 justify-center w-6/12 z-0 rounded-[100%] md:[align-items:normal] md:bg-[radial-gradient(circle_closest-corner,rgb(0,0,0)_36%,rgb(255,255,255))] md:h-full md:justify-normal md:w-[120%]"></div>
          </div>
        </div>
      </div>
    </div>
  );
};
