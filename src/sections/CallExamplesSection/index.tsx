import { CallExampleCard } from "@/sections/CallExamplesSection/components/CallExampleCard";

export const CallExamplesSection = () => {
  return (
    <div className="box-border caret-transparent">
      <div className="relative box-border caret-transparent h-full max-w-[1440px] w-full z-[1] mx-auto px-[4%] md:px-[5%]">
        <div className="relative items-stretch box-border caret-transparent gap-x-6 flex flex-col justify-start gap-y-6 pt-[8%] pb-[10%] md:gap-x-[72px] md:gap-y-[72px] md:pb-[5%]">
          <div className="items-center bg-white box-border caret-transparent gap-x-2 flex flex-col justify-start gap-y-2 z-50 top-[50px] md:gap-x-[22px] md:gap-y-[22px] md:top-[100px]">
            <h2 className="text-[32px] font-bold box-border caret-transparent leading-[38.4px] max-w-[409.328px] text-center capitalize md:text-[80px] md:leading-[96px] md:max-w-[1023.32px]">
              Ready To Be Mind Blown?
            </h2>
            <p className="text-stone-500 text-base font-light box-border caret-transparent leading-[19.2px] text-center md:text-2xl md:leading-[28.8px]">
              Listen To Some Example Calls That Are Handled By AI.
            </p>
          </div>
          <div className="box-border caret-transparent gap-x-[72px] flex flex-col gap-y-[72px] z-10 top-[340px]">
            <div className="box-border caret-transparent gap-x-8 flex flex-col justify-start gap-y-8 top-[250px] md:gap-x-[77px] md:gap-y-[77px] md:top-auto">
              <CallExampleCard
                variant="bg-transparent gap-x-4 min-h-0 gap-y-4 z-[5] rounded-[40px] md:gap-x-12 md:flex-row md:min-h-[415px] md:gap-y-12"
                unionImageSrc="https://www.zyratalk.com/assets/newweb/images/Union.svg"
                unionImageAlt="Illustrations related to this section Ready To Be Mind Blown?"
                mainImageAlt="Illustrations related to this section Ready To Be Mind Blown?"
                mainImageSrc="https://www.zyratalk.com/assets/newweb/images/Group-2085666110-1.webp"
                title=" A plumbing call that turned into a $23,720 job
                                            "
                audioSrc="https://www.dropbox.com/scl/fi/em6eyt4j4m9d6vs542rff/23K-Revenue-Call.mp3.mp3?rlkey=piumef9ejcb0eb1mkko18ngsn&raw=1"
                showAudioElement={true}
                audioElementSrc="https://www.dropbox.com/scl/fi/s6o1yvyva7d6xxgpun7w1/17k-Revenue-Call.mp3.mp3?rlkey=qqqs2a8lj2m9jmtejcxmshmj5&raw=1"
                showExtraContent={true}
              />
            </div>
            <CallExampleCard
              variant="bg-white gap-x-6 gap-y-6 z-[4] md:gap-x-12 md:flex-row-reverse md:gap-y-12"
              unionImageSrc="https://www.zyratalk.com/assets/newweb/images/Union.svg"
              unionImageAlt="Illustrations related to this section Ready To Be Mind Blown?"
              mainImageSrc="https://www.zyratalk.com/assets/newweb/images/Group-2085666151.png"
              mainImageAlt="Illustrations related to this section Ready To Be Mind Blown?"
              mainImageClassName="absolute box-border caret-transparent max-w-[360px] w-full z-[4] md:max-w-[438px]"
              title="After hours HVAC call that turned into a $17,464 job"
              audioSrc="https://www.dropbox.com/scl/fi/s6o1yvyva7d6xxgpun7w1/17k-Revenue-Call.mp3.mp3?rlkey=qqqs2a8lj2m9jmtejcxmshmj5&raw=1"
              showExtraContent={false}
            />
            <CallExampleCard
              variant="bg-white gap-x-12 auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto] gap-y-12 z-[3] md:flex-row"
              unionImageSrc="https://www.zyratalk.com/assets/newweb/images/Union.svg"
              unionImageAlt="Illustrations related to this section Ready To Be Mind Blown?"
              mainImageSrc="https://www.zyratalk.com/assets/newweb/images/tech-location.webp"
              mainImageAlt="Illustrations related to this section Ready To Be Mind Blown?"
              mainImageClassName="absolute box-border caret-transparent max-w-xs w-full z-[3] md:max-w-[438px]"
              title="Technician Location Inquiry"
              audioSrc="https://www.dropbox.com/scl/fi/4ttbtwzzes04s66o1giz0/Technician-Status-Call.mp3?rlkey=xhazw7j3biub6rnu42xy0yvq3&raw=1"
              showExtraContent={false}
            />
            <CallExampleCard
              variant="bg-white gap-x-6 gap-y-6 z-[2] md:gap-x-12 md:flex-row-reverse md:gap-y-12"
              unionImageSrc="https://www.zyratalk.com/assets/newweb/images/Union.svg"
              unionImageAlt="Illustrations related to this section Ready To Be Mind Blown?"
              mainImageSrc="https://www.zyratalk.com/assets/newweb/images/reschedule-appointment.webp"
              mainImageAlt="Illustrations related to this section Ready To Be Mind Blown?"
              mainImageClassName="absolute aspect-[auto_438_/_314] box-border caret-transparent h-[314px] max-w-xs w-full z-[2] md:max-w-[438px]"
              title="Rescheduling an Appointment"
              audioSrc="https://www.dropbox.com/scl/fi/4tcd23stet9kvhcxf4pey/Electrical-Call.mp3?rlkey=rix6of0nzhncckm1ux06ngszh&raw=1"
              showExtraContent={false}
            />
            <CallExampleCard
              variant="bg-white gap-x-6 gap-y-6 z-[1] md:gap-x-12 md:flex-row md:gap-y-12"
              unionImageSrc="https://www.zyratalk.com/assets/newweb/images/Union.svg"
              unionImageAlt="Illustrations related to this section Ready To Be Mind Blown?"
              mainImageSrc="https://www.zyratalk.com/assets/newweb/images/Group-2085666117_1.webp"
              mainImageAlt="Illustrations related to this section Ready To Be Mind Blown?"
              mainImageClassName="absolute aspect-[auto_438_/_373] box-border caret-transparent h-[373px] max-w-xs w-full z-[1] left-3.5 bottom-[28.5972px] md:max-w-[438px] md:left-auto md:bottom-auto"
              title="Price Shopping Customer Ends up Getting Transferred"
              audioSrc="https://www.dropbox.com/scl/fi/ad8ss4aqb4yqr3x3zth3z/Price-Shopper-Call.mp3.mp3?rlkey=6vuegtyufpsrl02ayfbp5ancb&st=x781ohuu&raw=1"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
