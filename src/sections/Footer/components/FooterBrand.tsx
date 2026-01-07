export const FooterBrand = () => {
  return (
    <div className="items-center box-border caret-transparent gap-x-8 flex flex-col justify-center gap-y-8 md:items-start md:gap-x-[46px] md:gap-y-[46px]">
      <a
        href="https://www.zyratalk.com/"
        title="home"
        className="text-blue-700 box-border caret-transparent block max-w-full underline"
      >
        <img
          src="https://www.zyratalk.com/assets/newweb/images/Group-2085665962.svg"
          alt="zyra logo "
          className="box-border caret-transparent inline-block max-w-full"
        />
      </a>
      <p className="text-white/60 text-lg font-light box-border caret-transparent leading-[21.6px] max-w-[380.408px] text-center md:text-xl md:font-normal md:leading-6 md:max-w-[311.445px] md:text-start">
        Our AI voice assistant works 24/7 to book jobs, reschedule appointments,
        answer questions.
      </p>
      <div className="box-border caret-transparent gap-x-4 flex gap-y-4 mt-2.5">
        <a
          href="https://www.instagram.com/zyratalk/"
          className="text-blue-700 box-border caret-transparent block max-w-full underline"
        >
          <div className="items-center bg-blue-800 box-border caret-transparent flex h-12 justify-center w-12 rounded-[100%] md:h-16 md:w-16">
            <img
              src="https://www.zyratalk.com/assets/newweb/images/instagram-logo-fill-svgrepo-com-1.svg"
              alt="Instagram"
              className="box-border caret-transparent max-w-7 w-full md:max-w-8"
            />
          </div>
        </a>
        <a
          href="https://www.linkedin.com/company/zyratalk"
          aria-label="follow us on linkedIn"
          className="text-blue-700 box-border caret-transparent block max-w-full underline"
        >
          <div className="items-center bg-blue-800 box-border caret-transparent flex h-12 justify-center w-12 rounded-[100%] md:h-16 md:w-16">
            <img
              src="https://www.zyratalk.com/assets/newweb/images/linkedin-fill-svgrepo-com-1.svg"
              alt="linkdin"
              className="box-border caret-transparent max-w-7 w-full md:max-w-8"
            />
          </div>
        </a>
        <a
          href="https://www.facebook.com/p/ZyraTalk-100057396911846/"
          aria-label="follow us on facebook"
          className="text-blue-700 box-border caret-transparent block max-w-full underline"
        >
          <div className="items-center bg-blue-800 box-border caret-transparent flex h-12 justify-center w-12 rounded-[100%] md:h-16 md:w-16">
            <img
              src="https://www.zyratalk.com/assets/newweb/images/facebook-svgrepo-com-1.svg"
              alt="facebook"
              className="box-border caret-transparent max-w-7 w-full md:max-w-8"
            />
          </div>
        </a>
        <a
          href="https://www.youtube.com/@zyratalk"
          className="text-blue-700 box-border caret-transparent block max-w-full underline"
        >
          <div className="items-center bg-blue-800 box-border caret-transparent flex h-12 justify-center w-12 rounded-[100%] md:h-16 md:w-16">
            <img
              src="https://www.zyratalk.com/assets/newweb/images/youtube-filled-svgrepo-com-1.svg"
              alt="youtube"
              className="box-border caret-transparent max-w-7 w-full md:max-w-8"
            />
          </div>
        </a>
      </div>
    </div>
  );
};
