import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const product = {
  name: "Riding Boots",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  price: "Rs. 6,559/-",
  image: "/figmaAssets/rectangle-6-1.svg",
  bagIcon: "/figmaAssets/bag-4.png",
};

export const TopSellingProductRowSection = (): JSX.Element => {
  return (
    <section className="w-full">
      <Card className="w-full max-w-[516px] overflow-hidden rounded-[18px] border-0 bg-transparent shadow-none">
        <CardContent className="p-0">
          <article className="flex h-full w-full flex-col overflow-hidden rounded-[18px] bg-[#161616]">
            <img
              className="h-auto w-full object-cover"
              alt={product.name}
              src={product.image}
            />
            <div className="flex flex-col gap-4 px-4 pb-4 pt-3 sm:px-[18px] sm:pb-[18px] sm:pt-4">
              <header className="space-y-3">
                <h3 className="[font-family:'Inter',Helvetica] text-[22px] font-normal leading-none tracking-[0] text-[#ffffffbf] sm:text-[38px]">
                  {product.name}
                </h3>
                <p className="max-w-[317px] [font-family:'Inter',Helvetica] text-sm font-normal leading-[1.2] tracking-[0] text-[#ffffffbf] sm:text-2xl">
                  {product.description}
                </p>
              </header>
              <div className="flex items-end justify-between gap-4">
                <p className="[font-family:'Inter',Helvetica] text-xl font-normal leading-none tracking-[0] text-[#ffffffbf] sm:text-[38px]">
                  {product.price}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  className="h-auto min-h-[40px] w-10 min-w-[40px] rounded-xl border-2 border-solid border-[#ffffff8f] bg-transparent p-0 hover:bg-white/5 sm:min-h-[55px] sm:w-[55px] sm:min-w-[55px]"
                  aria-label={`Add ${product.name} to bag`}
                >
                  <img
                    className="h-5 w-5 object-contain sm:h-[27px] sm:w-[27px]"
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
