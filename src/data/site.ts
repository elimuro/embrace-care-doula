export const site = {
  name: "Embrace Care Doula",
  tagline: "Embracing and supporting the end of life journey",
  description: "Embracing and supporting the end of life journey",
  ogImage: "/images/og-default.jpg",
  phoneDisplay: "604-351-6306",
  phoneHref: "tel:+16043516306",
  facebook: "https://www.facebook.com/embracecaredoula/",
  eolda: "https://endoflifedoulaassociation.org/",
  ddnbc: "https://ddnbc.com/",
  studio: "https://www.muro.studio/",
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/client-fees", label: "Client Fees" },
  { href: "/articles", label: "Articles" },
  { href: "/contact", label: "Reach Me" },
] as const;

export const footerNav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/client-fees", label: "Client fees" },
  { href: "/contact", label: "Reach me" },
] as const;

export const articles = [
  {
    slug: "is-a-death-doula-right-for-you",
    title: "Is a Death Doula right for you?",
    heroTitle: "Is a Death Doula Right For You?",
    description:
      "A Death Doula is a non-medical person trained to care for someone holistically (physically, emotionally and spiritually) at the end of life...",
    image: "/images/sunrise.jpg",
    excerpt:
      "A Death Doula is a non-medical person trained to care for someone holistically (physically, emotionally and spiritually) at the end of life...",
  },
  {
    slug: "advance-care-planning-and-covid-19",
    title: "Advance Care Planning and COVID-19",
    heroTitle: "Advance Care Planning and COVID-19",
    description:
      "This is an important time to take a look at your Advance Care Plans, life insurance policies, get your taxes and your bills in order, and to prepare a Will. This is a huge gift for your family and their future.",
    image: "/images/planning.jpg",
    excerpt:
      "This is an important time to take a look at your Advance Care Plans, life insurance policies, get your taxes and your bills in order, and to prepare a Will. This is a huge gift for your family and their future.",
  },
  {
    slug: "mothers-hands",
    title: "Mothers Hands",
    heroTitle: "Mothers Hands",
    description: "My words to my Mother in Law Dora. Forever a light in our hearts.",
    image: "/images/mothers-hands.jpg",
    excerpt: "My words to my Mother in Law Dora. Forever a light in our hearts.",
  },
] as const;

export type ArticleSlug = (typeof articles)[number]["slug"];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function articleTitle(slug: ArticleSlug): string {
  switch (slug) {
    case "is-a-death-doula-right-for-you":
      return "Is a Death Doula right for you?";
    case "advance-care-planning-and-covid-19":
      return "Advance Care Planning and COVID-19";
    case "mothers-hands":
      return "Mothers Hands";
    default: {
      const exhaustive: never = slug;
      return exhaustive;
    }
  }
}

export function getArticleNeighbors(slug: string) {
  const index = articles.findIndex((article) => article.slug === slug);
  if (index < 0) {
    return { previous: undefined, next: undefined };
  }
  return {
    previous: index > 0 ? articles[index - 1] : undefined,
    next: index < articles.length - 1 ? articles[index + 1] : undefined,
  };
}
