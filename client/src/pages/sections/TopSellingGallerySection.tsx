import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const product = {
  name: "Rynox Jacket",
  description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  price: "Rs. 3,599/-",
  image: "/figmaAssets/rectangle-6-4.svg",
  bagIcon: "/figmaAssets/bag-4.png",
};

export const TopSellingGallerySection = (): JSX.Element => {
  return (
    <section className="w-full">
      <Card className="mx-auto w-full max-w-[516px] overflow-hidden rounded-[18px] border-0 bg-transparent shadow-none">
        <CardContent className="p-0">
          <article className="overflow-hidden rounded-[18px] bg-[#111111]">
            <img
              className="block h-auto w-full"
              alt={product.name}
              src={product.image}
            />
            <div className="flex flex-col gap-5 px-[18px] pb-[18px] pt-4">
              <header className="space-y-3">
                <h3 className="[font-family:'Inter',Helvetica] text-[20px] font-normal leading-none tracking-[0] text-[#ffffffbf] sm:text-[24px]">
                  {product.name}
                </h3>
                <p className="[font-family:'Inter',Helvetica] text-xs font-normal leading-[1.35] tracking-[0] text-[#ffffffbf] sm:max-w-[317px] sm:text-base">
                  {product.description}
                </p>
              </header>
              <div className="flex items-end justify-between gap-4">
                <p className="[font-family:'Inter',Helvetica] text-lg font-normal leading-none tracking-[0] text-[#ffffffbf] sm:text-[24px]">
                  {product.price}
                </p>
                <Button
                  type="button"
                  variant="ghost"
                  className="h-auto rounded-xl border-2 border-solid border-[#ffffff8f] bg-transparent p-3 hover:bg-white/5"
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
