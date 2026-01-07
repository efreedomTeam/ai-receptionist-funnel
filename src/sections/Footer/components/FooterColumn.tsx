export type FooterColumnProps = {
  title: string;
  links?: Array<{
    href?: string;
    text: string;
    title?: string;
  }>;
  contactInfo?: Array<{
    label: string;
    value: string;
  }>;
};

export const FooterColumn = (props: FooterColumnProps) => {
  return (
    <div className="box-border caret-transparent w-full">
      <div className="box-border caret-transparent">
        <div className="items-center box-border caret-transparent gap-x-6 flex flex-col justify-center gap-y-6 md:items-start md:gap-x-4 md:justify-start md:gap-y-4">
          <div className="text-white text-lg font-semibold box-border caret-transparent leading-[21.6px] text-nowrap mt-[15px] md:mt-0">
            {props.title}
          </div>
          <div className="bg-white/20 box-border caret-transparent h-[1.5px] w-full"></div>
          <div className="items-center box-border caret-transparent gap-x-3 flex flex-col gap-y-3 md:[align-items:normal]">
            {props.links &&
              props.links.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  title={link.title}
                  className="text-white/50 text-sm font-light box-border caret-transparent block leading-[16.8px] md:text-base md:leading-[19.2px]"
                >
                  {link.text}
                </a>
              ))}
            {props.contactInfo &&
              props.contactInfo.map((info, index) => (
                <div
                  key={index}
                  className="items-center box-border caret-transparent gap-x-2 flex flex-col gap-y-2 md:[align-items:normal]"
                >
                  <a className="text-white/50 text-sm font-light box-border caret-transparent block leading-[16.8px] md:text-base md:leading-[19.2px]">
                    {info.label}
                  </a>
                  <div className="text-white/60 box-border caret-transparent max-w-[186.867px]">
                    {info.value}
                  </div>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
};
