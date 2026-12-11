import { EXTERNAL_LINKS, SITE_NAME, SITE_URL } from "./siteConfig";

type BookFormat = "paperback" | "ebook" | "audiobook";
type ReaderLink = {
  rel: "purchase" | "sample" | "read-online" | "newsletter-welcome" | "announcement" | "library-catalog";
  access: "public" | "retailer" | "newsletter-signup";
  url: string;
  market?: string;
  editionId?: string;
};
type Edition = {
  id: string;
  format: BookFormat;
  isbn?: string;
  identifiers?: { scheme: "ASIN" | "Apple Books"; value: string; market?: string }[];
  narrators?: string[];
  duration?: string;
};
type Work = {
  id: string;
  title: string;
  kind: "Book" | "ShortStory";
  status: "available" | "forthcoming";
  canonicalUrl: string;
  genre?: string[];
  description?: string;
  series?: { id: string; position?: number };
  relatedWorks?: { rel: "prequel-to"; workId: string }[];
  editions: Edition[];
  readerLinks: ReaderLink[];
};

const books = `${SITE_URL}/books`;
const vault = `${SITE_URL}/vault`;
const author = { id: `${SITE_URL}/#person`, name: SITE_NAME };
const memoirSeries = `${books}#healing-our-wounded-angels`;
const resonaSeries = `${books}#the-resona-accords`;
const technoquatics = `${books}#technoquatics`;
const woundedAudio = `${books}#wounded-angels-audiobook`;
const woundedEbook = `${books}#wounded-angels-ebook`;
const woundedSecondPaperback = `${books}#wounded-angels-paperback-2`;
const solarianEbook = `${books}#the-solarian-deep-ebook`;
const childAnnouncement = "https://innerchildjournal.substack.com/p/hello-hello-my-dear-reader-writing";
const vibrantAnnouncement = `${SITE_URL}/llms-full.txt`;

