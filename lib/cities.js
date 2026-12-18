// City landing pages, served at /[slug]/. Copy follows the "Page-wise SEO Content" brief.
// Inline links are written as [anchor](/path/) and rendered by <RichText>.

// Each city gets its own banner and four section photos (workstations, conference,
// executive, school — the order of its H2s), so no two city pages share an image.
// Keywords are the primary + secondary keywords from the brief.
const city = ({ images, ...c }) => ({
  ...c,
  keywords: [`office furniture manufacturer in ${c.name}`, ...["modular office workstation", "conference table", "executive office desk", "school furniture"].map((k) => `${k} manufacturer in ${c.name}`)],
  sections: c.sections.map((s, i) => ({ ...s, image: `/catalogue/${images[i]}.webp` })),
});

export const cities = [
  city({
    slug: "office-furniture-manufacturer-delhi",
    name: "Delhi",
    metaTitle: "Office Furniture Manufacturer in Delhi | Rizak",
    metaDescription:
      "Factory-direct office furniture manufacturer in Delhi: modular workstations, conference tables, executive desks and school furniture from our Mundka unit.",
    h1: "Office Furniture Manufacturer in Delhi",
    banner: "/catalogue/slide-lifestyle-1.webp",
    images: ["lifestyle-1", "y6-b", "exec-1-1", "classroom-02"],
    intro: [
      "Rizak Industries is an office furniture manufacturer in Delhi, and our factory is in Mundka Industrial Area, inside the city. That makes us the nearest option for Delhi offices, banks and schools. You can walk through the factory, see the machines at work, check a finish sample and meet the team before you place an order. Workstations, conference tables, executive desks and school furniture are all made under one roof.",
    ],
    sections: [
      {
        title: "Modular Office Workstation Manufacturer in Delhi",
        text: "Our workstations are built in Delhi, on metal frames we cut, bend and coat ourselves. You can choose from 18 frame families and set up desks for one to eight people, with cable management built in. Since you are close to the factory, a site visit to take measurements, or a quick look at a frame before you approve it, is easy to arrange. See the full range of our [modular workstations](/collections/workstations/).",
      },
      {
        title: "Conference Table Manufacturer in Delhi",
        text: "Bring us the plan of your meeting room and we will suggest a table that fits it. We make boardroom and meeting tables on steel legs, with power and data boxes under the top and laminate finishes that match your interior. Delhi buyers can come to the factory to compare laminates in person. Browse our [conference tables](/collections/conference/).",
      },
      {
        title: "Executive Office Desk Manufacturer in Delhi",
        text: "For leadership cabins we make executive desks, L-desks, credenzas and wall storage in walnut, teak, oak or two-tone laminates, all cut and edge-banded on our CNC wood line. Matching pieces mean the desk, the side unit and the back cabinet look like one set. See our [executive cabins](/collections/executive/).",
      },
      {
        title: "School Furniture Manufacturer in Delhi",
        text: "Delhi schools and institutes use our classroom desks, activity tables, cubby shelves and lecture seating. We have supplied schools and institutes in Delhi and across India. Steel frames and laminate tops are made for daily use, with bright colours for junior classes. See our [classroom furniture](/collections/education/).",
      },
    ],
    closing: {
      title: "Visit our factory",
      text: [
        "To plan your own project, visit us at Kh. No. 83/23, Mundka Industrial Area, Mundka Village, New Delhi 110041, call +91 98993 49890, or [request a quote](/contact/) with your floor plan.",
        "Our factory is ISO certified. See our [certifications](/certifications/).",
      ],
    },
    also: "We also supply [Noida](/office-furniture-manufacturer-noida/) and [Gurugram](/office-furniture-manufacturer-gurugram/).",
  }),
  city({
    slug: "office-furniture-manufacturer-gurugram",
    name: "Gurugram",
    metaTitle: "Office Furniture Manufacturer in Gurugram | Rizak",
    metaDescription:
      "Office furniture manufacturer for Gurugram offices: modular workstations, conference tables, executive desks and school furniture, made in Delhi.",
    h1: "Office Furniture Manufacturer in Gurugram",
    banner: "/catalogue/slide-y6-b.webp",
    images: ["a10-a", "j1213-1", "exec-2-1", "classroom-01"],
    intro: [
      "If you are searching for an office furniture manufacturer in Gurugram, here is how we work. Rizak Industries makes everything at its own factory in Mundka, New Delhi, and supplies Gurugram companies from there. You deal directly with the factory, with no dealer in between, and our team plans delivery and fitting around your building.",
    ],
    sections: [
      {
        title: "Modular Office Workstation Manufacturer in Gurugram",
        text: "Gurugram teams change fast: a floor that seats forty today may need sixty next year. Our modular workstations are built to grow, because desks that share legs and screens can be extended or rearranged. Frames can be powder-coated in your brand colour so the floor matches your identity. See our [modular workstations](/collections/workstations/).",
      },
      {
        title: "Conference Table Manufacturer in Gurugram",
        text: "Meeting rooms are where clients form their first impression of your office. We make conference tables with clean steel legs, premium laminate tops and built-in power and data, sized from small huddle tables up to boardroom length. Explore our [conference tables](/collections/conference/).",
      },
      {
        title: "Executive Office Desk Manufacturer in Gurugram",
        text: "Leadership floors need furniture that looks calm and organised. Our executive desks come with credenzas, side units and wall storage in one laminate, so the cabin looks planned rather than assembled. Wood-look finishes and two-tone options are available. See our [executive cabins](/collections/executive/).",
      },
      {
        title: "School Furniture Manufacturer in Gurugram",
        text: "Private schools, colleges and coaching centres near Gurugram can order classroom desks, activity tables and lecture seating from us in the quantity they need. Steel frames and wipe-clean laminate tops are made for heavy daily use. See our [classroom furniture](/collections/education/).",
      },
    ],
    closing: {
      title: "Delivery to your building",
      text: [
        "Office towers often have rules for goods lifts and delivery hours. Share them with us when you [request a quote](/contact/) and we will plan the schedule around them. All our work carries ISO certification, and you can read the details on our [certifications page](/certifications/).",
      ],
    },
    also: "We also supply [Delhi](/office-furniture-manufacturer-delhi/) and [Noida](/office-furniture-manufacturer-noida/).",
  }),
  city({
    slug: "office-furniture-manufacturer-noida",
    name: "Noida",
    metaTitle: "Office Furniture Manufacturer in Noida | Rizak",
    metaDescription:
      "Office furniture manufacturer for Noida offices and schools: modular workstations, conference tables and executive desks, made at our Delhi factory.",
    h1: "Office Furniture Manufacturer in Noida",
    banner: "/catalogue/slide-j26-1.webp",
    images: ["3060-b", "a1-b", "exec-3-1", "classroom-05"],
    intro: [
      "Companies searching for an office furniture manufacturer in Noida often end up comparing dealers and traders. Rizak Industries is different: we make our own furniture at our factory in Mundka, New Delhi, and supply Noida directly from there. One team looks after the advice, the making and the fitting, so there is no one in the middle to pass the blame to.",
    ],
    sections: [
      {
        title: "Modular Office Workstation Manufacturer in Noida",
        text: "Offices in Noida often grow a few seats at a time. Modular desks suit that pattern, because rows and clusters can be planned to expand. If you will order in phases, tell us the final headcount at the start so that every phase matches in frame, top and colour. Cable trays and raceways are built into the desks, which keeps busy IT and service floors tidy. Explore our [modular workstations](/collections/workstations/).",
      },
      {
        title: "Conference Table Manufacturer in Noida",
        text: "Training rooms, client-call rooms and boardrooms each need a different table. We make conference tables on steel legs with power and data boxes under the top, so people can plug in without trailing wires. Choose a wood-grain, two-tone or inlay laminate to match your interiors. See our [conference tables](/collections/conference/).",
      },
      {
        title: "Executive Office Desk Manufacturer in Noida",
        text: "Manager and director cabins get desks, L-desks and credenzas cut on CNC wood machines, with the edges banded by machine for a neat, even line. You can keep the whole cabin in one laminate or mix two tones. Take a look at our [executive cabins](/collections/executive/).",
      },
      {
        title: "School Furniture Manufacturer in Noida",
        text: "Schools and colleges in Noida can order classroom desks, activity tables, cubby shelves and lecture seating in the quantity they need. We have supplied institutions across Uttar Pradesh too. See our [classroom furniture](/collections/education/).",
      },
    ],
    closing: {
      title: "Plan a factory visit",
      text: [
        "Noida is a short drive from our factory, so you are welcome to see the machines and the finish samples before you decide. [Send us your floor plan](/contact/) and we will reply with a quote, or call +91 98993 49890.",
      ],
    },
    also: "We also supply [Delhi](/office-furniture-manufacturer-delhi/) and [Gurugram](/office-furniture-manufacturer-gurugram/).",
  }),
  city({
    slug: "office-furniture-manufacturer-mumbai",
    name: "Mumbai",
    metaTitle: "Office Furniture Manufacturer in Mumbai | Rizak",
    metaDescription:
      "Order modular workstations, conference tables, executive desks and school furniture for Mumbai from our ISO certified Delhi factory. Get a quote.",
    h1: "Office Furniture Manufacturer in Mumbai",
    banner: "/catalogue/slide-exec-1-1.webp",
    images: ["c50-b", "j26-b", "exec-4-1", "classroom-12"],
    intro: [
      "Looking for an office furniture manufacturer in Mumbai that builds its own products? Rizak Industries is based in Delhi, so we supply Mumbai from our factory in Mundka instead of through a local showroom. You get factory pricing and a drawing to approve before production starts, and you speak to the people who actually make the furniture.",
    ],
    sections: [
      {
        title: "Modular Office Workstation Manufacturer in Mumbai",
        text: "Space in Mumbai is expensive, so every desk has to earn its place. Our modular workstations let you seat more people in less floor area: clusters share legs and screens, so there are fewer frames on the floor, and benching runs keep rows tight. Cable trays are built in, which means fewer wires to trip over in a compact layout. See our [modular workstations](/collections/workstations/).",
      },
      {
        title: "Conference Table Manufacturer in Mumbai",
        text: "Many Mumbai meeting rooms are small and narrow, so the table must fit the room, not the other way round. Give us the room size and we suggest a table from a four-seat huddle up to boardroom length, with finishes from plain laminate to two-tone and inlay. Browse our [conference tables](/collections/conference/).",
      },
      {
        title: "Executive Office Desk Manufacturer in Mumbai",
        text: "In a tight cabin, storage along the wall saves the floor. We make executive desks with credenzas and wall units in one laminate, so you get a full cabin set without crowding the room. Walnut, teak and oak looks are available. See our [executive cabins](/collections/executive/).",
      },
      {
        title: "School Furniture Manufacturer in Mumbai",
        text: "Schools and colleges in Mumbai that need classroom desks, activity tables and lecture seating can place a single, planned order with us. Plan the full quantity at the start so the furniture is made as one batch in matching finishes. See our [classroom furniture](/collections/education/).",
      },
    ],
    closing: {
      title: "Planning from a distance",
      text: [
        "Because your furniture travels from [our Delhi factory](/office-furniture-manufacturer-delhi/), share your fit-out timeline early. That lets us plan production and delivery around your handover date. We are ISO certified, and you can read the details on our [certifications page](/certifications/). [Send us your floor plan](/contact/) to get a quote.",
      ],
    },
  }),
  city({
    slug: "office-furniture-manufacturer-bengaluru",
    name: "Bengaluru",
    metaTitle: "Office Furniture Manufacturer in Bengaluru | Rizak",
    metaDescription:
      "Modular workstations, conference tables, executive desks and school furniture for Bengaluru offices, made at our ISO certified Delhi factory.",
    h1: "Office Furniture Manufacturer in Bengaluru",
    banner: "/catalogue/j650-b.webp",
    images: ["t10-e", "y6-a", "exec-2-2", "classroom-07"],
    intro: [
      "If you want an office furniture manufacturer in Bengaluru that controls its own production, Rizak Industries ships from its factory in Mundka, New Delhi. We have already supplied institutions across south India, so a long delivery route is nothing new for us.",
    ],
    sections: [
      {
        title: "Modular Office Workstation Manufacturer in Bengaluru",
        text: "Tech and start-up teams like open floors that can be rearranged. Our open-plan benching, such as the [RI T-10](/products/ri-t10/) frame with cable trays, packs many people into one room without a mess of wires. Frames can be powder-coated in any RAL shade, so you can match the desks to your brand colour. See our [modular workstations](/collections/workstations/).",
      },
      {
        title: "Conference Table Manufacturer in Bengaluru",
        text: "Client demos and design reviews call for a table that looks good and has power at every seat. We make conference tables with flip-up power boxes, cable trays and a choice of legs, including the Y-split style that works as a statement piece in a glass-walled room. Browse our [conference tables](/collections/conference/).",
      },
      {
        title: "Executive Office Desk Manufacturer in Bengaluru",
        text: "Founders and leadership teams often prefer a warm, uncluttered cabin. Our executive desks pair with credenzas and back cabinets so files and equipment stay out of sight. Choose a finish from walnut to light oak, or mix two tones. See our [executive cabins](/collections/executive/).",
      },
      {
        title: "School Furniture Manufacturer in Bengaluru",
        text: "Bengaluru has many schools and colleges, and each needs furniture that survives a full term of daily use. Our classroom desks, activity tables and cubby shelves use powder-coated steel frames and wipe-clean laminate tops, with bright colours for younger classes. See our [classroom furniture](/collections/education/).",
      },
    ],
    closing: {
      title: "Start with a floor plan",
      text: [
        "[Send us your layout](/contact/) and headcount, and we will reply with a quote. Our certifications are listed on our [certifications page](/certifications/).",
      ],
    },
    also: "We also supply [Hyderabad](/office-furniture-manufacturer-hyderabad/).",
  }),
  city({
    slug: "office-furniture-manufacturer-hyderabad",
    name: "Hyderabad",
    metaTitle: "Office Furniture Manufacturer in Hyderabad | Rizak",
    metaDescription:
      "Modular workstations, conference tables, executive desks and school furniture for Hyderabad offices, made at our ISO certified Delhi factory.",
    h1: "Office Furniture Manufacturer in Hyderabad",
    banner: "/catalogue/b50-a.webp",
    images: ["2575-c", "a10-b", "exec-3-2", "classroom-11"],
    intro: [
      "Fitting out an office in Hyderabad and need an office furniture manufacturer in Hyderabad who can supply the whole set? Rizak Industries makes workstations, conference tables, executive desks and school furniture at its factory in Mundka, New Delhi, and sends them to your site. Institutions across south India have already bought from us.",
    ],
    sections: [
      {
        title: "Modular Office Workstation Manufacturer in Hyderabad",
        text: "Many Hyderabad offices are fitted out floor by floor. We can plan the desks in stages, as long as the first drawing covers the final layout, so that each floor matches the last. Desks come in layouts for one to eight seats with cable management built in, and the metal frames are coated in the colour you choose. Explore our [modular workstations](/collections/workstations/).",
      },
      {
        title: "Conference Table Manufacturer in Hyderabad",
        text: "A good meeting table gets used all day, so the top and the edges must stay smooth. Our conference tables use durable laminate tops, steel legs and power boxes under the surface. Pick from wood-grain, two-tone or inlay finishes and tell us how many people you want to seat. See our [conference tables](/collections/conference/).",
      },
      {
        title: "Executive Office Desk Manufacturer in Hyderabad",
        text: "A senior cabin should feel settled the moment you walk in. We make executive desks, L-desks and credenzas on CNC wood machines, and match the side units and wall storage to the same laminate. See our [executive cabins](/collections/executive/).",
      },
      {
        title: "School Furniture Manufacturer in Hyderabad",
        text: "Schools and colleges in Hyderabad can order classroom desks, cubby shelves and lecture seating made to their own sizes and colours. Everything is built on steel frames with laminate tops for daily wear. See our [classroom furniture](/collections/education/).",
      },
    ],
    closing: {
      title: "How to get started",
      text: [
        "[Send us your floor plan](/contact/) with the number of seats you need and the date you want to move in. We will reply with a quote and a drawing to approve. Our certifications are listed on our [certifications page](/certifications/).",
      ],
    },
    also: "We also supply [Bengaluru](/office-furniture-manufacturer-bengaluru/).",
  }),
];

export const getCity = (slug) => cities.find((c) => c.slug === slug);
