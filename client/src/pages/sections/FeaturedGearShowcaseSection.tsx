import { Button } from "@/components/ui/button";

export const FeaturedGearShowcaseSection = (): JSX.Element => {
  const product = {
    title: "MotoTech Trailblazer TourPro Riding Jacket",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
    price: "Rs. 5,799/-",
    cta: "Explore",
    icon: {
      alt: "Bag",
      src: "/figmaAssets/bag-4.png",
    },
  };

  return (
    <section className="w-full">
      <div className="flex w-full max-w-[804px] flex-col gap-5 text-white">
        <header className="flex flex-col gap-4">
          <h2 className="[font-family:'Inter',Helvetica] text-[38px] font-semibold leading-[1.05] tracking-[0] text-white">
            {product.title}
          </h2>
          <p className="max-w-[732px] [font-family:'Inter',Helvetica] text-xl font-semibold leading-[normal] tracking-[0] text-white">
            {product.description}
          </p>
          <p className="[font-family:'Inter',Helvetica] text-[38px] font-semibold leading-[normal] tracking-[0] text-white [text-shadow:0px_1.02px_2.21px_#0000002c]">
            {product.price}
          </p>
        </header>
        <div className="flex items-center gap-8 pt-2">
          <Button
            type="button"
            variant="outline"
            className="h-16 min-w-[217px] rounded-xl border-2 border-white bg-transparent px-14 [font-family:'Inter',Helvetica] text-[28px] font-medium tracking-[0] text-white hover:bg-white/10 hover:text-white"
          >
            {product.cta}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="icon"
            className="h-16 w-16 rounded-xl border-2 border-white bg-transparent text-white hover:bg-white/10 hover:text-white"
            aria-label="Add to bag"
          >
            <img
              className="h-[34px] w-[34px] object-cover"
              alt={product.icon.alt}
              src={product.icon.src}
            />
          </Button>
        </div>
      </div>
    </section>
  );
};
