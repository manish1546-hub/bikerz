import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const paragraphs = [
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
];

export const AboutBrandSection = (): JSX.Element => {
  return (
    <section className="relative w-full px-4 pb-8 pt-10 sm:px-6 lg:px-0">
      <div className="mx-auto flex w-full max-w-[1600px] flex-col items-center gap-10">
        <header className="relative flex min-h-[102px] items-start justify-center">
          <div className="relative flex items-start justify-center px-16 pt-1">
            <img
              className="absolute left-0 top-[30px] h-[74px] w-[74px]"
              alt="Vector"
              src="/figmaAssets/vector-4.svg"
            />
            <h2 className="[text-shadow:0px_1.99px_1.59px_#00000016] [font-family:'Jaro',Helvetica] text-[48px] font-normal leading-none tracking-[0] text-white sm:text-[56px] lg:text-[68px]">
              About
            </h2>
            <img
              className="absolute right-0 top-0 h-[74px] w-[74px]"
              alt="Vector"
              src="/figmaAssets/vector-3.svg"
            />
          </div>
        </header>
        <Card className="relative w-full overflow-hidden rounded-[36px] border-0 bg-[#ffffff0d] shadow-none sm:rounded-[48px] lg:rounded-[92px]">
          <div className="pointer-events-none absolute inset-0 rounded-[36px] p-[3px] sm:rounded-[48px] lg:rounded-[92px]">
            <div className="h-full w-full rounded-[33px] border border-transparent bg-[linear-gradient(102deg,rgba(255,255,255,0.44)_0%,rgba(0,0,0,0)_38%,rgba(255,255,255,0.33)_100%)] [mask-composite:exclude] [-webkit-mask-composite:xor] [-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] [mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] sm:rounded-[45px] lg:rounded-[89px]" />
          </div>
          <CardContent className="relative p-5 sm:p-8 lg:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[minmax(260px,654px)_minmax(320px,1fr)] lg:gap-12">
              <div className="flex justify-center lg:justify-start">
                <div className="w-full max-w-[654px] overflow-hidden rounded-[18px] sm:rounded-[24px] lg:rounded-[28px]">
                  <img
                    className="h-full w-full object-cover"
                    alt="Motorcycle rider"
                    src="/figmaAssets/image.png"
                  />
                </div>
              </div>
              <div className="flex flex-col items-start justify-center text-left">
                <h3 className="[font-family:'Inter',Helvetica] text-[24px] font-semibold leading-tight tracking-[0] text-[#ffffffbf] sm:text-[30px] lg:max-w-[739px] lg:text-[38px]">
                  We Have Trendy And Best Bikes Accesories
                </h3>
                <div className="mt-6 space-y-6 lg:mt-10 lg:max-w-[748px]">
                  {paragraphs.map((paragraph, index) => (
                    <p
                      key={`about-paragraph-${index}`}
                      className="[font-family:'Inter',Helvetica] text-[16px] font-semibold leading-normal tracking-[0] text-[#ffffffbf] sm:text-[20px] lg:text-[28px]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <Button
                  variant="outline"
                  className="mt-8 h-auto rounded-xl border-2 border-white bg-transparent px-8 py-3 [font-family:'Inter',Helvetica] text-[18px] font-normal tracking-[0] text-white opacity-75 hover:bg-white/10 hover:text-white sm:text-[22px] lg:mt-12 lg:min-w-[217px] lg:px-14 lg:py-4 lg:text-[28px]"
                >
                  Explore
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
