export type StepCardProps = {
  stepNumber: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
};

export const StepCard = (props: StepCardProps) => {
  return (
    <div className="items-center box-border caret-transparent gap-x-6 flex flex-col justify-center gap-y-6 w-full z-[1] md:gap-x-12 md:flex-row md:gap-y-12">
      <div className="relative items-center bg-[linear-gradient(rgba(209,193,250,0.3),rgb(241,241,241))] box-border caret-transparent gap-x-1 flex flex-col h-full justify-start max-w-none gap-y-1 w-full px-5 py-[45px] rounded-[20px] md:items-start md:gap-x-6 md:h-auto md:justify-center md:max-w-[586px] md:gap-y-6 md:rounded-[40px] after:accent-auto after:bg-neutral-400 after:caret-transparent after:text-black after:block after:text-sm after:not-italic after:normal-nums after:font-normal after:h-[17px] after:tracking-[normal] after:leading-[16.8px] after:list-outside after:list-disc after:pointer-events-auto after:absolute after:right-[-30px] after:text-start after:indent-[0px] after:normal-case after:visible after:w-[17px] after:rounded-[30px] after:border-separate after:top-2/4 after:font-sf_pro_display">
        <h3 className="text-blue-800 text-xl font-bold box-border caret-transparent leading-6 max-w-full text-center md:text-start">
          {props.stepNumber}: {props.title}
        </h3>
        <p className="text-neutral-400 text-[17px] box-border caret-transparent leading-[29px] mb-2.5">
          {props.description}
        </p>
      </div>
      <div className="box-border caret-transparent">
        <div className="box-border caret-transparent">
          <img
            src={props.imageUrl}
            alt={props.imageAlt}
            className="bg-white box-border caret-transparent inline-block max-w-full p-2.5 rounded-[20px]"
          />
        </div>
      </div>
    </div>
  );
};
