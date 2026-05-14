import imgFrame11 from "figma:asset/9e04b420d27ab29f0054081efa35543d23a4fafc.png";
import imgFrame9 from "figma:asset/c79738c0491ff3251d131d1a4ac9729e442bb771.png";
import imgFrame10 from "figma:asset/43f677de8332831def5e2033852592c6c7b025c7.png";
import imgFrame12 from "figma:asset/e5111a1a4f080dd365c0f3d07b24ff575da2bc27.png";
import imgFrame13 from "figma:asset/9eeb295afdebc030c3d8e00c9d2721569b52ec99.png";

function Frame11() {
  return (
    <div className="relative rounded-[20px] shrink-0 size-[300px]">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame11} />
    </div>
  );
}

function Frame9() {
  return (
    <div className="h-[308px] relative rounded-[20px] shrink-0 w-[300px]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[20px]">
        <img alt="" className="absolute h-[104.37%] left-0 max-w-none top-[-2.18%] w-[102.56%]" src={imgFrame9} />
      </div>
    </div>
  );
}

function Frame10() {
  return (
    <div className="relative rounded-[20px] shrink-0 size-[300px]">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame10} />
    </div>
  );
}

function Frame12() {
  return (
    <div className="relative rounded-[20px] shrink-0 size-[300px]">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame12} />
    </div>
  );
}

function Frame13() {
  return (
    <div className="relative rounded-[20px] shrink-0 size-[300px]">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgFrame13} />
    </div>
  );
}

function Frame15() {
  return (
    <div className="content-center flex flex-wrap gap-[48px] items-center justify-center relative shrink-0 w-full">
      <Frame11 />
      <Frame9 />
      <Frame10 />
      <Frame12 />
      <Frame13 />
    </div>
  );
}

export default function Frame14() {
  return (
    <div className="bg-[#a9cfef] relative rounded-[20px] size-full">
      <div className="flex flex-col items-center justify-center size-full">
        <div className="box-border content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip px-[47px] py-[118px] relative size-full">
          <Frame15 />
        </div>
      </div>
    </div>
  );
}
