import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const product = {
  name: "Racing Helmet",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  price: "Rs. 4,999/-",
  background: "/figmaAssets/rectangle-6-2.svg",
  bagIcon: "/figmaAssets/bag-4.png",
};

export const HeroProductHighlightSection = (): JSX.Element => {
  return (
    <section className="w-full">
      <Card className="mx-auto w-full max-w-[516px] overflow-hidden border-0 bg-transparent shadow-none">
        <CardContent className="p-0">
          <article
            className="relative flex min-h-[644px] flex-col justify-end rounded-[20px] bg-cover bg-center bg-no-repeat px-[66px] pb-[51px] pt-6"
            style={{ backgroundImage: `url(${product.background})` }}
          >
            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-[18px]">
                <h2 className="[font-family:'Inter',Helvetica] text-[38px] font-normal leading-[normal] tracking-[0] text-[#ffffffbf]">
                  {product.name}
                </h2>
                <p className="max-w-[317px] [font-family:'Inter',Helvetica] text-2xl font-normal leading-[normal] tracking-[0] text-[#ffffffbf]">
                  {product.description}
                </p>
              </div>
              <div className="flex items-center justify-between gap-6">
                <p className="[font-family:'Inter',Helvetica] text-[38px] font-normal leading-[normal] tracking-[0] text-[#ffffffbf]">
                  {product.price}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  className="h-auto rounded-xl border-2 border-solid border-[#ffffff8f] bg-transparent p-3 hover:bg-white/10"
                  aria-label={`Add ${product.name} to bag`}
                >
                  <img
                    className="h-[27px] w-[27px] object-cover"
                    alt="Bag"
                    src={product.bagIcon}
                  />
                </Button>
              </div>
            </div>
          </article>
        </CardContent>
      </Card>
    </section>
  );
};
