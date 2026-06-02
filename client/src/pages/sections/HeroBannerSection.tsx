import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const heroBannerContent = {
  title: "Co-pro",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  price: "Rs. 15,999/-",
  image: "/figmaAssets/rectangle-6-3.svg",
  actionIcon: "/figmaAssets/bag-4.png",
};

export const HeroBannerSection = (): JSX.Element => {
  return (
    <section className="w-full">
      <div className="mx-auto w-full max-w-[516px]">
        <Card className="overflow-hidden rounded-[18px] border-0 bg-transparent shadow-none">
          <CardContent className="p-0">
            <article className="relative min-h-[644px] w-full overflow-hidden rounded-[18px]">
              <img
                className="absolute inset-0 h-full w-full object-cover"
                alt={heroBannerContent.title}
                src={heroBannerContent.image}
              />
              <div className="relative z-10 flex min-h-[644px] flex-col justify-end px-[32px] pb-[38px] pt-8">
                <div className="max-w-[317px] space-y-6">
                  <header>
                    <h2 className="[font-family:'Inter',Helvetica] text-[38px] font-normal leading-[normal] tracking-[0] text-[#ffffffbf]">
                      {heroBannerContent.title}
                    </h2>
                  </header>
                  <p className="max-w-[317px] [font-family:'Inter',Helvetica] text-2xl font-normal leading-[normal] tracking-[0] text-[#ffffffbf]">
                    {heroBannerContent.description}
                  </p>
                  <div className="flex items-end justify-between gap-4">
                    <p className="[font-family:'Inter',Helvetica] text-[38px] font-normal leading-[normal] tracking-[0] text-[#ffffffbf]">
                      {heroBannerContent.price}
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      className="h-auto w-[55px] min-w-[55px] rounded-xl border-2 border-solid border-[#ffffff8f] bg-transparent p-0 hover:bg-white/10"
                      aria-label="Add to bag"
                    >
                      <img
                        className="h-[27px] w-[27px] object-cover"
                        alt="Bag"
                        src={heroBannerContent.actionIcon}
                      />
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};
