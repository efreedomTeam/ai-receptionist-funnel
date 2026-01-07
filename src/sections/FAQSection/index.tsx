import { FAQItem } from "@/sections/FAQSection/components/FAQItem";

export const FAQSection = () => {
  return (
    <div className="box-border caret-transparent">
      <div className="relative box-border caret-transparent h-full max-w-[1440px] w-full z-[1] mx-auto px-[4%] md:px-[5%]">
        <div className="box-border caret-transparent gap-x-6 flex flex-col gap-y-6 py-[10%] md:gap-x-[72px] md:gap-y-[72px] md:py-[5%]">
          <div className="items-center box-border caret-transparent gap-x-4 flex flex-col justify-start gap-y-4">
            <div className="items-center bg-[linear-gradient(210deg,rgba(24,21,187,0.4),rgba(209,193,250,0)_21%,rgba(198,182,246,0.06)_82%,rgba(24,21,187,0.4))] box-border caret-transparent hidden justify-center max-w-[132px] w-full p-px rounded-[150px] md:max-w-[196px]">
              <div className="items-center bg-violet-100 box-border caret-transparent flex h-8 justify-center max-w-[132px] w-full rounded-[150px] md:h-14 md:max-w-[196px]">
                <div className="text-sm font-medium box-border caret-transparent leading-[21px] max-w-[171.295px] text-left md:text-2xl md:leading-9 md:max-w-[400.43px] md:text-center">
                  FAQ Questions
                </div>
              </div>
            </div>
            <h2 className="text-[32px] font-bold box-border caret-transparent leading-[35.2px] max-w-[213.562px] text-center capitalize md:text-[88px] md:leading-[96.8px] md:max-w-[587.297px]">
              Frequently asked  question
            </h2>
          </div>
          <div className="box-border caret-transparent gap-x-0 flex flex-col gap-y-0 md:gap-x-4 md:flex-row md:gap-y-4">
            <div className="box-border caret-transparent w-full">
              <div
                role="list"
                className="items-stretch box-border caret-transparent gap-x-4 flex-wrap auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto_auto_auto_auto_auto] justify-center justify-items-stretch gap-y-4 w-full md:items-center md:grid-cols-[1fr_1fr] md:grid-rows-[auto]"
              >
                <FAQItem
                  question=" What is ZyraTalk?"
                  answer="ZyraTalk is an AI voice assistant platform that helps service-based businesses answer phone calls, book appointments, and capture leads, 24/7. We ensure your customers always get a fast response, even when your team is busy or after hours."
                  variant="col-end-[span_1] col-start-[span_1] row-end-[span_1] row-start-[span_1]"
                />
                <FAQItem
                  question="How does the AI voice assistant work?"
                  answer="Our AI handles a phone call just as a human would. It understands the customer's intent and responds naturally in real time. It can book jobs, answer common questions, and route calls to your team when needed, just like a live receptionist."
                  variant="col-end-[span_1] col-start-[span_1] row-end-[span_1] row-start-[span_1]"
                />
                <FAQItem
                  question="How does the AI voice assistant work?"
                  answer="Our AI handles a phone call just as a human would. It understands the customer's intent and responds naturally in real time. It can book jobs, answer common questions, and route calls to your team when needed, just like a live receptionist."
                  variant="col-end-[span_1] col-start-[span_1] row-end-[span_1] row-start-[span_1]"
                />
                <FAQItem
                  question="What types of businesses use ZyraTalk?"
                  answer="ZyraTalk is built for home service providers like plumbers, HVAC technicians, electricians, and cleaning companies. We also support multi-location franchises and businesses looking to scale customer service with automation. We work in other verticals like legal, healthcare, and other service businesses."
                  variant="col-end-[span_1] col-start-[span_1] row-end-[span_1] row-start-[span_1]"
                />
                <FAQItem
                  question="Can the AI integrate with my existing systems?"
                  answer="Yes. ZyraTalk integrates with your CRM to sync directly with your booking calendar, dispatch board, or other operations to keep everything running smoothly."
                  variant="col-end-[span_1] col-start-[span_1] row-end-[span_1] row-start-[span_1]"
                />
              </div>
            </div>
            <div className="box-border caret-transparent w-full">
              <div
                role="list"
                className="items-stretch box-border caret-transparent gap-x-4 flex-wrap auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto_auto_auto_auto_auto] justify-center justify-items-stretch gap-y-4 w-full md:items-center md:grid-cols-[1fr_1fr] md:grid-rows-[auto]"
              >
                <FAQItem
                  question="Is the AI available after hours?"
                  answer="Yes. Our voice assistant is available 24/7, so you never miss a lead even when your office is closed or your phone lines are full."
                />
                <FAQItem
                  question="Can I customize the AI to fit my business?"
                  answer="Absolutely. We tailor the AI to your services, hours, service areas, pricing, and brand voice. You stay in control of the conversation while we handle the heavy lifting."
                />
                <FAQItem
                  question="How long does setup take?"
                  answer={
                    "Most businesses are up and running within a few days. 1-2 weeks is a safe estimate depending on how much customization and integrations are needed though. Our team handles the onboarding and works with you to make sure the AI is trained to sound just like your brand."
                  }
                />
                <FAQItem
                  question="What kind of support do you offer?"
                  answer="We offer dedicated onboarding, live support, and ongoing optimization to make sure your voice assistant keeps getting smarter and more effective over time."
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
