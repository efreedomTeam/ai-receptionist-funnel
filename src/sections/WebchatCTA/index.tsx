export const WebchatCTA = () => {
  return (
    <div className="box-border caret-transparent overflow-clip">
      <div className="relative box-border caret-transparent h-full max-w-[1440px] w-full z-[1] mx-auto px-[4%] md:px-[5%]">
        <div className="items-center bg-blue-800 box-border caret-transparent flex flex-col justify-center min-h-0 overflow-clip p-6 rounded-[20px] md:flex-row md:min-h-[452px] md:pl-[72px] md:pr-0 md:py-0 md:rounded-3xl">
          <div className="box-border caret-transparent w-full md:w-auto">
            <div className="items-center box-border caret-transparent gap-x-1.5 flex flex-col justify-start gap-y-1.5 w-full md:[align-items:normal] md:justify-normal md:w-auto">
              <h3 className="text-white text-3xl font-semibold box-border caret-transparent leading-9 max-w-none text-center md:text-[56px] md:font-bold md:leading-[67.2px] md:max-w-[436.023px] md:text-start">
                The #1 AI Webchat Platform
              </h3>
              <p className="text-white/80 text-base font-light box-border caret-transparent leading-[22.4px] max-w-[373.734px] text-center md:text-white md:text-2xl md:leading-9 md:max-w-[573.949px] md:text-start">
                The majority of customers call you, but some customers prefer to
                chat. Let them connect with you anytime.
              </p>
              <a
                href="https://www.zyratalk.com/ai-webchat"
                className="text-white items-center bg-white box-border caret-transparent flex h-10 justify-center max-w-xs w-full mt-[18px] rounded-[100px] md:h-12 md:max-w-[175px] md:w-auto"
              >
                <div className="relative box-border caret-transparent overflow-clip">
                  <div className="text-indigo-950 font-medium box-border caret-transparent">
                    Learn More
                  </div>
                  <div className="absolute text-indigo-950 font-medium box-border caret-transparent -bottom-full inset-x-[0%]">
                    Learn More
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className="relative items-center box-border caret-transparent hidden h-auto justify-center max-w-none min-h-[120px] min-w-0 transform-none w-full overflow-clip md:flex md:h-full md:max-w-[486.49px] md:min-h-[452px] md:min-w-[auto] md:overflow-visible">
            <img
              alt="Illustration"
              src="https://www.zyratalk.com/assets/newweb/images/Frame-2085666461.png"
              className="absolute aspect-[auto_240_/_178] box-border caret-transparent h-[178px] max-w-xs w-full z-[5] md:max-w-60"
            />
            <img
              alt="Illustration"
              src="https://www.zyratalk.com/assets/newweb/images/Frame-2085666460.png"
              className="absolute box-border caret-transparent max-w-xs w-full z-[3] md:max-w-60"
            />
            <img
              src="https://www.zyratalk.com/assets/newweb/images/Group-2085666154.svg"
              alt="Illustration"
              className="box-border caret-transparent inline-block max-w-full min-h-0 min-w-0 transform-none md:block md:min-h-[auto] md:min-w-[auto] md:translate-x-[0.01px]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
