import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AboutBrandSection } from "./sections/AboutBrandSection";
import { CustomerReviewSection } from "./sections/CustomerReviewSection";
import { FeaturedGearShowcaseSection } from "./sections/FeaturedGearShowcaseSection";
import { HeroBannerSection } from "./sections/HeroBannerSection";
import { HeroProductHighlightSection } from "./sections/HeroProductHighlightSection";
import { HeroSocialProofSection } from "./sections/HeroSocialProofSection";
import { TopSellingGallerySection } from "./sections/TopSellingGallerySection";
import { TopSellingProductRowSection } from "./sections/TopSellingProductRowSection";

const navItems = [
  { label: "Home", href: "#" },
  { label: "Plants Type", href: "#" },
  { label: "More", href: "#" },
  { label: "Contact", href: "#" },
];

const socialIcons = [
  {
    alt: "Mdi twitter",
    src: "/figmaAssets/mdi-twitter.svg",
    className: "w-[41px] h-[41px]",
  },
  {
    alt: "Mdi youtube",
    src: "/figmaAssets/mdi-youtube.svg",
    className: "w-[49px] h-[49px]",
  },
  {
    alt: "Ic baseline facebook",
    src: "/figmaAssets/ic-baseline-facebook.svg",
    className: "w-[47px] h-[47px]",
  },
  {
    alt: "Mdi instagram",
    src: "/figmaAssets/mdi-instagram.svg",
    className: "w-[47px] h-[47px]",
  },
];

