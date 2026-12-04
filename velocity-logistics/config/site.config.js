/**
 * Velocity Logistics Group — website configuration.
 * Contact details and operating claims are intentionally left blank until confirmed.
 */
module.exports = {
  business: {
    name: "Velocity Logistics Group",
    legalName: "",
    industry: "Transport and logistics",
    tagline: "Move business forward.",
    shortDescription: "Road freight and business logistics, planned around your cargo and delivery requirements.",
    foundedYear: null,
    schemaType: "MovingCompany",
    priceRange: null,
    areaServed: [],
    logo: {
      type: "image+name",
      src: "assets/img/velocity-mark.svg",
      srcOnDark: "",
      alt: "Velocity Logistics Group logo",
      width: 46,
      height: 46,
      mark: "V",
    },
  },

  site: {
    url: "https://velocity-logistics-group.vercel.app",
    language: "en",
    locale: "en_ZA",
    indexable: false,
    outputDir: "dist",
    ogImage: "assets/img/og-default.png",
    titleSeparator: " | ",
  },

  theme: {
    colors: {
      primary: "#1457D9",
      primaryDark: "#1044AD",
      onPrimary: "#ffffff",
      accent: "#9BC2FF",
      ink: "#101D32",
      muted: "#607087",
      line: "#D8E1ED",
      surface: "#EDF3FA",
      background: "#F7FAFE",
    },
    fonts: {
      heading: '"Manrope", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
      body: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif',
      googleFontsUrl: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@500;600;700;800&display=swap",
    },
    radius: "0px",
  },

  contact: {
    email: "",
    phone: "",
    phoneHref: "",
    whatsapp: "",
    whatsappMessage: "Hello, I would like to enquire about your transport and logistics services.",
    whatsappFloating: false,
    address: {
      street: "",
      locality: "",
      region: "",
      postalCode: "",
      country: "ZA",
      countryName: "South Africa",
    },
    mapEmbedUrl: "",
    mapLink: "",
    hours: [],
    social: [],
  },

  topBar: { enabled: false, message: "", showHours: false, showEmail: false },

  nav: {
    items: [
      { page: "home", label: "Home" },
      { page: "about", label: "About" },
      { page: "services", label: "Services" },
      { page: "contact", label: "Contact" },
    ],
    cta: { label: "Request a quote", page: "contact", query: "?enquiry=quote" },
  },

  footer: {
    blurb: "Transport and logistics support built around the needs of your business.",
    columns: ["explore", "contact"],
    legal: "All rights reserved.",
    extraLinks: [],
    credit: { enabled: true, text: "Website by", name: "Flowline Studio", url: "https://flowlinestudio.co.za" },
  },

  form: {
    endpoint: "/api/contact",
    enquiryTypes: ["Request a quote", "Road freight enquiry", "General enquiry", "Something else"],
    quoteType: "Request a quote",
    messages: {
      success: "Thank you. Your enquiry has been sent and the team will be in touch.",
      error: "Your message could not be sent. Please try again or use the contact details shown on this page.",
      notConnected: "Online enquiries are not connected yet. Please contact the business directly.",
    },
    privacyNote: "Your details will only be used to respond to your enquiry.",
  },

  catalogue: {
    itemLabel: "service",
    itemLabelPlural: "services",
    items: [
      {
        id: "road-freight",
        icon: "layers",
        name: "Road Freight",
        summary: "Road transport options for business-to-business cargo movements.",
        description: "Discuss your cargo, collection and delivery requirements with the team. Service availability, routes, load types and schedules can be confirmed when you request a quote.",
        benefits: ["Transport requirements discussed upfront", "Collection and delivery details confirmed before booking", "Quote based on your specific load and route"],
        price: null,
        cta: "Enquire about road freight",
        featured: true,
        image: { src: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1400&q=85", alt: "Heavy goods truck travelling on a road", width: 1400, height: 1000 },
      },
      {
        id: "long-distance",
        icon: "arrow",
        name: "Long-Distance Transport",
        summary: "Plan longer-haul transport around your delivery requirements.",
        description: "Share your origin, destination, cargo details and preferred timing. The team can review the route and confirm whether the movement can be accommodated.",
        benefits: ["Route and timing considered together", "Cargo details reviewed before quoting", "Clear communication around the movement"],
        price: null,
        cta: "Enquire about long-distance transport",
        featured: true,
        image: { src: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=85", alt: "Commercial truck on an open highway", width: 1400, height: 1000 },
      },
      {
        id: "business-logistics",
        icon: "building",
        name: "Business Logistics",
        summary: "Transport planning for businesses with ongoing movement needs.",
        description: "Talk through your regular or once-off transport requirements. Share the type of goods, frequency, routes and delivery expectations so the right arrangement can be discussed.",
        benefits: ["Once-off and recurring requirements can be discussed", "Your delivery needs guide the enquiry", "A tailored quote can be requested"],
        price: null,
        cta: "Discuss your logistics needs",
        featured: true,
        image: { src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85", alt: "Organised warehouse and logistics storage", width: 1400, height: 1000 },
      },
      {
        id: "dedicated-transport",
        icon: "wrench",
        name: "Dedicated Transport Solutions",
        summary: "Discuss a transport arrangement shaped around your operation.",
        description: "For businesses with specific transport requirements, provide the load information, route, frequency and service expectations. The team can assess the request and advise on the available options.",
        benefits: ["Requirements-led planning", "Scope agreed before work begins", "Quote based on the requested arrangement"],
        price: null,
        cta: "Discuss a transport solution",
        featured: false,
        image: { src: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?auto=format&fit=crop&w=1400&q=85", alt: "Freight distribution and loading operation", width: 1400, height: 1000 },
      },
    ],
    pricing: { heading: "Request a tailored quote", intro: "Pricing depends on the cargo, route, distance and service requirements. Send the details for a quote.", tiers: [] },
  },

  pages: {
    home: {
      slug: "",
      seo: {
        title: "Velocity Logistics Group | Transport Solutions",
        description: "Explore transport and logistics support from Velocity Logistics Group. Share your cargo, route and delivery requirements to request a tailored quote.",
        keywords: ["transport services", "road freight", "logistics solutions", "business transport"],
      },
      sections: [
        {
          type: "hero",
          eyebrow: "VELOCITY LOGISTICS GROUP",
          headline: "Moving business forward.",
          text: "Transport and logistics support shaped around your cargo, routes and delivery requirements.",
          primaryCta: { label: "Request a quote", page: "contact", query: "?enquiry=quote" },
          secondaryCta: { label: "Explore services", page: "services" },
          highlights: ["Business-focused transport enquiries", "Clear communication from enquiry to delivery", "Quotes based on your requirements"],
          image: { src: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1800&q=90", alt: "Modern heavy goods truck on a highway", width: 1800, height: 1300 },
        },
        {
          type: "sceneStory",
          eyebrow: "BEYOND THE ROAD",
          heading: "Every movement connects to a bigger picture.",
          text: "From the journey on the road to the activity at the yard, logistics is about keeping every part of a movement connected.",
        },
        {
          type: "intro",
          eyebrow: "THE VELOCITY APPROACH",
          heading: "Logistics that keeps your business moving.",
          paragraphs: [
            "Every transport requirement is different. The cargo, route, timing and delivery expectations all matter when planning a movement.",
            "Tell us what you need to move and where it needs to go. We will use those details to understand your enquiry and discuss the next steps.",
          ],
          link: { label: "Get to know us", page: "about" },
          image: { src: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85", alt: "Warehouse logistics and freight handling", width: 1400, height: 1000 },
        },
        {
          type: "catalogue",
          eyebrow: "WHAT WE DO",
          heading: "Transport services",
          intro: "Start with the type of movement you need. We can discuss the details and confirm what is available.",
          featuredOnly: true,
          link: { label: "View all services", page: "services" },
        },
        {
          type: "features",
          eyebrow: "A BETTER WAY TO MOVE",
          heading: "A practical approach to every load.",
          intro: "The right transport arrangement starts with understanding the job properly.",
          items: [
            { icon: "check", title: "Requirements first", text: "Cargo, route and delivery expectations are considered before a quote is prepared." },
            { icon: "user", title: "Direct communication", text: "Share the details of your movement and discuss the requirements with the team." },
            { icon: "clock", title: "Planning matters", text: "Collection and delivery expectations are part of the conversation from the start." },
            { icon: "shield", title: "Clarity at every step", text: "Confirm the scope and arrangements before proceeding with a transport request." },
          ],
        },
        {
          type: "cta",
          heading: "Have cargo that needs to move?",
          text: "Send your route, load details and preferred timing to start a transport enquiry.",
          primaryCta: { label: "Request a quote", page: "contact", query: "?enquiry=quote" },
          secondaryCta: { label: "View services", page: "services" },
        },
      ],
    },

    about: {
      slug: "about",
      seo: {
        title: "About Velocity Logistics Group",
        description: "Learn about Velocity Logistics Group and its approach to business transport enquiries, logistics planning and moving goods.",
        keywords: ["about Velocity Logistics", "logistics group", "transport company"],
      },
      sections: [
        {
          type: "pageHeader",
          eyebrow: "ABOUT VELOCITY",
          heading: "Built around the movement of business.",
          text: "Clear transport planning starts with understanding the cargo, the route and the delivery.",
        },
        {
          type: "story",
          heading: "A clear approach to transport.",
          paragraphs: [
            "Velocity Logistics Group focuses on the movement of goods and the practical details behind each transport requirement.",
            "From once-off freight enquiries to ongoing business transport needs, every request starts with a clear understanding of the load, route and timing.",
          ],
          image: { src: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1400&q=85", alt: "Freight truck travelling along a road", width: 1400, height: 1000 },
        },
        {
          type: "missionVision",
          mission: { heading: "Our mission", text: "Understand each customer's transport requirements and work towards a clear, practical solution." },
          vision: { heading: "Our vision", text: "Build long-term business relationships through dependable communication and well-planned transport." },
        },
        {
          type: "values",
          eyebrow: "OUR PRINCIPLES",
          heading: "The standards behind every enquiry.",
          items: [
            { title: "Clarity", text: "Set out the load, route, timing and scope before confirming a job." },
            { title: "Communication", text: "Keep the details of each transport request clear and understood." },
            { title: "Planning", text: "Consider the practical requirements behind every movement." },
            { title: "Accountability", text: "Be clear about what has been discussed and agreed." },
          ],
        },
        {
          type: "cta",
          heading: "Let's discuss your transport requirements.",
          text: "Tell us what you need moved and where it needs to go.",
          primaryCta: { label: "Contact Velocity", page: "contact" },
        },
      ],
    },

    services: {
      slug: "services",
      seo: {
        title: "Transport Services | Velocity Logistics Group",
        description: "Review road freight, long-distance transport and business logistics enquiry options from Velocity Logistics Group.",
        keywords: ["road freight services", "long-distance transport", "business logistics"],
      },
      sections: [
        {
          type: "pageHeader",
          eyebrow: "OUR SERVICES",
          heading: "The right transport starts with the details.",
          text: "Explore the types of transport enquiries you can discuss with Velocity Logistics Group.",
        },
        { type: "catalogueDetail" },
        {
          type: "process",
          eyebrow: "HOW TO GET STARTED",
          heading: "A straightforward enquiry process.",
          intro: "Give the team the information needed to understand your transport request.",
          items: [
            { title: "Share your requirements", text: "Tell us what needs to move, including the type of cargo and any handling considerations." },
            { title: "Provide the route", text: "Include the collection point, destination and preferred timing." },
            { title: "Review the details", text: "The request can be assessed and any missing information clarified." },
            { title: "Confirm the arrangement", text: "Proceed once the service scope, quote and arrangements have been agreed." },
          ],
        },
        { type: "pricing" },
        {
          type: "faq",
          eyebrow: "BEFORE YOU ENQUIRE",
          heading: "Common transport questions.",
          sample: false,
          items: [
            { q: "What information should I include in a quote request?", a: "Include the cargo type, approximate dimensions or weight, collection and delivery locations, and preferred dates." },
            { q: "Can I enquire about regular transport?", a: "Yes. Include how often the transport is needed, the route and any recurring requirements so the request can be assessed." },
            { q: "Are prices listed online?", a: "No fixed prices are listed. A quote should be based on the cargo, route, distance and requested service." },
            { q: "How do I get started?", a: "Use the contact form to send your requirements and the team can follow up about the enquiry." },
          ],
        },
        {
          type: "cta",
          heading: "Need a transport quote?",
          text: "Send through the details of your load and route.",
          primaryCta: { label: "Request a quote", page: "contact", query: "?enquiry=quote" },
        },
      ],
    },

    contact: {
      slug: "contact",
      seo: {
        title: "Contact Velocity Logistics Group",
        description: "Contact Velocity Logistics Group with your cargo details, collection and delivery locations, and transport requirements.",
        keywords: ["contact Velocity Logistics", "transport quote", "logistics enquiry"],
      },
      sections: [
        {
          type: "pageHeader",
          eyebrow: "CONTACT",
          heading: "Let's get your enquiry moving.",
          text: "Share the cargo, route and timing details so your transport request can be reviewed.",
        },
        { type: "contactMain" },
      ],
    },
  },
};
