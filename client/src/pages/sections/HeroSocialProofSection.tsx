import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const product = {
  title: "Warning belt",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  price: "Rs. 1,359/-",
  image: "/figmaAssets/rectangle-6.svg",
  bagImage: "/figmaAssets/bag-4.png",
};

export const HeroSocialProofSection = (): JSX.Element => {
  return (
    <section className="relative w-full">
      <Card className="relative mx-auto w-full max-w-[516px] overflow-hidden rounded-[18px] border-0 bg-transparent shadow-none">
        <CardContent className="relative p-0">
          <img
            className="block h-auto w-full rounded-[18px] object-cover"
            alt={product.title}
            src={product.image}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-6 sm:p-7">
            <header className="space-y-3">
              <h3 className="flex items-center [font-family:'Inter',Helvetica] text-[28px] font-normal leading-none tracking-[0] text-[#ffffffbf] sm:text-[38px]">
                {product.title}
              </h3>
              <p className="max-w-[317px] [font-family:'Inter',Helvetica] text-[18px] font-normal leading-tight tracking-[0] text-[#ffffffbf] sm:text-2xl">
                {product.description}
              </p>
            </header>
            <div className="flex items-end justify-between gap-4">
              <p className="flex items-center [font-family:'Inter',Helvetica] text-[28px] font-normal leading-none tracking-[0] text-[#ffffffbf] sm:text-[38px]">
                {product.price}
              </p>
              <Button
                type="button"
                variant="ghost"
                className="h-auto min-h-[55px] min-w-[55px] rounded-xl border-2 border-solid border-[#ffffff8f] bg-transparent p-0 hover:bg-white/10"
                aria-label={`Add ${product.title} to bag`}
              >
                <img
                  className="h-[27px] w-[27px] object-cover"
                  alt="Bag"
                  src={product.bagImage}
                />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
