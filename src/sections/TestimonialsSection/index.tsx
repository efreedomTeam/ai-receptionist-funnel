import { TestimonialCard } from "@/sections/TestimonialsSection/components/TestimonialCard";

export const TestimonialsSection = () => {
  return (
    <div className="box-border caret-transparent">
      <div className="relative box-border caret-transparent h-full max-w-[1440px] w-full z-[1] mx-auto px-[4%] md:px-[5%]">
        <div className="box-border caret-transparent gap-x-6 flex flex-col gap-y-6 py-[10%] md:gap-x-16 md:gap-y-16 md:py-[8%]">
          <div className="items-center box-border caret-transparent gap-x-2 flex flex-col justify-start gap-y-2 md:gap-x-6 md:gap-y-6">
            <h2 className="text-[32px] font-bold box-border caret-transparent leading-[35.2px] max-w-[284.75px] text-center capitalize md:text-[88px] md:leading-[96.8px] md:max-w-[783.062px]">
              What Our Clients Say
            </h2>
            <p className="text-stone-500 text-base font-light box-border caret-transparent leading-[19.2px] text-center md:text-2xl md:leading-[28.8px]">
              Don’t take our word for it—see what businesses like yours are
              saying
            </p>
          </div>
          <div className="box-border caret-transparent gap-x-4 flex flex-col gap-y-4">
            <div className="items-center box-border caret-transparent gap-x-4 grid flex-col auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] justify-center gap-y-4 md:flex-row md:grid-cols-[1fr_1fr_1fr]">
              <TestimonialCard
                testimonials={[
                  {
                    imageUrl:
                      "https://www.zyratalk.com/assets/newweb/images/Ellipse-7539.svg",
                    name: "Lyndsé Texier",
                    text: "Our experience with ZyraTalk has been nothing short of exceptional. As a company committed to enhancing customer engagement, ZyraTalk's advanced technology has significantly elevated our ability to connect with our audience in meaningful ways.",
                  },
                ]}
              />
              <TestimonialCard
                testimonials={[
                  {
                    imageUrl:
                      "https://www.zyratalk.com/assets/newweb/images/Ellipse-7538.svg",
                    name: "Anna Miller",
                    text: "I highly recommend incorporating ZyraTalk into one's business (big or small). My personal experience with their team, especially Andrew M., has been nothing short of fantastic. Having an AI CSR for our plumbing company has been a game changer.",
                  },
                ]}
              />
              <TestimonialCard
                testimonials={[
                  {
                    imageUrl:
                      "https://www.zyratalk.com/assets/newweb/images/Ellipse-7540.svg",
                    name: "Brendan S",
                    text: "Everyone at ZyraTalk is attentive, professional, and quick to expediate services promised. With flexibility make the AI CSR operate to our scripts without sounding robotic. Their technology is advanced and nearly indecipherable as a machine vs human. ZyraTalk is certainly leading the charge in AI.",
                  },
                ]}
              />
            </div>
            <TestimonialCard
              testimonials={[
                {
                  imageUrl:
                    "https://www.zyratalk.com/assets/newweb/images/Ellipse-7541.svg",
                  name: "Miki Michael Katz",
                  text: "Hands down, ZyraTalk has transformed the way we operate! From the moment we partnered with them, it felt like gaining an invaluable extension of our own team. Their AI call center services are not just about cutting-edge technology; it's the people behind it that make all the difference.",
                },
                {
                  imageUrl:
                    "https://www.zyratalk.com/assets/newweb/images/Ellipse-7535-1.svg",
                  name: "Colton Collins",
                  text: "ZyraTalk is an incredible AI answering service for HVAC and plumbing businesses. We have never seen anything like it and are excited that our clients are on the forefront of AI answering their phones. Well worth exploring if you're looking to scale your business! 10/10.",
                },
                {
                  imageUrl:
                    "https://www.zyratalk.com/assets/newweb/images/Ellipse-190.svg",
                  name: "Aleksandar Petrovic",
                  text: "Zyra have been an amazing partner to our marketing agency, and continue to provide amazing support and service. Their AI is incredible and we are looking forward to future cooperation!",
                },
              ]}
              variant="items-center box-border caret-transparent gap-x-4 grid flex-col auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] justify-center gap-y-4 md:flex-row md:grid-cols-[1fr_1fr_1fr]"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
