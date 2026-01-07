export type TestimonialCardProps = {
  testimonials: Array<{
    imageUrl: string;
    name: string;
    text: string;
  }>;
  variant?: string;
};

export const TestimonialCard = (props: TestimonialCardProps) => {
  const containerClassName = props.variant
    ? `box-border caret-transparent gap-x-4 flex-col gap-y-4 items-center grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] justify-center md:flex-row md:grid-cols-[1fr_1fr_1fr]`
    : "";

  return (
    <div className={containerClassName}>
      {props.testimonials.map((testimonial, index) => (
        <div
          key={index}
          className="bg-slate-100 box-border caret-transparent gap-x-4 flex flex-col h-full min-h-0 gap-y-4 w-full p-4 rounded-[20px] md:h-auto md:min-h-[253px] md:px-[18px] md:py-5 md:rounded-3xl"
        >
          <div className="items-center box-border caret-transparent flex justify-between">
            <div className="items-center box-border caret-transparent gap-x-3 flex justify-start gap-y-3">
              <img
                src={testimonial.imageUrl}
                alt="img-customer"
                className="box-border caret-transparent max-w-[50px] w-full"
              />
              <div className="text-base font-semibold box-border caret-transparent leading-[19.2px] md:text-lg md:font-medium md:leading-[21.6px]">
                {testimonial.name}
              </div>
            </div>
            <img
              src="https://www.zyratalk.com/assets/newweb/images/double-quotes-l-svgrepo-com-12.svg"
              alt="quotes"
              className="box-border caret-transparent max-w-full"
            />
          </div>
          <div className="text-neutral-700 text-sm box-border caret-transparent leading-[19.6px] text-left md:text-base md:leading-[22.4px]">
            {testimonial.text}
          </div>
        </div>
      ))}
    </div>
  );
};
