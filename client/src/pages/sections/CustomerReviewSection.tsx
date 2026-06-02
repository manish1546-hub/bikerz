import { Card, CardContent } from "@/components/ui/card";

const reviews = [
  {
    name: "Manx",
    frameSrc: "/figmaAssets/rectangle-7.svg",
    imageSrc: "/figmaAssets/unsplash--7lbc5j-jw4.png",
    ratingSrc: "/figmaAssets/group-7-1.png",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,",
  },
  {
    name: "Andrea",
    frameSrc: "/figmaAssets/rectangle-7-1.svg",
    imageSrc: "/figmaAssets/unsplash--7lbc5j-jw4-1.png",
    ratingSrc: "/figmaAssets/group-7-2.png",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,",
  },
  {
    name: "Arshathr",
    frameSrc: "/figmaAssets/rectangle-7-2.svg",
    imageSrc: "/figmaAssets/unsplash--7lbc5j-jw4-2.png",
    ratingSrc: "/figmaAssets/group-7-3.png",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam,",
  },
];

export const CustomerReviewSection = (): JSX.Element => {
  return (
    <section className="w-full px-4 py-16 md:px-8 lg:px-12 xl:px-16">
      <div className="mx-auto flex w-full max-w-[1602px] flex-col items-center gap-16 lg:gap-[120px]">
        <header className="relative flex min-h-[100px] w-full max-w-[534.5px] items-start justify-center">
          <img
            className="absolute left-0 top-7 h-[74px] w-[74px]"
            alt="Vector"
            src="/figmaAssets/vector-4.svg"
          />
          <h2 className="pt-3 text-center [text-shadow:0px_1.99px_1.59px_#00000016] [font-family:'Jaro',Helvetica] text-[42px] font-normal leading-none tracking-[0] text-white sm:text-[52px] lg:text-[68px]">
            Customer Review
          </h2>
          <img
            className="absolute right-0 top-0 h-[74px] w-[74px]"
            alt="Vector"
            src="/figmaAssets/vector-3.svg"
          />
        </header>
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-[29px]">
          {reviews.map((review) => (
            <Card
              key={review.name}
              className="relative overflow-visible border-0 bg-transparent p-0 shadow-none"
            >
              <CardContent className="relative min-h-[480px] p-0">
                <img
                  className="absolute left-1/2 top-px h-[507px] w-[549px] max-w-none -translate-x-1/2"
                  alt="Rectangle"
                  src={review.frameSrc}
                />
                <article className="relative flex h-full flex-col px-10 pb-10 pt-[88px] sm:px-12">
                  <div className="flex items-start gap-4">
                    <img
                      className="h-[82px] w-[82px] shrink-0 rounded-full object-cover"
                      alt={review.name}
                      src={review.imageSrc}
                    />
                    <div className="flex min-w-0 flex-col pt-1">
                      <h3 className="[font-family:'Inter',Helvetica] text-[28px] font-semibold leading-none tracking-[0] text-white lg:text-[38px]">
                        {review.name}
                      </h3>
                      <img
                        className="mt-4 h-[19px] w-[131px]"
                        alt="Group"
                        src={review.ratingSrc}
                      />
                    </div>
                  </div>
                  <p className="mt-16 max-w-[403px] [font-family:'Inter',Helvetica] text-lg font-normal leading-normal tracking-[0] text-[#ffffffbf] sm:text-xl lg:text-2xl">
                    {review.text}
                  </p>
                </article>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