export const BikzzUiDesign = (): JSX.Element => {
  return (
    <main className="w-full bg-[#010101] text-white">
      <section className="relative overflow-hidden">
        <img
          className="absolute inset-x-0 top-0 h-full w-full object-cover"
          alt="Eafc f cc"
          src="/figmaAssets/eaf8646c-9f56-4c6c-b81a-22afe9823881-1.png"
        />
        <div className="absolute inset-0 bg-[#010101]/35" />
        <div className="relative mx-auto flex w-full max-w-[1728px] flex-col px-4 pb-12 pt-16 md:px-10 xl:px-16">
          <header className="relative z-10 flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img
                className="h-8 w-8 object-cover"
                alt="Logo"
                src="/figmaAssets/logo-2.png"
              />
              <div className="opacity-75 [font-family:'Inter',Helvetica] font-black text-white text-[28px] tracking-[0] leading-[normal]">
                Bikzz
              </div>
            </div>
            <nav className="hidden items-center gap-10 opacity-75 lg:flex">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="[font-family:'Jaro',Helvetica] text-2xl font-normal tracking-[0] leading-[normal] text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-5 opacity-75">
              <button
                type="button"
                className="inline-flex items-center justify-center"
              >
                <img
                  className="h-[26px] w-[26px] object-cover"
                  alt="Search interface"
                  src="/figmaAssets/search-interface-symbol-1.png"
                />
              </button>
              <button
                type="button"
                className="inline-flex items-center justify-center"
              >
                <img
                  className="h-[26px] w-[26px] object-cover"
                  alt="Bag"
                  src="/figmaAssets/bag-4.png"
                />
              </button>
              <button type="button" className="inline-flex flex-col gap-[9px]">
                <img
                  className="h-1 w-[31px]"
                  alt="Line"
                  src="/figmaAssets/line-1.svg"
                />
                <img
                  className="ml-2 h-1 w-[23px]"
                  alt="Line"
                  src="/figmaAssets/line-2.svg"
                />
              </button>
            </div>
          </header>
          <div className="relative z-10 mt-10 grid items-start gap-8 xl:grid-cols-[minmax(0,760px)_minmax(0,1fr)]">
            <div className="flex flex-col gap-8">
              <Card className="rounded-[48px] border border-white/20 bg-[#ffffff0d] shadow-none backdrop-blur-[20px]">
                <CardContent className="p-8 md:p-10">
                  <h1 className="opacity-75 [font-family:'Karantina',Helvetica] text-[72px] font-bold leading-[0.95] tracking-[0] text-white md:text-[110px] xl:text-[155px]">
                    Bikers Sport
                  </h1>
                  <p className="mt-4 max-w-[714px] opacity-75 [font-family:'Inter',Helvetica] text-[18px] font-medium tracking-[0] text-white md:text-[23px]">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <Button
                      variant="outline"
                      className="h-auto rounded-xl border-2 border-white bg-transparent px-10 py-3 [font-family:'Inter',Helvetica] text-[28px] font-normal text-white hover:bg-white hover:text-black"
                    >
                      Explore
                    </Button>
                    <button type="button" className="flex items-center gap-4">
                      <span className="flex h-16 w-16 items-center justify-center rounded-[32px] border-2 border-white opacity-75">
                        <img
                          className="h-[25px] w-[22px]"
                          alt="Polygon"
                          src="/figmaAssets/polygon-2.svg"
                        />
                      </span>
                      <span className="opacity-75 [font-family:'Inter',Helvetica] text-xl font-normal tracking-[0] leading-[normal] text-white">
                        Live Demo...
                      </span>
                    </button>
                  </div>
                </CardContent>
              </Card>
              <Card className="max-w-[409px] rounded-[30px] border border-white/15 bg-[#ffffff0d] shadow-none backdrop-blur-[20px]">
                <CardContent className="p-6">
                  <div className="flex items-center gap-7">
                    <img
                      className="h-16 w-16 rounded-[86px] object-cover"
                      alt="Unsplash"
                      src="/figmaAssets/unsplash-3tll-97hnjo.png"
                    />
                    <div className="flex flex-col gap-[5px]">
                      <div className="[font-family:'Inter',Helvetica] text-[22px] font-normal tracking-[0] leading-[normal] text-white">
                        Thamana
                      </div>
                      <img
                        className="h-[15px] w-[103.5px]"
                        alt="Group"
                        src="/figmaAssets/group-7.png"
                      />
                    </div>
                  </div>
                  <p className="mt-5 max-w-[341px] opacity-75 [font-family:'Inter',Helvetica] text-[17px] font-normal tracking-[0] leading-[normal] text-white">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt...
                  </p>
                </CardContent>
              </Card>
            </div>
            <div className="relative flex min-h-[760px] items-start justify-center xl:justify-end">
              <img
                className="absolute left-1/2 top-2 z-0 h-auto w-full max-w-[644px] -translate-x-1/2 object-cover xl:left-auto xl:right-0 xl:translate-x-0"
                alt="Alpinestars"
                src="/figmaAssets/alpinestars--supertech-r10-may-be-the-most-advanced-full-face-sp.png"
              />
              <img
                className="relative z-10 mt-10 h-auto w-full max-w-[549px]"
                alt="Rectangle"
                src="/figmaAssets/rectangle-2.svg"
              />
              <div className="absolute bottom-10 left-0 z-20 max-w-[260px] xl:left-auto xl:right-[120px]">
                <div className="[font-family:'Inter',Helvetica] text-[23px] font-normal tracking-[0] leading-[normal] text-[#ffffffbf]">
                  Trendy Men Product
                </div>
                <div className="mt-2 [font-family:'Inter',Helvetica] text-[38px] font-normal tracking-[0] leading-[normal] text-[#ffffffbf]">
                  MT Thunder3 Helmet
                </div>
                <Button
                  variant="outline"
                  className="mt-4 h-auto rounded-xl border-2 border-white bg-transparent px-10 py-3 [font-family:'Inter',Helvetica] text-[28px] font-normal text-white hover:bg-white hover:text-black"
                >
                  Buy Now
                </Button>
                <div className="mt-8 flex items-center gap-[11px]">
                  <div className="h-1.5 w-[21px] rounded-[46px] bg-white" />
                  <div className="h-1.5 w-1.5 rounded-[3px] bg-white" />
                  <div className="h-1.5 w-1.5 rounded-[3px] bg-white" />
                  <img
                    className="ml-6 h-5 w-5 object-cover"
                    alt="Right arrow"
                    src="/figmaAssets/right-arrow-3.png"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="relative z-10 mt-6 flex items-center justify-center">
            <div className="relative inline-flex items-center justify-center">
              <img
                className="absolute -left-8 top-7 h-[74px] w-[74px]"
                alt="Vector"
                src="/figmaAssets/vector-4.svg"
              />
              <h2 className="[text-shadow:0px_1.99px_1.59px_#00000016] [font-family:'Jaro',Helvetica] text-[44px] font-normal tracking-[0] leading-[normal] text-white md:text-[68px]">
                Our Trendy Gears
              </h2>
              <img
                className="absolute -right-8 -top-1 h-[74px] w-[74px]"
                alt="Vector"
                src="/figmaAssets/vector-3.svg"
              />
            </div>
          </div>
          <section className="relative z-10 mt-10">
            <Card className="overflow-hidden rounded-[60px] border border-white/20 bg-[#ffffff0d] shadow-none backdrop-blur-[20px] xl:rounded-[151px]">
              <CardContent className="p-6 md:p-10 xl:p-14">
                <div className="grid items-center gap-10 xl:grid-cols-[minmax(360px,440px)_minmax(0,1fr)]">
                  <div className="flex justify-center xl:justify-start">
                    <img
                      className="h-auto w-full max-w-[438px] object-cover"
                      alt="Element"
                      src="/figmaAssets/4a4c2bce-a4d4-4e49-9116-2f8a8d8859e0-1.png"
                    />
                  </div>
                  <div className="flex flex-col items-start">
                    <h3 className="[text-shadow:0px_-0.18px_1.59px_#00000010] [font-family:'Inter',Helvetica] text-[28px] font-semibold tracking-[0] leading-[normal] text-white md:text-[38px]">
                      Allextreme Probiker Riding Gloves
                    </h3>
                    <p className="mt-5 max-w-[732px] [font-family:'Inter',Helvetica] text-lg font-semibold tracking-[0] leading-[normal] text-white md:text-xl">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                      sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua
                    </p>
                    <div className="mt-6 [text-shadow:0px_1.02px_2.21px_#0000002c] [font-family:'Inter',Helvetica] text-[30px] font-semibold tracking-[0] leading-[normal] text-white md:text-[38px]">
                      Rs. 1599/-
                    </div>
                    <div className="mt-8 flex items-center gap-8">
                      <Button
                        variant="outline"
                        className="h-auto rounded-xl border-2 border-white bg-transparent px-10 py-3 [font-family:'Inter',Helvetica] text-[28px] font-medium text-white hover:bg-white hover:text-black"
                      >
                        Explore
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-16 w-16 rounded-xl border-2 border-white bg-transparent hover:bg-white/10"
                      >
                        <img
                          className="h-[34px] w-[34px] object-cover"
                          alt="Bag"
                          src="/figmaAssets/bag-4.png"
                        />
                      </Button>
                    </div>
                  </div>
                </div>
                <img
                  className="pointer-events-none absolute bottom-4 right-4 hidden h-auto w-full max-w-[599px] object-cover xl:block"
                  alt="Element"
                  src="/figmaAssets/3d47b91e-d2e4-480c-aa2f-759e8424497b-1.png"
                />
              </CardContent>
            </Card>
          </section>
        </div>
      </section>
      <section className="px-4 pb-6 pt-8 md:px-10 xl:px-16">
        <FeaturedGearShowcaseSection />
      </section>
      <section className="px-4 pb-8 pt-8 md:px-10 xl:px-16">
        <div className="flex items-center justify-center">
          <div className="relative inline-flex items-center justify-center">
            <img
              className="absolute -left-8 top-7 h-[74px] w-[74px]"
              alt="Vector"
              src="/figmaAssets/vector-4.svg"
            />
            <h2 className="[text-shadow:0px_1.99px_1.59px_#00000016] [font-family:'Jaro',Helvetica] text-[44px] font-normal tracking-[0] leading-[normal] text-white md:text-[68px]">
              Our Top Selling
            </h2>
            <img
              className="absolute -right-8 -top-1 h-[74px] w-[74px]"
              alt="Vector"
              src="/figmaAssets/vector-3.svg"
            />
          </div>
        </div>
      </section>
      <section className="px-4 pb-6 md:px-10 xl:px-16">
        <TopSellingProductRowSection />
      </section>
      <section className="px-4 pb-6 md:px-10 xl:px-16">
        <TopSellingGallerySection />
      </section>
      <section className="px-4 pb-6 md:px-10 xl:px-16">
        <HeroSocialProofSection />
      </section>
      <section className="px-4 pb-6 md:px-10 xl:px-16">
        <div className="grid gap-6 xl:grid-cols-[549px_minmax(0,1fr)_426px]">
          <Card className="overflow-hidden rounded-[38px] border border-white/10 bg-[#111111] shadow-none">
            <CardContent className="p-0">
              <img
                className="h-auto w-full"
                alt="Rectangle"
                src="/figmaAssets/rectangle-6-5.svg"
              />
              <div className="p-8">
                <div className="[font-family:'Inter',Helvetica] text-[38px] font-normal tracking-[0] leading-[normal] text-[#ffffffbf]">
                  Coolers
                </div>
                <p className="mt-6 max-w-[317px] [font-family:'Inter',Helvetica] text-2xl font-normal tracking-[0] leading-[normal] text-[#ffffffbf]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit
                </p>
                <div className="mt-8 flex items-center justify-between gap-6">
                  <div className="[font-family:'Inter',Helvetica] text-[38px] font-normal tracking-[0] leading-[normal] text-[#ffffffbf]">
                    Rs. 2,500/-
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-[55px] w-[55px] rounded-xl border-2 border-[#ffffff8f] bg-transparent hover:bg-white/10"
                  >
                    <img
                      className="h-[27px] w-[27px] object-cover"
                      alt="Bag"
                      src="/figmaAssets/bag-4.png"
                    />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
          <HeroProductHighlightSection />
          <HeroBannerSection />
        </div>
      </section>
      <section className="px-4 pb-8 pt-8 md:px-10 xl:px-16">
        <CustomerReviewSection />
      </section>
      <section className="px-4 pb-8 md:px-10 xl:px-16">
        <AboutBrandSection />
      </section>
      <section className="px-4 pb-10 pt-4 md:px-10 xl:px-16">
        <div className="flex items-center justify-center gap-4">
          <div className="h-[11px] w-[31px] rounded-[48px] bg-[#ffffffbf]" />
          <div className="h-[11px] w-[11px] rounded-[5.5px] bg-[#ffffffbf]" />
          <div className="h-[11px] w-[11px] rounded-[5.5px] bg-[#ffffffbf]" />
        </div>
      </section>
      <footer className="relative overflow-hidden">
        <img
          className="absolute inset-0 h-full w-full object-cover"
          alt="Free simple plain"
          src="/figmaAssets/free-17--simple-plain-backgrounds-in-psd-1.png"
        />
        <div className="absolute inset-0 bg-[#222b1c]/85" />
        <div className="relative mx-auto grid w-full max-w-[1728px] gap-10 px-4 py-16 md:px-10 xl:grid-cols-[1.2fr_0.8fr_1fr] xl:px-16">
          <div>
            <div className="flex items-center gap-3">
              <img
                className="h-[74px] w-[74px] object-cover"
                alt="Logo"
                src="/figmaAssets/logo-2.png"
              />
              <div className="opacity-75 [font-family:'Inter',Helvetica] text-[58px] font-black tracking-[0] leading-[normal] text-white">
                Bikzzz
              </div>
            </div>
            <p className="mt-6 max-w-[580px] [font-family:'Inter',Helvetica] text-[28px] font-medium tracking-[0] leading-[normal] text-white">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <div className="mt-10 flex items-center gap-12">
              {socialIcons.map((icon) => (
                <a
                  key={icon.alt}
                  href="#"
                  className="inline-flex items-center justify-center"
                >
                  <img
                    className={icon.className}
                    alt={icon.alt}
                    src={icon.src}
                  />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="[font-family:'Inter',Helvetica] text-[28px] font-extrabold tracking-[0] leading-[normal] text-white">
              Quick Link&apos;s
            </h3>
            <ul className="mt-10 space-y-5">
              <li>
                <a
                  href="#"
                  className="[font-family:'Inter',Helvetica] text-2xl font-medium tracking-[0] leading-[normal] text-white"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="[font-family:'Inter',Helvetica] text-2xl font-medium tracking-[0] leading-[normal] text-white"
                >
                  Type&apos;s Of plant&apos;s
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="[font-family:'Inter',Helvetica] text-2xl font-medium tracking-[0] leading-[normal] text-white"
                >
                  Contact
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="[font-family:'Inter',Helvetica] text-2xl font-medium tracking-[0] leading-[normal] text-white"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </div>
          <div className="flex flex-col">
            <h3 className="[font-family:'Inter',Helvetica] text-[28px] font-extrabold tracking-[0] leading-[normal] text-white">
              For Every Update.
            </h3>
            <div className="mt-10 flex max-w-[562px] flex-col gap-4 sm:flex-row">
              <Input
                defaultValue=""
                placeholder="Enter Email"
                className="h-[74px] rounded-lg border-2 border-white bg-transparent px-7 [font-family:'Inter',Helvetica] text-2xl font-medium text-[#ffffffbf] placeholder:text-[#ffffffbf]"
              />
              <button type="button" className="shrink-0">
                <img
                  className="h-[65px] w-[165px]"
                  alt="Exclude"
                  src="/figmaAssets/exclude.svg"
                />
              </button>
            </div>
            <div className="mt-auto pt-10 [font-family:'Inter',Helvetica] text-2xl font-medium tracking-[0] leading-[normal] text-white">
              Bikzzz © all right reserve
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
};
