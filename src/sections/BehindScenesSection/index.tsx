import { StepCard } from "@/sections/BehindScenesSection/components/StepCard";

export const BehindScenesSection = () => {
  return (
    <div className="relative bg-zinc-100 box-border caret-transparent overflow-clip">
      <div className="relative box-border caret-transparent h-full max-w-[1440px] w-full z-[1] mx-auto px-[4%] md:px-[5%]">
        <div className="relative box-border caret-transparent gap-x-6 flex flex-col gap-y-6 pt-[10%] pb-[25%] md:gap-x-[90px] md:gap-y-[90px] md:pt-[5%] md:pb-[10%]">
          <div className="items-center box-border caret-transparent gap-x-4 flex flex-col justify-start gap-y-4 md:gap-x-6 md:gap-y-6">
            <h2 className="text-[32px] font-bold box-border caret-transparent leading-[35.2px] max-w-[284.75px] text-center capitalize md:text-[88px] md:leading-[96.8px] md:max-w-[783.062px]">
              Here&#39;s What Happens Behind the Scenes
            </h2>
            <p className="text-stone-500 text-base font-light box-border caret-transparent leading-[19.2px] text-center md:text-2xl md:leading-[28.8px]">
              This is an example of someone scheduling an appointment.
            </p>
          </div>
          <StepCard
            stepNumber="Step 1"
            title="Call answered"
            description=" The AI CSR answers your missed phone calls and speaks to your customer just like your team members would"
            imageUrl="https://www.zyratalk.com/assets/newweb/images/conversation-img.png"
            imageAlt="conversation-img"
          />
          <StepCard
            stepNumber="Step 2"
            title="Integrate your systems"
            description="Integrations? Say no more. We run the most advanced workflows in the industry to ensure your calls don't just get answered, but create jobs, customer records, follow up tasks, and anything else you can imagine"
            imageUrl="https://www.zyratalk.com/assets/newweb/images/intergrate-system.png"
            imageAlt="conversation-img"
          />
          <StepCard
            stepNumber="Step 3"
            title="Notifications"
            description={
              "Notify the right people! We use advanced Al to parse key elements out of a call to ensure the right person is notified at the right time! Plumbing emergency at 3AM? We'll call and text your on-call technician to make sure that customer doesn't go unassisted"
            }
            imageUrl="https://www.zyratalk.com/assets/newweb/images/notification.png"
            imageAlt="conversation-img"
          />
          <StepCard
            stepNumber="Step 4"
            title="Call logging"
            description="Every call comes with a detailed report to show you a transcript, recording, key data points, company notes, and who was notified"
            imageUrl="https://www.zyratalk.com/assets/newweb/images/call-log.png"
            imageAlt="conversation-img"
          />
          <div className="absolute items-end box-border caret-transparent hidden justify-center z-[-1] inset-[0%]">
            <img
              alt="lines-bg"
              src="https://www.zyratalk.com/assets/newweb/images/line-bg.webp"
              className="box-border caret-transparent inline-block max-w-[708px] w-full"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
