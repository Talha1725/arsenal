import Image from "next/image";
import ArsenalBg from "@/public/arsenal-background.jpg";
import PlayImage from "@/public/play-image.png";
import PlayIcon from "@/public/play-icon.png";
import Stars from "@/public/stars.png";
import Trustpilot from "@/public/trustpilot.png";
import Check from "@/public/check.png";
import Carousal from "./components/carousal";

export default function Home() {
  return (
    <div className="w-full h-screen overflow-hidden flex items-center justify-center">
      <div className="relative xl:w-[90%] w-[95%] rounded-[32px] md:rounded-[40px] overflow-hidden h-fit lg:h-[450px] pt-[48px] p-5 gap-10 lg:p-[48px]">
        <div className="blue-gradient w-full h-full absolute top-0 left-0 z-30"></div>
        <Image
          src={ArsenalBg}
          alt="Arsenal Background"
          className="w-full h-full object-cover absolute top-0 left-0"
        />

        <div className="flex justify-between relative z-50">
          <div>
            <h1 className="font-jakarta xl:text-[64px] lg:text-[48px] text-[26px] md:text-[36px] font-semibold text-white">
              Arsenal Tickets
            </h1>
            <p className="font-jakarta md:text-base text-sm xl:text-lg text-white xl:w-[520px] w-[300px] md:w-[350px] mt-3 md:mt-0">
              Buy Arsenal tickets for Premier League, Champions League, and Cup
              matches at Emirates Stadium. Secure your seats to watch the
              Gunners live in action.
            </p>

            <div className="mt-8 flex items-center lg:gap-8 gap-4">
              <div className="relative w-[92px] h-[92px]">
                <Image
                  src={PlayImage}
                  alt="Play Icon"
                  className="w-full h-full object-cover"
                />
                <Image
                  src={PlayIcon}
                  alt="Play Icon"
                  className="absolute top-1/2 -translate-y-1/2 right-[-12px] w-8 h-8"
                />
              </div>

              <p className="font-jakarta text-white lg:text-base text-sm w-[213px]">
                Watch some highlights from our customers
              </p>
            </div>

            <div className="mt-10 md:mt-8 flex items-center gap-2">
              <p className="font-jakarta text-white lg:text-base text-xs sm:text-sm xl:text-lg">Excellent</p>
              <Image
                src={Stars}
                alt="Stars"
                className="w-auto xl:h-[20px] sm:h-[16px] h-[12px] object-cover"
              />
              <div className="flex items-center gap-1 font-jakarta text-white lg:text-base text-xs sm:text-sm xl:text-lg">
                <h1 className="font-bold">436</h1>
                <p>reviews on</p>
              </div>
              <Image
                src={Trustpilot}
                alt="Trustpilot"
                className="w-[80px] xl:h-auto h-[20px] object-cover"
              />
            </div>
          </div>

          <div className="hidden md:flex flex-col justify-between gap-5 h-full">
            <div className="flex flex-col gap-2 items-end">
              <div className="flex items-center gap-2 check-bg py-2 px-3 rounded-full backdrop-blur-2xl">
                <Image
                  src={Check}
                  alt="Check"
                  className="size-5 object-cover"
                />
                <p className="font-jakarta text-white text-sm">
                  24/7 travel butler
                </p>
              </div>
              <div className="flex items-center gap-2 check-bg py-2 px-3 rounded-full backdrop-blur-2xl">
                <Image
                  src={Check}
                  alt="Check"
                  className="size-5 object-cover"
                />
                <p className="font-jakarta text-white text-sm">
                  Best price are guaranteed
                </p>
              </div>
              <div className="flex items-center gap-2 check-bg py-2 px-3 rounded-full backdrop-blur-2xl">
                <Image
                  src={Check}
                  alt="Check"
                  className="size-5 object-cover"
                />
                <p className="font-jakarta text-white text-sm">
                  We guarantee seats together
                </p>
              </div>
            </div>

            <Carousal />
          </div>
        </div>
      </div>
    </div>
  );
}
