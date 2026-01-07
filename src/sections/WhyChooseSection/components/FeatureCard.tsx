export type FeatureCardProps = {
  iconSrc: string;
  title: string;
  description: string;
  illustrationSrc?: string;
  cardVariant?: string;
  decoratorVariant: string;
};

export const FeatureCard = (props: FeatureCardProps) => {
  return (
    <div
      className={`relative box-border caret-transparent gap-x-8 flex auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto_auto] max-w-none gap-y-8 w-full md:max-w-[586px] ${props.cardVariant || ""}`}
    >
      <div className="relative box-border caret-transparent gap-x-2 flex flex-col max-w-none min-h-0 gap-y-2 w-full z-[1] border border-slate-200 p-4 rounded-[20px] border-solid md:gap-x-6 md:max-w-[586px] md:min-h-[423px] md:gap-y-6 md:p-10 md:rounded-[40px]">
        <img
          src={props.iconSrc}
          alt="icon"
          className="box-border caret-transparent max-w-12 w-full md:max-w-[68px]"
        />
        <h3 className="text-xl font-bold box-border caret-transparent leading-6 max-w-[278.076px] mt-2 md:text-[40px] md:leading-[48px] md:max-w-[266.953px] md:mt-0">
          {props.title}
        </h3>
        <p className="text-black/40 text-base box-border caret-transparent leading-6 md:text-2xl md:leading-9">
          {props.description}
        </p>
        {props.illustrationSrc && (
          <img
            alt="Illustration"
            src={props.illustrationSrc}
            className="aspect-[auto_487_/_285] box-border caret-transparent hidden h-[285px] max-w-full min-h-0 min-w-0 w-[487px] mt-[50px] md:block md:min-h-[auto] md:min-w-[auto]"
          />
        )}
      </div>
      <div
        className={`absolute box-border caret-transparent h-full max-w-none min-h-0 w-full rounded-[20px] md:h-auto md:max-w-[586px] md:rounded-[40px] ${props.decoratorVariant}`}
      ></div>
    </div>
  );
};
