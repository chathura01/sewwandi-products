import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import ScenePhoto from "@/components/ScenePhoto";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Sewwandi Products is a Sri Lankan spice brand established in 2003 in Bogolla, Hettipola. In 2023 the company received the National Industry Excellence Award, Silver, for the small-scale spice sector in Kurunegala.",
};

const values = [
  {
    title: "Selection first",
    text: "We start with good raw material. Colour, aroma and cleanliness are judged before anything is milled.",
  },
  {
    title: "Rooted in tradition",
    text: "Inspired by Sri Lankan food culture, we preserve the familiar flavours and traditional ingredients that bring people together around every meal.",
  },
  {
    title: "Steady quality",
    text: "Whether the pack is 50g for a home or 400g for a busy shop, the spice inside should taste the same.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Two Decades of Bringing Authentic Sri Lankan Flavours."
        intro="Sewwandi Products was established in 2003 in Bogolla, Hettipola. For more than two decades we have prepared Sri Lankan spices for kitchens that care how their curry tastes."
      />

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
        <ScenePhoto
          src="/images/about/story.jpg"
          alt="Sewwandi packs, raw spices, and the packing room beside the paddy fields in Bogolla"
          className="aspect-video rounded-[1.8rem] border border-forest/8"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div>
          <h2 className="font-serif text-4xl text-ink md:text-5xl">Our story</h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            The work began in a village known more for its fields than for
            factories. From Bogolla we built a small, serious spice operation:
            buying selected raw materials, cleaning them, processing them, and
            packing them for shops that serve ordinary Sri Lankan meals.
          </p>
          <p className="mt-4 text-lg leading-8 text-muted">
            That is still the business. The range now includes chilli, turmeric,
            curry powders, whole seeds, kurakkan flour, sago and coffee — but we
            have not left Hettipola, and we have not stopped inspecting what
            comes in before it goes out.
          </p>
        </div>
      </section>

      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-gold">
            What we stand for
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-[1.5rem] border border-forest/8 bg-parchment p-7"
              >
                <h3 className="font-serif text-3xl text-ink">{value.title}</h3>
                <p className="mt-4 leading-7 text-muted">{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <div className="grid items-center gap-10 rounded-[1.8rem] border border-forest/8 bg-white p-6 md:grid-cols-2 md:gap-14 md:p-12">
          <Image
            src="/images/about/award-2023.jpg"
            alt="Silver National Industry Excellence Award 2023, presented to Sewwandi Products by the Industrial Development Board"
            width={768}
            height={1024}
            className="mx-auto h-auto w-full max-w-sm rounded-[1.4rem]"
            sizes="(max-width: 768px) 100vw, 24rem"
          />
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-gold">
              Recognition
            </p>
            <h2 className="mt-4 font-serif text-4xl text-ink md:text-5xl">
              National Industry Excellence Award
            </h2>
            <p className="mt-5 text-lg leading-8 text-muted">
              In 2023 the Industrial Development Board of the Ministry of
              Industries presented Sewwandi Products with the Silver Award at
              district level in Kurunegala, for the small-scale spice sector.
            </p>
            <p className="mt-4 text-lg leading-8 text-muted">
              The citation honours outstanding input and dedication. It belongs
              to the same work we still do in Bogolla: choosing the raw
              material, cleaning it, and packing a spice that shops and
              kitchens can trust.
            </p>
            <p className="mt-6 text-sm font-medium tracking-wide text-ink">
              Silver Award · District level, Kurunegala · Spice related sector
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-8 md:py-24">
        <div>
          <h2 className="font-serif text-4xl text-ink">Where to find us</h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            {site.address.line1}
            <br />
            {site.address.district}, {site.address.province}
            <br />
            {site.address.country}
          </p>
          <p className="mt-5 text-muted">
            Visitors and trade partners are
            welcome during working hours. For supply, hotels, catering or
            overseas requests, please write to us.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex rounded-full bg-forest px-7 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.18em] text-white hover:bg-cinnamon"
          >
            Contact us
          </Link>
        </div>
        <ScenePhoto
          src="/images/about/place.jpg"
          alt="The road to Bogolla, Hettipola, in Kurunegala District"
          className="aspect-video rounded-[1.8rem] border border-forest/8"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </section>
    </>
  );
}
