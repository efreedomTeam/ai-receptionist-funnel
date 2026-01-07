import { AudioPlayer } from "@/components/AudioPlayer";

export type CallExampleCardProps = {
  variant: string;
  unionImageSrc: string;
  unionImageAlt: string;
  mainImageSrc?: string;
  mainImageAlt: string;
  mainImageClassName?: string;
  title: string;
  audioSrc: string;
  showAudioElement?: boolean;
  audioElementSrc?: string;
  showExtraContent?: boolean;
};

export const CallExampleCard = (props: CallExampleCardProps) => {
  return (
    <div
      className={`items-center box-border caret-transparent flex flex-col justify-center w-full ${props.variant}`}
    >
      <div className="relative items-center bg-slate-100 box-border caret-transparent flex justify-center max-w-none min-h-[280px] w-full overflow-clip rounded-[20px] md:max-w-[558px] md:min-h-[415px] md:rounded-[40px]">
        <div className="static items-start box-border caret-transparent flex justify-center min-h-[auto] min-w-[auto] w-full inset-[0%] md:absolute md:min-h-0 md:min-w-0">
          <img
            src={props.unionImageSrc}
            alt={props.unionImageAlt}
            className="relative box-border caret-transparent max-w-[180px] w-full z-[1] md:max-w-xs"
          />
          <div className="absolute bg-violet-300/60 box-border caret-transparent blur-[42px] max-w-[328px] min-h-60 w-full rounded-[100%] md:min-h-[328px]"></div>
          {props.mainImageSrc && (
            <img
              alt={props.mainImageAlt}
              src={props.mainImageSrc}
              className={
                props.mainImageClassName ||
                "absolute box-border caret-transparent w-full md:max-w-[438px]"
              }
            />
          )}
        </div>
        {!props.mainImageSrc && (
          <img
            alt={props.mainImageAlt}
            src="https://www.zyratalk.com/assets/newweb/images/Group-2085666110-1.webp"
            className="absolute box-border caret-transparent max-w-[280px] w-full z-[5] md:max-w-[438px]"
          />
        )}
      </div>
      <div
        className={`items-center box-border caret-transparent flex ${props.showExtraContent ? "static h-auto justify-center min-h-0 w-full md:relative md:h-full md:justify-start md:min-h-[355px]" : "gap-x-1 flex-col justify-start gap-y-1 md:items-start md:gap-x-6 md:justify-center md:gap-y-6"}`}
      >
        {props.showExtraContent ? (
          <div className="items-center box-border caret-transparent flex w-full static bg-white gap-x-[18px] flex-col justify-start min-w-[auto] gap-y-[18px] z-[5] md:absolute md:items-start md:gap-x-6 md:justify-center md:min-w-0 md:gap-y-6 md:w-auto">
            <h3 className="text-[28px] font-bold box-border caret-transparent leading-[33.6px] max-w-[358.162px] text-center md:text-5xl md:leading-[57.6px] md:max-w-[480.516px] md:text-start">
              {props.title}
            </h3>
            <div className="items-center box-border caret-transparent flex justify-center max-w-xs w-full md:[align-items:normal] md:block md:justify-normal md:max-w-none before:accent-auto before:caret-transparent before:text-black before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-[16.8px] before:list-outside before:list-disc before:min-h-[auto] before:min-w-[auto] before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-sf_pro_display before:md:min-h-0 before:md:min-w-0 after:accent-auto after:caret-transparent after:clear-both after:text-black after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-[16.8px] after:list-outside after:list-disc after:min-h-[auto] after:min-w-[auto] after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-sf_pro_display after:md:min-h-0 after:md:min-w-0">
              <AudioPlayer audioSrc={props.audioSrc} />
            </div>
          </div>
        ) : (
          <>
            <h3 className="text-[28px] font-bold box-border caret-transparent leading-[33.6px] max-w-[358.162px] text-center md:text-5xl md:leading-[57.6px] md:max-w-[480.516px] md:text-start">
              {props.title}
            </h3>
            <div className="items-center box-border caret-transparent flex justify-center max-w-xs w-full md:[align-items:normal] md:block md:justify-normal md:max-w-none before:accent-auto before:caret-transparent before:text-black before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-[16.8px] before:list-outside before:list-disc before:min-h-[auto] before:min-w-[auto] before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-sf_pro_display before:md:min-h-0 before:md:min-w-0 after:accent-auto after:caret-transparent after:clear-both after:text-black after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-[16.8px] after:list-outside after:list-disc after:min-h-[auto] after:min-w-[auto] after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-sf_pro_display after:md:min-h-0 after:md:min-w-0">
              <AudioPlayer audioSrc={props.audioSrc} />
            </div>
          </>
        )}
        {props.showAudioElement && (
          <div className="items-center box-border caret-transparent hidden justify-center max-w-xs min-h-0 min-w-0 w-full md:[align-items:normal] md:block md:justify-normal md:max-w-none md:min-h-[auto] md:min-w-[auto] before:accent-auto before:caret-transparent before:text-black before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-[16.8px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-sf_pro_display after:accent-auto after:caret-transparent after:clear-both after:text-black after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-[16.8px] after:list-outside after:list-disc after:pointer-events-auto after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-sf_pro_display">
            <div className="items-center bg-slate-100 shadow-[rgba(0,0,0,0.05)_0px_2px_4px_0px] box-border caret-transparent gap-x-3 flex gap-y-3 w-fit px-3 py-2 rounded-[999px]">
              <div className="items-center bg-black box-border caret-transparent flex shrink-0 h-10 justify-center min-h-0 min-w-0 w-10 rounded-[50%] md:min-h-[auto] md:min-w-[auto]">
                <img
                  src="https://c.animaapp.com/mk3tmfawffWO9z/assets/icon-2.svg"
                  alt="Icon"
                  className="box-border caret-transparent h-3 w-3"
                />
              </div>
              <div className="relative bg-stone-300 box-border caret-transparent grow h-1 min-h-0 min-w-0 overflow-hidden rounded-sm md:min-h-[auto] md:min-w-[auto]">
                <div className="bg-black box-border caret-transparent h-full w-[0%]"></div>
              </div>
              <audio
                src={props.audioElementSrc}
                className="box-border caret-transparent hidden h-0"
              ></audio>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
