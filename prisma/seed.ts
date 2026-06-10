import { prisma } from "../src/lib/prisma";

const posts = [
  {
    slug: "new-fullblood-genetics-2026",
    title: "AWBN Welcomes New Fullblood Genetics to the Program",
    date: new Date("2026-04-18"),
    category: "Genetics",
    excerpt:
      "A new line-up of Fullblood Tajima-influenced sires has joined the AWBN breeding program, lifting marbling potential across the network.",
    content: `This autumn, AWBN added a new line-up of Fullblood sires to the breeding program, selected for their Tajima-influenced bloodlines and outstanding marbling EBVs.

These genetics will be made available to producers across the network through semen sales over the coming joining season, with mating advice provided as part of our genetics and breeding service.

> "Every generation we get a little more consistent, and the marbling data keeps improving. It's exciting to see where these new sires take the next drop of calves."
>
> — A long-term AWBN breeding partner

Producers interested in accessing these genetics for the upcoming season should get in touch via our contact page.`,
  },
  {
    slug: "record-marbling-autumn-muster",
    title: "Record Marbling Scores at the Autumn Muster",
    date: new Date("2026-03-22"),
    category: "Production",
    coverImage: "/images/awbn/news-ekka-2019.jpg",
    excerpt:
      "Carcase feedback from this season's autumn turn-off has delivered some of the strongest marble scores recorded across the network.",
    content: `Carcase feedback from cattle processed this autumn has returned some of the strongest marble scores AWBN has recorded, with a significant proportion of the line grading MB7 and above.

The result reflects several years of targeted genetic selection combined with a long, mild finishing season at Glen Innes - cooler nights through late summer and autumn appear to have supported excellent fat deposition.

Feedback like this flows directly back into our production planning service, helping producers fine-tune joining dates and feeding programs for future drops.`,
  },
  {
    slug: "expanding-export-markets-southeast-asia",
    title: "Expanding Export Reach Across Southeast Asia",
    date: new Date("2026-02-10"),
    category: "Markets",
    excerpt:
      "New buyer relationships in Vietnam and Indonesia add to AWBN's existing footprint across twelve export markets.",
    content: `AWBN has strengthened its presence in Southeast Asia, building new buyer relationships in Vietnam and Indonesia to complement existing trade with Taiwan, China, Hong Kong and Singapore.

These markets continue to show strong demand for Australian Wagyu, particularly grain-fed F1 and Purebred product with consistent marbling.

For producers in the network, growing export demand means more consistent forward contracts and a broader base of buyers competing for well-finished cattle.`,
  },
  {
    slug: "why-glen-innes-suits-wagyu",
    title: "Why Glen Innes' High Country Suits Wagyu",
    date: new Date("2026-01-15"),
    category: "On the Land",
    excerpt:
      "Sitting at over 1,000 metres on the granite belt, Glen Innes offers a climate that plays to Wagyu's strengths.",
    content: `Glen Innes sits at around 1,073 metres above sea level on the granite belt of New South Wales - one of the highest and coldest districts in the state.

Cold winters and mild summers slow growth rates just enough to encourage fat deposition and marbling, while granite-derived soils support strong improved pastures through spring and autumn.

It's a combination that has suited cattle breeding in this district for generations, and one of the reasons AWBN has stayed firmly rooted in Glen Innes for over thirty years.`,
  },
  {
    slug: "joining-the-network-producers-guide",
    title: "Joining the Network: A Producer's Guide to Getting Started",
    date: new Date("2025-11-28"),
    category: "Producers",
    coverImage: "/images/awbn/news-wagyu.jpg",
    excerpt:
      "Thinking about adding Wagyu to your operation? Here's how the AWBN producer network works, step by step.",
    content: `We're often asked what it actually takes to add Wagyu to an existing cattle operation. The honest answer is: less than most producers expect.

It starts with a conversation about your country, your current herd and your goals. From there we put together a production plan - what genetics suit your base herd, what a realistic feeding program looks like, and what specifications we'd be aiming for at turn-off.

Where needed, we structure agistment or supply arrangements so cattle can be placed on your property at no upfront cost. From there, our marketing and logistics team takes care of selling the finished cattle into the right market.

If that sounds like something your operation could use, get in touch - we're always happy to talk through the numbers.`,
  },
];

async function main() {
  for (const post of posts) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: { ...post, status: "PUBLISHED" },
    });
  }
  console.log(`Seeded ${posts.length} posts.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
