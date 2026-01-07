export type FAQItemProps = {
  question: string;
  answer: string;
  variant?: string;
};

export const FAQItem = (props: FAQItemProps) => {
  return (
    <div
      role="listitem"
      className={`box-border caret-transparent w-full ${props.variant || ""}`}
    >
      <div className="items-start bg-slate-100 box-border caret-transparent gap-x-0 flex flex-col h-full justify-center min-h-[72px] gap-y-0 text-left w-full z-[900] overflow-clip mb-4 mx-auto rounded-lg md:justify-start md:min-h-0 md:rounded-2xl">
        <div
          role="button"
          className="relative text-neutral-800 items-center box-border caret-transparent flex justify-between text-nowrap align-top w-full mx-auto p-3 md:items-start md:p-7"
        >
          <h3 className="text-slate-950 text-base box-border caret-transparent leading-[19.2px] max-w-[213.562px] text-wrap md:text-lg md:leading-[21.6px] md:max-w-none md:text-nowrap">
            {props.question}
          </h3>
          <div className="items-center bg-blue-800 box-border caret-transparent flex h-6 justify-center min-w-6 text-nowrap w-6 rounded-[100px] right-7 top-7 md:min-w-[auto]">
            <img
              src="https://cdn.prod.website-files.com/679f605839676c91f89b2bc4/67b9ba6cd12f6ec1f8594864_Group 2085664089.svg"
              alt="Plus"
              className="box-border caret-transparent max-w-full text-nowrap"
            />
          </div>
        </div>
        <nav
          role="navigation"
          className="absolute bg-zinc-300/10 box-border caret-transparent hidden min-w-full p-[13px] md:p-7"
        >
          <div className="box-border caret-transparent">
            <p className="text-zinc-600 text-base font-light box-border caret-transparent leading-[22.4px] overflow-hidden">
              {props.answer}
            </p>
          </div>
        </nav>
      </div>
    </div>
  );
};