const works: Work[] = [
  {
    id: `${books}#wounded-angels`,
    title: "Wounded Angels",
    kind: "Book",
    status: "available",
    canonicalUrl: `${books}/#wounded-angels`,
    genre: ["Memoir", "Nonfiction"],
    description: "In this raw, unfolding transformation, David introduces the many facets of himself—those inner child figures suppressed for years—and how they healed each other in real-time. This is the truth behind the fiction.",
    series: { id: memoirSeries },
    editions: [
      { id: `${books}#wounded-angels-paperback`, format: "paperback", isbn: "9798266454729" },
      { id: woundedSecondPaperback, format: "paperback", isbn: "9798235625129", identifiers: [{ scheme: "ASIN", value: "B0H5798DY9" }] },
      { id: woundedEbook, format: "ebook", identifiers: [{ scheme: "ASIN", value: "B0DW7MWPLF" }] },
      {
        id: woundedAudio,
        format: "audiobook",
        narrators: ["David Deane Haskell", "Dinny Yellowwithin"],
        duration: "PT5H23M",
        identifiers: [
          { scheme: "Apple Books", value: "6809852816", market: "US" },
          { scheme: "ASIN", value: "B0HHSK1GX8", market: "GB" },
          { scheme: "ASIN", value: "B0HHSGZB1D", market: "DE" },
        ],
      },
    ],
    readerLinks: [
      { rel: "purchase", access: "retailer", url: EXTERNAL_LINKS.woundedAngels },
      { rel: "purchase", access: "retailer", url: "https://www.amazon.com/dp/B0H5798DY9", editionId: woundedSecondPaperback },
      { rel: "purchase", access: "retailer", url: EXTERNAL_LINKS.woundedAngelsAppleAudio, market: "US", editionId: woundedAudio },
      { rel: "purchase", access: "retailer", url: "https://www.audible.co.uk/pd/Wounded-Angels-Audiobook/B0HHSK1GX8", market: "GB", editionId: woundedAudio },
      { rel: "purchase", access: "retailer", url: "https://www.audible.de/pd/Wounded-Angels-Hoerbuch/B0HHSGZB1D", market: "DE", editionId: woundedAudio },
      { rel: "library-catalog", access: "public", url: "https://www.overdrive.com/media/13276027/wounded-angels" },
      { rel: "sample", access: "public", url: "https://innerchildjournal.substack.com/p/why-do-i-crave-something-so-painful" },
    ],
  },
  {
    id: `${books}#the-solarian-deep`,
    title: "The Solarian Deep",
    kind: "Book",
    status: "available",
    canonicalUrl: `${books}/#the-solarian-deep`,
    genre: ["Science Fiction", "Technothriller"],
    description: "An oceanpunk first-contact story: a hidden underwater civilization, and the friendship and adventure of the people who find it.",
    series: { id: technoquatics, position: 1 },
    editions: [
      { id: `${books}#the-solarian-deep-paperback`, format: "paperback", isbn: "9798258917720" },
      { id: solarianEbook, format: "ebook", identifiers: [{ scheme: "ASIN", value: "B0GPN8DBJS" }] },
    ],
    readerLinks: [
      { rel: "purchase", access: "retailer", url: "https://www.amazon.com/dp/B0GPN8DBJS", editionId: solarianEbook },
      { rel: "sample", access: "public", url: "https://www.buzzsprout.com/2539313/episodes/19618582?t=441" },
    ],
  },
  {
    id: `${vault}#emergence`,
    title: "Emergence",
    kind: "Book",
    status: "available",
    canonicalUrl: `${vault}/#emergence`,
    genre: ["Science Fiction"],
    description: "In the gleaming city of Tera-Prime, the future has just been cancelled. Alixs uncovers a 'kill switch' designed to wipe his people from existence. Marked for death, he must run into the shadows of the underground to expose the dangerous truth.",
    editions: [
      { id: `${vault}#emergence-paperback`, format: "paperback", isbn: "9781792191640" },
      { id: `${vault}#emergence-ebook`, format: "ebook" },
    ],
    readerLinks: [
      { rel: "newsletter-welcome", access: "newsletter-signup", url: EXTERNAL_LINKS.emergence },
    ],
  },
  {
    id: `${books}#the-gold-club`,
    title: "The Gold Club",
    kind: "Book",
    status: "available",
    canonicalUrl: `${books}/#the-gold-club`,
    genre: ["Techno-Thriller", "Satire"],
    description: "He found a loophole in the world's biggest corporate wallet. Now they want their change. Buried in the Sahara warehouse, Ted starts a multimillion-dollar shadow operation right under the nose of management.",
    editions: [
      { id: `${books}#the-gold-club-paperback`, format: "paperback", isbn: "9781518832031" },
      { id: `${books}#the-gold-club-ebook`, format: "ebook", identifiers: [{ scheme: "ASIN", value: "B014XQH6M6" }] },
    ],
    readerLinks: [
      { rel: "purchase", access: "retailer", url: EXTERNAL_LINKS.goldClub, editionId: `${books}#the-gold-club-ebook` },
      { rel: "purchase", access: "retailer", url: "https://www.amazon.com/dp/1518832032", editionId: `${books}#the-gold-club-paperback` },
    ],
  },
  {
    id: `${books}#dark-alignment`,
    title: "Dark Alignment",
    kind: "Book",
    status: "available",
    canonicalUrl: `${books}/#dark-alignment`,
    genre: ["Technothriller"],
    description: "They erased his research. Then they erased him. Dean Eckert found a ghost in the atmospheric data—an anomaly that defies physics. Now he has to solve the most dangerous equation in history before the sky falls.",
    editions: [
      { id: `${books}#dark-alignment-paperback`, format: "paperback", isbn: "9781986407694" },
      { id: `${books}#dark-alignment-ebook`, format: "ebook", identifiers: [{ scheme: "ASIN", value: "B07B6XCDMM" }] },
    ],
    readerLinks: [
      { rel: "purchase", access: "retailer", url: EXTERNAL_LINKS.darkAlignment, editionId: `${books}#dark-alignment-ebook` },
      { rel: "purchase", access: "retailer", url: "https://www.amazon.com/dp/1986407691", editionId: `${books}#dark-alignment-paperback` },
    ],
  },
  {
    id: `${books}#too-much-information`,
    title: "Too Much Information",
    kind: "Book",
    status: "available",
    canonicalUrl: `${books}/#too-much-information`,
    genre: ["Technothriller"],
    description: "SecureSystems isn't just scanning for weapons. They're harvesting lives. Rob Folsom thought he was filing a simple lawsuit. Instead, he uncovered a data harvest that makes Big Brother look like an amateur.",
    editions: [
      { id: `${books}#too-much-information-paperback`, format: "paperback", isbn: "9781517788322" },
      { id: `${books}#too-much-information-ebook`, format: "ebook", identifiers: [{ scheme: "ASIN", value: "B00DV6A8UC" }] },
    ],
    readerLinks: [
      { rel: "purchase", access: "retailer", url: EXTERNAL_LINKS.tooMuchInformation, editionId: `${books}#too-much-information-ebook` },
      { rel: "purchase", access: "retailer", url: "https://www.amazon.com/dp/1517788323", editionId: `${books}#too-much-information-paperback` },
    ],
  },
  {
    id: `${vault}#tommytune`,
    title: "Tommytune",
    kind: "ShortStory",
    status: "available",
    canonicalUrl: `${vault}/#tommytune`,
    genre: ["Short Story", "Science Fiction"],
    relatedWorks: [{ rel: "prequel-to", workId: `${books}#the-vibrants` }],
    editions: [],
    readerLinks: [
      { rel: "read-online", access: "public", url: "https://dl.bookfunnel.com/w22icdykd9" },
      { rel: "newsletter-welcome", access: "newsletter-signup", url: EXTERNAL_LINKS.freeFiction },
    ],
  },
  {
    id: `${books}#what-the-child-knows`,
    title: "What the Child Knows",
    kind: "Book",
    status: "forthcoming",
    canonicalUrl: childAnnouncement,
    series: { id: memoirSeries },
    editions: [],
    readerLinks: [{ rel: "announcement", access: "public", url: childAnnouncement }],
  },
  {
    id: `${books}#the-vibrants`,
    title: "The Vibrants",
    kind: "Book",
    status: "forthcoming",
    canonicalUrl: vibrantAnnouncement,
    series: { id: resonaSeries, position: 1 },
    editions: [],
    readerLinks: [{ rel: "announcement", access: "public", url: vibrantAnnouncement }],
  },
];

