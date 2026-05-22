export const site = {
  name: "Nabil Ahsan",
  title: "Nabil Ahsan - Product Designer",
  description:
    "I love designing and building products that delight people like you and me",
  email: "nabilahsan95@gmail.com",
  logo: {
    dark: "https://cdn.prod.website-files.com/606216181787c732e0b9593e/66ccad57ea7904175a1f38b2_nabilahsan_logo_black.svg",
    green: "https://cdn.prod.website-files.com/606216181787c732e0b9593e/6454f6c7731f7051b2a7a899_nabilahsan_logo_green.svg",
  },
} as const;

export const navLinks = [{ label: "About", href: "/about" }] as const;

export const hero = {
  greeting: "Hey there!",
  headline: "I'm Nabil and I design software.",
  bio: `I've shaped product strategy and driven growth at eight ventures across B2B and B2C, guiding products from initial concept to market success.

Currently, I design software at a publicly traded E&P company that supports exploration, drilling, production, and operational workflows in upstream oil and gas.`,
} as const;

export const about = {
  title: "About Me | Nabil Ahsan - Product Designer",
  headline: "Nabil Ahsan. Software Designer.",
  intro: [
    "I've helped eight early-stage startups turn their ideas into successful products. Design is at my core, but building great products is my playground.",
    "When you work with me, you get someone who will roll up their sleeves and help build your company, not just your product. I've done this before, I know what works, and I'm ready to do it again.",
  ],
  speaking: {
    image:
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/673a185dd2d3bd0a468cd18b_IMG-20241108-WA0022.jpg",
    caption: "Speaking at",
    event: "Side Project Society",
    eventUrl:
      "https://www.linkedin.com/posts/danyalmahmud_we-closed-out-the-last-side-project-society-ugcPost-7260769892239355904-EUmT?utm_source=share&utm_medium=member_desktop",
    suffix: "about my startup, Halal Diner's Club",
  },
  personal: {
    heading: "When I am not designing...",
    body: "I love to travel to different countries with my wife and explore new cultures and cuisines. I speak at events about my work and the projects I am working on. I also like to be involved in as many events as possible that helps me meet new and talented people and improve my skills",
    images: [
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/673a1ae22dd4689bf757aaa3_IMG20220811113247.jpg",
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/673a1db0b054cdcdc83d165a_IMG20240504082044.jpg",
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/673a1850b28a4d3505d11cb7_94d04497c331d166756984b40572fe763c0690c2.jpg",
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/673a1882b28a4d3505d1482c_GL3cmTEWAAEQr9R.jpeg",
      "https://cdn.prod.website-files.com/606216181787c732e0b9593e/673a18c64f77846940566b40_WhatsApp%20Image%202024-08-23%20at%2012.15.31_7168b6cf.jpg",
    ],
  },
  experience: [
    {
      title: "Design Strategist",
      company: "Reinforce Lab",
      companyUrl: "https://reinforcelab.com/",
      dates: "January 2023 - September 2024",
      description:
        "Reinforce Lab is a marketing agency where I led creative strategy for their design and development departments. I also helped secure leads for their services and grow the company.",
    },
    {
      title: "Product Designer",
      company: "Bohemian Innovation",
      companyUrl: "https://bohemian.cc/",
      dates: "February 2021 - December 2022",
      description:
        "During my time at Bohemian Innovation, a venture studio, I worked with numerous tech startups in different industries, helping them bring their ideas from nothing, all the way to launch. I did this through designing the apps and working with leadership on the strategy and business model.",
    },
    {
      title: "Product Designer",
      company: "Fractal Grid",
      dates: "October 2019 - Present",
      description:
        "Fractal Grid is my own design studio. I work directly with startups and founders on design and strategy, using my years of experience to help them bring their ideas to life.",
    },
    {
      title: "Product Design Intern",
      company: "HCSS",
      companyUrl: "https://www.hcss.com/",
      dates: "February 2019 - July 2019",
      description:
        "At HCSS, I led the redesign for an enterprise iPad app that helped construction workers at job sites across the US maintain their heavy machinery and log their work hours.",
    },
    {
      title: "Founding Product Designer",
      company: "Shoot Technologies",
      dates: "April 2018 - May 2019",
      description:
        "At my first startup, Shoot, I designed and built a photographer booking platform in 3 months from the ground up, resulting in 40+ bookings and $3500 in revenue. We were a team of 3 college students specializing in design, development, sales, and marketing.",
    },
  ],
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
      "Nabil shapes the visual language of the products we build.",
    body: `Nabil shapes the visual language of the products we build. His work ensures that every interface feels considered, coherent, and aligned with the humans using it. He brings a sharp design sensibility and a collaborative approach that keeps aesthetics and usability in lockstep.

What makes Nabil's work stand out is the way he pairs exceptional visual taste with deep product intuition. He does not approach design as surface-level aesthetics; he thinks in systems, interaction patterns, user behavior, hierarchy, conversion, and the subtle moments that make a product feel effortless.

His work has that rare combination of polish and purpose. Every layout, flow, and detail feels intentional, from the macro-level product architecture down to the micro-interactions, visual rhythm, and information density. Nabil has a strong instinct for creating experiences that feel premium, intuitive, and commercially sharp without becoming overdesigned.`,
    name: "Samad Ahmed",
    role: "Founder at",
    company: "Chamoy Labs",
    companyUrl: "https://chamoylabs.com/",
    image: "/images/testimonials/samad-ahmed.png",
  },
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
