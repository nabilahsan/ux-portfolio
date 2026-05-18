export const site = {
  name: "Nabil Ahsan",
  title: "Nabil Ahsan - Product Designer",
  description:
    "I love designing and building products that delight people like you and me",
  location: "Houston, TX",
  logo: {
    dark: "https://cdn.prod.website-files.com/606216181787c732e0b9593e/66ccad57ea7904175a1f38b2_nabilahsan_logo_black.svg",
    green: "https://cdn.prod.website-files.com/606216181787c732e0b9593e/6454f6c7731f7051b2a7a899_nabilahsan_logo_green.svg",
  },
  calendly:
    "https://calendly.com/nabilahsan/free-consultation-with-nabil-ux-design-services",
} as const;

export const navLinks = [
  { label: "Case Studies", href: "#featured" },
  { label: "About", href: "#hero" },
  { label: "Blog", href: "#" },
  { label: "Contact", href: "#contact" },
] as const;

export const footerLinks = {
  main: [
    { label: "Portfolio", href: "#featured" },
    { label: "About", href: "#hero" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#contact" },
  ],
  extra: [
    {
      label: "My Reading List",
      href: "https://nabilahsan.notion.site/76b4f79882744bea8b4e2e21ae4557da?v=aa67225786474977a2e974299d793dab",
      external: true,
    },
    {
      label: "Favorite Tech Events in Houston",
      href: "#",
    },
  ],
} as const;

export const hero = {
  greeting: "Hey there!",
  headline: "I'm Nabil and I design software.",
  bio: `I've shaped product strategy and driven growth at eight ventures across B2B and B2C, guiding products from initial concept to market success.

Currently, I design software at a publicly traded E&P company that supports exploration, drilling, production, and operational workflows in upstream oil and gas.`,
  cta: { connect: "#contact", about: "#hero" },
} as const;

export const featuredCaseStudies = [
  {
    slug: "zabihah",
    name: "Zabihah",
    description:
      "Connecting 50,000+ halal food spots with millions of users seeking restaurants, markets, and prayer spaces worldwide.",
    image:
      "https://cdn.prod.website-files.com/606216181787c755bab95946/688e84ca245ce01af1f22e3d_Zabihah_998shots_so.png",
  },
  {
    slug: "atompay",
    name: "AtomPay",
    description:
      "Revolutionizing Payment Processes for Freelancers and Gig Workers",
    image:
      "https://cdn.prod.website-files.com/606216181787c755bab95946/652973adf2c55ab9355b8d78_AtomPay%20-%20App.jpg",
  },
  {
    slug: "hcss-equipment360",
    name: "HCSS Equipment360",
    description:
      "Enhancing User Experience for Construction Mechanics and Managers",
    image:
      "https://cdn.prod.website-files.com/606216181787c755bab95946/65297369f17aca5ff3515699_E360-WorkOrderSelection_map.jpg",
  },
] as const;

export const otherProjects = [
  {
    name: "Halal Diner's Club",
    description:
      "Building an app to help Muslims discover new halal restaurants and grocery stores near them. Available in 16 cities with over 1600 Halal Restaurants, with new ones being added every week.",
    href: "https://www.halaldiners.club/",
    image:
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/66f739c31b98fc52f01399ef_HDC%20-%20Map%20View%20-%20Desktop.png",
  },
  {
    name: "Fractal Grid",
    description:
      "Product and Web Design studio for pre-seed startups that require MVP designs and product strategy",
    href: "https://fractalgrid.co/",
    image:
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/66f739cda977138422114f2c_FG-Website%20Hero.jpg",
  },
] as const;

export const testimonials = [
  {
    quote:
      "He was a sponge, soaking up everything he could to elevate his design skills",
    body: "When I first met Nabil for his internship interview, he immediately stood out because of his strong interest in user experience design and eagerness to make an impact on our company and products. His enthusiasm was evident in all his projects, and he was a sponge, soaking up everything he could to elevate his design skills.",
    name: "Janmy Saludo",
    role: "UX Developer at",
    company: "HCSS",
    companyUrl: "https://www.hcss.com/",
    image:
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/641565f5d03969cbae70d1ae_Janmy.png",
  },
  {
    quote: "A prolific problem solver and a talented, active listener",
    body: "Nabil used the vast knowledge he's accumulated into frames of reference that enabled the team to move past potential friction points in the design process. his extensive research skills, coupled with his understanding of upcoming trends, provided our team with creative, out-of-this-world wireframes and designs.",
    name: "Joanna Kurylo",
    role: "Founder and CEO at",
    company: "Thruways",
    companyUrl: "https://www.thruways.co/",
    image:
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/641565f55aac65e5fd7250cd_Joanna.png",
  },
  {
    quote: "If I have any future needs, Nabil will be my first call.",
    body: "10 out of 5 stars. Nabil went above and beyond in supporting my idea and vision for a website. He listened to me and what I found important and was able to do everything that I asked and if he didn't know something then he researched ideas and came to the table with great ideas to support my vision. He was also a pleasure to work with... very knowledgeable, cares about his client, and communicates needs well.",
    name: "Austin Wolff",
    role: "Founder at",
    company: "Austin Elevated Ascents",
    companyUrl: "https://www.austinelevatedascents.com/",
    image:
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/6568cdc3e13f2dccdc51943d_austin_blog_image.jpg",
  },
] as const;