const series = [
  { id: memoirSeries, name: "Healing Our Wounded Angels" },
  { id: resonaSeries, name: "The Resona Accords" },
  { id: technoquatics, name: "Technoquatics" },
].map((entry) => ({
  ...entry,
  members: works.filter((work) => work.series?.id === entry.id).map((work) => ({
    workId: work.id,
    ...(work.series?.position ? { position: work.series.position } : {}),
  })),
}));

export const bookCatalog = { schemaVersion: 1, inLanguage: "en", author, series, works };

const formats = {
  paperback: "https://schema.org/Paperback",
  ebook: "https://schema.org/EBook",
  audiobook: "https://schema.org/AudiobookFormat",
};

export const workNodes = works.map((work) => ({
  "@type": work.kind,
  "@id": work.id,
  name: work.title,
  url: work.canonicalUrl,
  author: { "@id": author.id },
  inLanguage: bookCatalog.inLanguage,
  ...(work.genre ? { genre: work.genre } : {}),
  ...(work.description ? { description: work.description } : {}),
  ...(work.readerLinks.some((link) => link.rel === "read-online" && link.access === "public") ? { isAccessibleForFree: true } : {}),
  ...(work.series ? { isPartOf: { "@id": work.series.id } } : {}),
  ...(work.editions.length ? { workExample: work.editions.map((edition) => ({ "@id": edition.id })) } : {}),
}));

export const seriesNodes = series.map((entry) => ({
  "@type": "BookSeries",
  "@id": entry.id,
  name: entry.name,
  hasPart: entry.members.map(({ workId }) => ({ "@id": workId })),
}));

export const editionNodes = works.flatMap((work) => work.editions.map((edition) => {
  const purchase = work.readerLinks.find((link) => link.rel === "purchase" && link.editionId === edition.id);

  return {
    "@type": edition.format === "audiobook" ? "Audiobook" : "Book",
    "@id": edition.id,
    name: work.title,
    author: { "@id": author.id },
    inLanguage: bookCatalog.inLanguage,
    exampleOfWork: { "@id": work.id },
    bookFormat: formats[edition.format],
    ...(edition.isbn ? { isbn: edition.isbn } : {}),
    ...(edition.identifiers ? {
      identifier: edition.identifiers.map(({ scheme, value, market }) => ({
        "@type": "PropertyValue",
        propertyID: market ? `${scheme} (${market})` : scheme,
        value,
      })),
    } : {}),
    ...(edition.duration ? { duration: edition.duration } : {}),
    ...(edition.narrators ? {
      readBy: edition.narrators.map((name) => name === author.name
        ? { "@id": author.id }
        : { "@type": "Person", name }),
    } : {}),
    ...(purchase ? { url: purchase.url } : {}),
  };
}));
