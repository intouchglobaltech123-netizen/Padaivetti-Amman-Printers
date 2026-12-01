/**
 * Blog articles. Add a new object to `posts` to publish another article —
 * it appears on /blog and gets its own page at /blog/<slug>.
 */
export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string; // ISO date
  readMinutes: number;
  image: { src: string; alt: string };
  sections: { heading?: string; paragraphs: string[]; list?: string[] }[];
};

export const posts: Post[] = [
  {
    slug: "offset-vs-digital-printing",
    title: "Offset vs Digital Printing: Which Is Right for Your Order?",
    excerpt:
      "Both methods give sharp, professional results. The right choice depends on quantity, colours, paper and how soon you need the job.",
    category: "Printing Guide",
    date: "2026-11-20",
    readMinutes: 4,
    image: { src: "/images/work-offset.jpg", alt: "Freshly printed sheets coming off an offset press" },
    sections: [
      {
        paragraphs: [
          "When you place a printing order, one of the first questions is whether it should run on an offset press or a digital machine. Both produce professional results — the difference is in how they work and what they are best at.",
        ],
      },
      {
        heading: "How offset printing works",
        paragraphs: [
          "Offset printing transfers ink from metal plates to a rubber blanket and then onto paper. Plates take time to prepare, but once the press is running it prints very quickly and very consistently.",
        ],
        list: [
          "Lowest cost per piece on larger quantities",
          "Excellent colour accuracy, including special brand colours",
          "Works with a wide range of papers and card stocks",
        ],
      },
      {
        heading: "How digital printing works",
        paragraphs: [
          "Digital printing sends your file straight to the machine — no plates are needed. That makes it ideal for small runs, quick turnarounds and jobs where each copy is slightly different, such as names or numbering.",
        ],
        list: [
          "Economical for short runs",
          "Fast setup for urgent jobs",
          "Variable data such as names, numbers or QR codes",
        ],
      },
      {
        heading: "A simple rule of thumb",
        paragraphs: [
          "Choose offset for large quantities, consistent brand colours and repeat stationery like letterheads or bill books. Choose digital for small quantities, samples or personalised pieces. If you're unsure, share your requirement with us and we'll recommend the most practical option for your budget and deadline.",
        ],
      },
    ],
  },
  {
    slug: "choosing-paper-for-business-cards",
    title: "How to Choose the Right Paper and Finish for Business Cards",
    excerpt:
      "Your visiting card is often the first thing people hold from your brand. Paper thickness and finish change how it looks and feels.",
    category: "Business Cards",
    date: "2026-11-12",
    readMinutes: 3,
    image: { src: "/images/work-cards.jpg", alt: "Stack of premium printed business cards" },
    sections: [
      {
        paragraphs: [
          "A business card is small, but it carries a lot of weight. A thin, flimsy card can undo a great design, while the right paper and finish make a card feel premium in the hand.",
        ],
      },
      {
        heading: "Pick a comfortable thickness",
        paragraphs: [
          "Paper weight is measured in GSM — the higher the number, the thicker the card. Very light cards bend easily; heavier boards feel sturdy and professional. Ask to see samples so you can feel the difference before you order.",
        ],
      },
      {
        heading: "Choose a finish",
        paragraphs: ["The finish changes both the look and the durability of your card."],
        list: [
          "Matte lamination — soft, elegant and easy to read",
          "Gloss lamination — bright colours with a shiny surface",
          "Uncoated — natural feel, easy to write on",
          "Special touches — foil, spot UV or embossing for a standout card",
        ],
      },
      {
        heading: "Keep the design print-ready",
        paragraphs: [
          "Leave enough space around the edges so nothing important gets trimmed, use high-resolution logos, and check phone numbers and email addresses twice. We share a proof before printing so you can confirm every detail.",
        ],
      },
    ],
  },
  {
    slug: "planning-corporate-diaries",
    title: "Planning Customized Corporate Diaries for the New Year",
    excerpt:
      "Branded diaries are one of the most useful corporate gifts. A little planning on size, cover and inner pages makes them truly yours.",
    category: "Diaries & Gifts",
    date: "2026-11-05",
    readMinutes: 4,
    image: { src: "/images/work-diaries.jpg", alt: "Navy leather corporate diaries with gold details" },
    sections: [
      {
        paragraphs: [
          "Customized diaries get used every day, which keeps your brand in front of clients and teams all year. Planning early gives you more choice and avoids the year-end rush.",
        ],
      },
      {
        heading: "Decide the essentials",
        list: [
          "Quantity — for staff, clients and dealers",
          "Size — pocket, A5 or executive",
          "Layout — dated pages, undated pages or planner format",
          "Cover — leatherette, hard-bound or printed cover with your logo",
        ],
        paragraphs: [],
      },
      {
        heading: "Make the inner pages work for you",
        paragraphs: [
          "Add your company profile, product pages, contact directory or holiday list to the first pages. It turns a simple diary into a useful reference that people keep on their desk.",
        ],
      },
      {
        heading: "Pair it with a gift set",
        paragraphs: [
          "Diaries can be packed with a pen, keychain or mug in a branded box for a complete corporate gift. Tell us your budget per piece and we'll suggest combinations that fit.",
        ],
      },
    ],
  },
  {
    slug: "preparing-print-ready-files",
    title: "5 Tips for Sending Print-Ready Design Files",
    excerpt:
      "Correct files mean faster approvals and fewer surprises. These simple checks help your job go straight to print.",
    category: "Design Tips",
    date: "2026-10-28",
    readMinutes: 3,
    image: { src: "/images/work-stationery.jpg", alt: "Corporate stationery set with letterhead and envelopes" },
    sections: [
      {
        paragraphs: [
          "A well-prepared file saves time for everyone. Before you send artwork for printing, run through these quick checks.",
        ],
      },
      {
        heading: "The checklist",
        paragraphs: [],
        list: [
          "Use high-resolution images and logos so nothing looks blurry",
          "Design in CMYK colours, since printers use cyan, magenta, yellow and black inks",
          "Add bleed — extend backgrounds slightly past the trim line",
          "Keep text and logos away from the edges",
          "Send a PDF with fonts embedded, or convert text to outlines",
        ],
      },
      {
        heading: "Not sure? Send it anyway",
        paragraphs: [
          "If you only have a rough idea, a photo or an old printed sample, that's fine too. Share what you have on WhatsApp or the enquiry form and we'll help you get it ready for print.",
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
