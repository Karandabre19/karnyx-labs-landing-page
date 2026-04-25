export type BlogSection = {
  eyebrow: string;
  heading: string;
  body: string[];
  bullets?: string[];
  takeaway: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  readingTime: string;
  category: string;
  intro: string;
  emotionalHook: string;
  promise: string;
  audiencePain: string;
  conversionPrinciple: string;
  highlights: string[];
  sections: BlogSection[];
  conclusion: string;
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-local-businesses-get-more-leads-online",
    title: "How Local Businesses Get More Leads Online",
    description:
      "A practical breakdown of how local businesses can turn online attention into qualified leads with a connected acquisition system.",
    publishedAt: "2026-04-25",
    readingTime: "5 min read",
    category: "Lead Generation",
    intro:
      "Local businesses do not need random posting, more disconnected tools, or a website that only acts like a brochure. They need a simple system that helps people find them, trust them, and take the next step.",
    emotionalHook:
      "Your buyer is usually not lazy. They are cautious, busy, and quietly asking if you are the safest choice.",
    promise:
      "Build a clear path from local intent to a real conversation without making people chase you.",
    audiencePain:
      "People are searching, comparing, and leaving because the online journey does not make the next step feel obvious or safe.",
    conversionPrinciple:
      "Conversion improves when visibility, proof, contact, and follow-up behave like one connected system.",
    highlights: [
      "Capture intent while the buyer is already looking",
      "Place trust signals beside every major decision point",
      "Use fast follow-up to protect warm demand",
    ],
    sections: [
      {
        eyebrow: "Intent",
        heading: "Start with search intent",
        body: [
          "Most high-quality local leads begin with a clear problem. Someone searches for a clinic, service provider, property option, or business near them because they already have intent.",
          "Your online presence should answer that intent quickly. The page needs to explain what you do, who it is for, why you are credible, and how the visitor can contact you without friction.",
        ],
        bullets: [
          "Clear service pages for each high-intent offer",
          "Location and trust signals placed near decision points",
          "Fast contact paths for calls, forms, WhatsApp, or booking",
        ],
        takeaway:
          "The visitor should feel understood before they feel sold to.",
      },
      {
        eyebrow: "Capture",
        heading: "Turn visits into captured leads",
        body: [
          "Traffic alone is not enough. A business loses leads when visitors arrive, look around, and leave without a clear next action.",
          "Lead capture should be built into the journey. That can be an audit request, appointment booking, WhatsApp conversation, estimate form, or downloadable checklist depending on the business model.",
        ],
        bullets: [
          "Offer one primary action above the fold",
          "Keep secondary contact options visible",
          "Ask only for the information needed to respond well",
        ],
        takeaway:
          "A lead form should feel like help starting, not a hurdle to clear.",
      },
      {
        eyebrow: "Follow-up",
        heading: "Follow up while intent is warm",
        body: [
          "The fastest businesses usually win more conversations. A lead who receives a quick confirmation, useful next step, or reminder is more likely to stay engaged.",
          "That is why the online system should connect the website, CRM, and follow-up logic. Every inquiry should move somewhere visible instead of sitting inside memory or scattered messages.",
        ],
        takeaway:
          "Trust rises when the business responds with speed, context, and calm confidence.",
      },
    ],
    conclusion:
      "More local leads come from a connected path: visibility, trust, capture, follow-up, and conversion. The strongest businesses make that path easy for the buyer and measurable for the team.",
  },
  {
    slug: "why-your-website-isnt-converting",
    title: "Why Your Website Isn’t Converting",
    description:
      "Common reasons a business website fails to convert visitors, and how to rebuild it around trust, clarity, and follow-up.",
    publishedAt: "2026-04-25",
    readingTime: "4 min read",
    category: "Conversion",
    intro:
      "A website can look modern and still fail commercially. Conversion usually breaks when the page does not create trust, explain the offer clearly, or move the visitor into a real follow-up system.",
    emotionalHook:
      "A confused visitor does not usually complain. They just leave and choose the business that made the decision feel easier.",
    promise:
      "Fix the emotional friction that keeps interested visitors from becoming qualified leads.",
    audiencePain:
      "Visitors arrive with a problem, but the page does not lower doubt, show proof, or give them a confident next action.",
    conversionPrinciple:
      "A website converts when it makes the buyer feel clear, safe, and ready to act.",
    highlights: [
      "Make the offer understandable in seconds",
      "Show proof before the visitor has to ask for it",
      "Connect every click to a follow-up process",
    ],
    sections: [
      {
        eyebrow: "Clarity",
        heading: "The offer is not clear enough",
        body: [
          "Visitors should understand the business within seconds. If the headline is vague, the services are buried, or the page speaks in generic claims, people leave before they evaluate the offer.",
          "A strong website makes the value obvious and keeps the next action close to the visitor throughout the page.",
        ],
        bullets: [
          "Lead with the specific result people want",
          "Name the audience you serve",
          "Keep the primary call to action visually consistent",
        ],
        takeaway:
          "Clarity is emotional. People relax when they know exactly what you do and what happens next.",
      },
      {
        eyebrow: "Trust",
        heading: "There is not enough trust",
        body: [
          "People compare businesses silently before they ever contact anyone. They look for proof, clarity, process, outcomes, and signals that the business is real and competent.",
          "Trust should not be pushed to the bottom of the page. It should appear near the moments where the visitor is deciding whether to continue.",
        ],
        bullets: [
          "Specific service explanations",
          "Proof, case previews, or visible results",
          "Founder, team, location, or process signals",
          "Simple answers to common objections",
        ],
        takeaway:
          "Trust should meet the visitor exactly where hesitation appears.",
      },
      {
        eyebrow: "System",
        heading: "No system exists after the click",
        body: [
          "A form submission or WhatsApp click is not the end of the journey. It is the start of a sales process.",
          "If leads are not routed, tagged, followed up, and tracked, the website will keep leaking opportunities even if the design improves.",
        ],
        bullets: [
          "Route new inquiries into one place",
          "Send immediate confirmation or next steps",
          "Track which page, offer, or campaign created the lead",
        ],
        takeaway:
          "The conversion does not stop at the click. The business still has to carry the trust forward.",
      },
    ],
    conclusion:
      "A converting website is not only a design asset. It is the front end of a client acquisition system. Fix the message, build trust, capture the lead, and make follow-up automatic.",
  },
];

export function getAllPosts() {
  return [...blogPosts].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

export function getPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string) {
  return getAllPosts().filter((post) => post.slug !== slug).slice(0, 2);
}

export function formatPostDate(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}
