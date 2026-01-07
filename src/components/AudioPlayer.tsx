export type AudioPlayerProps = {
  audioSrc: string;
};

export const AudioPlayer = (props: AudioPlayerProps) => {
  return (
    <div className="box-border caret-transparent min-h-[auto] min-w-[auto] mb-5 md:min-h-0 md:min-w-0">
      <div className="items-center box-border caret-transparent gap-x-[15px] flex gap-y-[15px]">
        <div className="relative items-center bg-black box-border caret-transparent flex h-[50px] justify-center w-[50px] rounded-[50%] before:accent-auto before:caret-transparent before:text-black before:block before:text-sm before:not-italic before:normal-nums before:font-normal before:h-0 before:tracking-[normal] before:leading-[16.8px] before:list-outside before:list-disc before:pointer-events-auto before:text-start before:indent-[0px] before:normal-case before:visible before:w-0 before:ml-[5px] before:border-l-white before:border-l-[15px] before:border-y-transparent before:border-y-[10px] before:border-separate before:font-sf_pro_display"></div>
        <div className="items-center box-border caret-transparent gap-x-[3px] flex h-7 gap-y-[3px] w-[172px]">
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-7 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-7 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-7 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-7 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-7 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-7 w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-[18px] w-1 rounded-sm"></div>
          <div className="bg-black box-border caret-transparent h-2.5 w-1 rounded-sm"></div>
        </div>
        <audio
          src={props.audioSrc}
          className="box-border caret-transparent hidden h-0"
        ></audio>
      </div>
    </div>
  );
};
