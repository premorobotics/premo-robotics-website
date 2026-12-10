import type { Dictionary } from './ko';

/** English dictionary — must match the key structure of ko.ts. */
export const en: Dictionary = {
  meta: {
    description:
      'Premo Robotics — intelligent transport robot systems anyone can run instantly, no control programming required.',
  },

  nav: {
    technology: 'Technology',
    products: 'Products',
    company: 'Company',
    notice: 'Notice',
    resources: 'Resources',
    contact: 'Contact',
    openMenu: 'Open menu',
    switchLang: '한국어로 전환',
    switchLangTitle: '한국어',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
    dark: 'Dark mode',
    light: 'Light mode',
  },

  footer: {
    tagline1: 'Korea’s first intelligent transport robot system —',
    tagline2: 'ready to run instantly, with no control programming.',
    quickLinks: 'Quick links',
    contact: 'Contact',
    address:
      '#1006 Daeyoung Golden Valley, 257 Gyeongsu-daero, Uiwang-si, Gyeonggi-do',
    copyright: '© {{ year }} Premo Robotics Co., Ltd. All rights reserved.',
  },

  hero: {
    videoTitle: 'Premo Robotics introduction video',
    eyebrow: 'Intelligent Transport System',
    sub1: 'No control programming. Ready to run.',
    sub2: 'Korea’s first intelligent transport robot system.',
    ctaProducts: 'Explore products',
    ctaContact: 'Get in touch',
    stats: [
      { value: '10', unit: 'yrs+', label: 'of R&D' },
      { value: '3', unit: '-step', label: 'P·C·U instant start-up' },
      { value: '70', unit: '%', label: 'lower power consumption' },
      { value: '10', unit: 'MD', label: 'or less to set up' },
    ],
  },

  intro: {
    eyebrow: 'About Premo Robotics',
    title1: 'The new standard in',
    title2: 'intelligent transport',
    desc: 'Built on world-class distributed control technology, Premo Robotics has proven its value to key players in the market and is leading the future of intelligent automation.',
    ctaProducts: 'View products',
    ctaContact: 'Contact us',
    badges: [
      { value: '±20 μm', label: 'Repeatability' },
      { value: '3,000 mm/s', label: 'Max speed' },
      { value: 'Moving Magnet', label: 'Drive type' },
      { value: 'Modular', label: 'Freely expandable' },
    ],
  },

  lineup: {
    eyebrow: 'Products',
    title: 'Product lineup',
    items: {
      pmms: {
        desc: 'A modular linear moving-magnet transport system driven by our in-house controller. Available as PMMS15 (15 kg) and PMMS30 (30 kg), with length freely extendable module by module. Quantity, motor capacity, size, shape, material and elevation are all designed around your process.',
        tags: ['Moving magnet', 'Dual Hall Sensor', 'Modular expansion'],
        imgAlt: 'PMMS Series 3D render',
      },
      pmxt: {
        desc: 'A series built to move lightweight products at high speed using many movers. Add modules to expand freely into straight, curved or closed-loop layouts, with a choice of roller or LM guides to suit your process.',
        tags: ['CC-Link V2', 'EtherCAT', 'Roller / LM guide'],
        imgAlt: 'PMXT Series with robots',
      },
      pmls: {
        desc: 'An economy lineup built on the performance and technology of PMMS and PMXT. A dedicated controller removes the need for separate drivers or positioning units, and built-in Hall sensors keep it running reliably in contaminated environments.',
        tags: ['Moving coil', 'CC-Link V2', 'Cost-effective'],
        imgAlt: 'PMLS Scaleless Linear',
      },
      lmd: {
        desc: 'A smart driver that controls three motor axes. High-speed communication between LMD1500 units allows continuous expansion to whatever count your system needs, enabling systems of many shapes and lengths.',
        tags: ['3-axis control', 'CC-Link V2', 'EtherCAT'],
        imgAlt: 'LMD1500 controller',
      },
    },
  },

  news: {
    eyebrow: 'Newsroom',
    title: 'In the news',
    sub: 'The latest on Premo Robotics and its technology from leading Korean media.',
    readMore: 'Read article',
    featuredAlt: 'Premo Robotics booth at AW2025',
    items: {
      zdnet: {
        outlet: 'ZDNET',
        date: 'Mar 10, 2024',
        title:
          'Premo Robotics unveils high-speed precision transport at AW2025',
        desc: 'Premo Robotics exhibited PMMS and PMXT, moving-magnet logistics and transport solutions. PMMS supports continuous long-distance transport and group moves that control multiple carriers together — all from a single PLC.',
      },
      newspim: {
        outlet: 'Newspim',
        date: 'Mar 10, 2025',
        title:
          'Premo Robotics debuts its high-speed precision transport system',
        desc: 'Premo Robotics takes part in Smart Factory + Automation World 2025 (AW 2025) at COEX.',
      },
      kidd: {
        outlet: 'Korea Industrial Daily',
        date: 'Oct 25, 2024',
        title:
          'Localizing distributed control: “hundreds of transport robots, controlled at once”',
        desc: 'An intelligent transport system built on parallel computing. Zone-based distributed control runs an entire production line without slowing down, with a focus on secondary-battery manufacturing.',
      },
      fnnews: {
        outlet: 'The Financial News',
        date: 'Oct 17, 2024',
        title: 'Premo Robotics exhibits at Robot World 2024',
        desc: 'Premo Robotics showcased its PLC-based in-house distributed control — no PC software required — and the LMD 1500 smart driver.',
      },
    },
  },

  about: {
    eyebrow: 'About Us',
    title: 'Where we’re headed',
    sub: 'Premo Robotics is setting a new standard for smart automation with intelligent motion control built on parallel computing.',
    facts: [
      { value: '2022', label: 'Incorporated' },
      { value: '10 yrs+', label: 'Motion control R&D' },
      { value: '2', label: 'Sites · Uiwang HQ / Suwon' },
      { value: '4+', label: 'Customers delivered' },
    ],
    cards: [
      {
        label: 'Mission',
        title: 'Mission',
        items: [
          {
            key: 'TECHNOLOGY',
            text: 'Deliver next-generation motion systems by combining high-speed communication, parallel computing and motion control.',
          },
          {
            key: 'CUSTOMER VALUE',
            text: 'Provide intelligent motion solutions anyone can use quickly and easily.',
          },
        ],
      },
      {
        label: 'Vision',
        title: 'Vision',
        items: [
          {
            key: 'INDUSTRY EXPANSION',
            text: 'Extend our smart solutions across logistics, equipment and automation.',
          },
          {
            key: 'GLOBAL GROWTH',
            text: 'Grow into a trusted global smart-motion company.',
          },
        ],
      },
    ],
  },

  history: {
    eyebrow: 'History',
    title: 'Our history',
    sub1: 'No Coding — motion without control programming.',
    sub2: 'Premo Robotics builds technology that didn’t exist before.',
    years: 'Select a year',
    count: '{{ n }} milestones',
    key: 'Key',
    groups: [
      {
        year: '2026',
        events: [
          {
            month: 'Apr',
            tag: 'Company',
            title: 'Premo Robotics',
            desc: 'Company renamed from PMF to Premo Robotics',
            highlight: false,
          },
          {
            month: 'Mar',
            tag: 'Company',
            title: 'Moving-magnet carrier patent granted',
            desc: 'Patent granted for article transport and transport systems using moving-magnet carriers',
            highlight: true,
          },
        ],
      },
      {
        year: '2025',
        events: [
          {
            month: 'Nov',
            tag: 'Delivery',
            title: 'Research institute test equipment',
            desc: 'Won an order for research institute evaluation equipment',
            highlight: false,
          },
          {
            month: 'Jul',
            tag: 'Delivery',
            title: 'Food industry equipment',
            desc: 'Won a prototype order for food industry equipment',
            highlight: false,
          },
          {
            month: 'Jun',
            tag: 'Delivery',
            title: 'Startup growth technology development project',
            desc: 'Completed the startup growth technology development project',
            highlight: false,
          },
          {
            month: 'Mar',
            tag: 'Exhibition',
            title: 'Exhibited at AW 2025 Smart Factory + Automation World',
            desc: 'Showcased the new compact PMXT transport system and a range of logistics and automation systems. Delivered to four customers to date, with four new orders in 2025.',
            highlight: true,
          },
        ],
      },
      {
        year: '2024',
        events: [
          {
            month: 'Oct',
            tag: 'Exhibition',
            title: 'Exhibited at Robot World 2024 (KINTEX)',
            desc: 'Exhibited automated logistics transport systems and transport robots built on our intelligent transport system, meeting a wide range of industry partners.',
            highlight: true,
          },
          {
            month: 'Sep',
            tag: 'Technology',
            title: 'PMXT compact closed-loop robot system developed',
            desc: 'Developed and demonstrated a system — comparable to XTS — in which 50 mm magnet carriers can be placed and moved in parallel with no gaps between them',
            highlight: false,
          },
          {
            month: 'Aug',
            tag: 'Investment',
            title: 'Third-party allotment closed — seed round completed',
            desc: 'Seed fundraising closed. Continuing to grow toward a world-class automated logistics transport system through intelligent transport technology.',
            highlight: false,
          },
          {
            month: 'Jul',
            tag: 'Technology',
            title: 'PMMS closed-loop robot system developed',
            desc: 'Launched a modular transport system based on moving-magnet carriers, comparable to other vendors’ LMS',
            highlight: false,
          },
          {
            month: 'Jun',
            tag: 'R&D',
            title: 'Ministry of SMEs and Startups “Didimdol” R&D agreement',
            desc: 'Filed patents and registered software IP for the transport system.',
            highlight: true,
          },
          {
            month: 'May',
            tag: 'Delivery',
            title:
              'Linear robot system delivered to a leading secondary-battery equipment maker',
            desc: 'Delivered a complete linear robot system for an intelligent automated transport line.',
            highlight: true,
          },
          {
            month: 'Apr',
            tag: 'Technology',
            title: 'Motion control copyright registered',
            desc: 'Registered motion control copyright and patents',
            highlight: false,
          },
          {
            month: 'Mar',
            tag: 'Technology',
            title: 'PMMS 48 (closed-loop robot system)',
            desc: 'Developed a system compatible with 48 mm magnet-pitch carriers, able to drive other vendors’ magnet carriers',
            highlight: false,
          },
          {
            month: 'Feb',
            tag: 'Order',
            title: 'Linear robot system order from a partner',
            desc: 'Won the full automation line for a leading secondary-battery equipment maker.',
            highlight: false,
          },
        ],
      },
      {
        year: '2023',
        events: [
          {
            month: 'Dec',
            tag: 'Office',
            title:
              'Second office opened at Delta One Knowledge Industry Center',
            desc: 'Added a new office to expand demos and robot development.',
            highlight: false,
          },
          {
            month: 'Nov',
            tag: 'Investment',
            title: 'Third-party share allotment completed',
            desc: 'New team members joined and system development expanded.',
            highlight: true,
          },
          {
            month: 'Sep',
            tag: 'Technology',
            title: '9-axis closed-loop robot system developed',
            desc: 'Demonstrated No Coding operation, integrated with other controllers and driven by PLC utility programs alone',
            highlight: false,
          },
          {
            month: 'Aug',
            tag: 'Certification',
            title: 'Certified venture company (innovation growth type)',
            desc: 'Obtained venture company certification, innovation growth type.',
            highlight: true,
          },
          {
            month: 'Jun',
            tag: 'Technology',
            title: '15-axis production robot system developed',
            desc: 'Demonstrated at the robotics division in Gosaek-dong, Suwon',
            highlight: false,
          },
          {
            month: 'Q2',
            tag: 'Investment',
            title: 'First seed round closed',
            desc: 'Raised approximately KRW 450 million.',
            highlight: false,
          },
          {
            month: 'May',
            tag: 'Technology',
            title: 'Motion control smart driver demo',
            desc: 'Completed assembly of the motion control smart driver demo.',
            highlight: false,
          },
          {
            month: 'Apr',
            tag: 'Founding',
            title: 'Suwon factory opened',
            desc: 'Established a factory in Suwon.',
            highlight: false,
          },
          {
            month: 'Mar',
            tag: 'Technology',
            title: 'Integrated linear robot module developed',
            desc: 'Built a 15-axis demo system',
            highlight: false,
          },
        ],
      },
      {
        year: '2022',
        events: [
          {
            month: 'Sep',
            tag: 'Founding',
            title: 'Robotics division founded',
            desc: 'Set up the Gosaek-dong site in Suwon.',
            highlight: true,
          },
        ],
      },
    ],
  },

  location: {
    eyebrow: 'Location',
    title: 'Find us',
    address: 'Address',
    phone: 'Phone',
    email: 'Email',
    postal: 'Postal code {{ code }}',
    naverMap: 'Open in Naver Map',
    offices: {
      uiwang: {
        label: 'Uiwang HQ',
        name: 'Daeyoung Golden Valley',
        address: '257 Gyeongsu-daero, Uiwang-si, Gyeonggi-do',
        detail: '#1006 Daeyoung Golden Valley',
        mapAlt: 'Map of the Uiwang office — 257 Gyeongsu-daero, Uiwang-si',
      },
      suwon: {
        label: 'Suwon Office',
        name: 'Delta One Knowledge Industry Center',
        address: '198 Saneop-ro, Gwonseon-gu, Suwon-si, Gyeonggi-do',
        detail: '#832 Delta One Knowledge Industry Center',
        mapAlt:
          'Map of the Suwon office — 198 Saneop-ro, Gwonseon-gu, Suwon-si',
      },
    },
  },

  tech: {
    eyebrow: 'Core Technology',
    title: 'Core technology',
    sub: 'Distributed control built on parallel computing — transport systems anyone can run right away, with no complex control programming.',
    cards: [
      {
        name: 'No-code products',
        desc: 'IT-based motion control and software are integrated so systems run without complex programming',
      },
      {
        name: 'Fast, easy setup',
        desc: 'PMMS, a modular linear robot system built on a control network, is easy for anyone to use',
      },
      {
        name: 'Higher efficiency',
        desc: 'Lower power consumption and reusable modules maximize operating efficiency',
      },
      {
        name: 'Custom solutions',
        desc: 'Multi-axis, multi-head control makes assembly and expansion easy, adapting flexibly across industries',
      },
    ],
  },

  techJourney: {
    eyebrow: 'R&D Journey',
    title1: 'Over a decade of R&D',
    title2: 'and continuous investment',
    sub: 'We built our own parallel-computing-based motion control technology',
    items: [
      {
        period: '2014 – 2018',
        tag: 'R&D',
        title: 'Technology benchmarking',
        desc: 'Benchmarked leading equipment makers’ controllers under government programs — developed high-speed multi-axis control',
      },
      {
        period: '2018 – 2022',
        tag: 'Development',
        title: 'In-house LMS controller',
        desc: 'Began in-house LMS controller development; built a commercial 3-axis LMS controller (FPGA & DSP)',
      },
      {
        period: '2022',
        tag: 'Founding',
        title: 'Company founded',
        desc: 'Premo Robotics incorporated',
      },
      {
        period: '2023',
        tag: 'Growth',
        title: 'Venture certification & investment',
        desc: 'Certified as a venture company and opened a corporate R&D center. Investment secured.',
      },
      {
        period: '2024',
        tag: 'Launch',
        title: 'Commercialization',
        desc: 'First prototype order and delivery. Launched the LMD 1500 Smart Driver and completed a 15-axis expandable robot demo.',
      },
    ],
  },

  techArch: {
    eyebrow: 'Architecture',
    title1: 'Hardware and software,',
    title2: 'fully integrated',
    sub: 'The host controller only sends commands; each driver decides for itself and moves its movers. Select an item to see that layer in the diagram.',
    diagram: {
      caption: 'Premo distributed control architecture',
      controller: 'PLC · Host controller',
      controllerSub: 'Sends target positions only',
      network: 'High-speed network',
      networkSub: 'CC-Link V2 / EtherCAT',
      driver: 'Smart Driver',
      driverSub: 'Onboard computing',
      track: 'Transport track — every mover moves independently',
    },
    cards: [
      {
        label: 'NETWORK',
        title: 'Networked parallel computing',
        sub: 'Distributed control',
        body: 'High-speed networking and multi-channel communication handle data transfer and control commands efficiently, delivering high reliability and operating efficiency.',
      },
      {
        label: 'INTELLIGENCE',
        title: 'Onboard intelligence',
        sub: 'Embedded intelligent software',
        body: 'A modular design with onboard intelligence and high-speed network interfaces controls large numbers of movers precisely and efficiently.',
      },
      {
        label: 'MOVER CONTROL',
        title: 'Mover-centric control',
        sub: 'Movers, not motors',
        body: 'Real-time shared information and distributed control remove the complexity of centralized motion systems and control every mover independently.',
      },
    ],
  },

  contact: {
    eyebrow: 'Contact',
    title1: 'Let’s start',
    title2: 'your project',
    sub: 'Our engineers will propose the transport solution that best fits your process.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    addressLabel: 'Address',
    address1:
      '#1006 Daeyoung Golden Valley, 257 Gyeongsu-daero, Uiwang-si, Gyeonggi-do 16074',
    address2:
      '#832 Delta One Knowledge Industry Center, 198 Saneop-ro, Gwonseon-gu, Suwon-si, Gyeonggi-do 16648',
    name: 'Name',
    namePlaceholder: 'Jane Doe',
    company: 'Company',
    companyPlaceholder: 'Your company',
    email: 'Email',
    emailPlaceholder: 'name@company.com',
    message: 'Message',
    messagePlaceholder:
      'Tell us your goals and process details — travel distance, payload, etc. — so we can make a precise proposal.',
    errorMissing: 'Some fields are empty. Please fill in every field.',
    success: 'Your inquiry has been sent.',
    submit: 'Send inquiry',
    sending: 'Sending…',
  },

  board: {
    no: 'No.',
    category: 'Category',
    title: 'Title',
    date: 'Date',
  },

  notice: {
    eyebrow: 'Notice',
    title: 'Notice',
    sub: 'Announcements from Premo Robotics. Posts are written in Korean.',
    admin: 'Post notice (admin)',
    empty: 'No notices yet.',
  },

  dataRoom: {
    eyebrow: 'Resources',
    title: 'Resources',
    sub: 'Documents and downloads from Premo Robotics. Posts are written in Korean.',
    admin: 'Upload file (admin)',
    empty: 'No resources yet.',
  },

  applications: {
    eyebrow: 'Applications',
    title: 'Applications',
    sub: 'Premo Robotics precision transport systems are used across semiconductors, food, research institutes and more.',
    items: {
      app1: {
        title: 'Smart factory transport line',
        desc: 'A high-speed linear transport line where many movers work together with robot arms.',
      },
      app2: {
        title: 'Rotary transport system',
        desc: 'Composite transport systems on circular paths, coordinated with multiple robot arms.',
      },
      app3: {
        title: 'Ring-type modular system',
        desc: 'A ring layout that uses PMXT’s modular expandability to maximize space efficiency.',
      },
    },
  },

  productDetail: {
    drawingAlt: '{{ name }} drawing',
    viewDrawing: 'Enlarge {{ name }} drawing',
    viewLarger: 'View larger',
    download: 'Download image',
    close: 'Close',
    lightbox: 'Drawing, full screen',
    items: {
      pmms: {
        tagline: 'High-precision linear moving-magnet transport system',
        desc: `A modular linear moving-magnet transport system driven by our in-house controller.
Available as PMMS15 (15 kg) and PMMS30 (30 kg), with length freely extendable module by module.
Quantity, motor capacity, size, shape, material and elevation are all designed around your process.`,
        specs: [
          { label: 'Max speed', value: '3,000 mm/s' },
          { label: 'Max acceleration', value: '2.4 G' },
          { label: 'Repeatability', value: '±20 μm' },
          { label: 'Payload', value: '15 / 30 kg' },
          { label: 'Drive type', value: 'Moving magnet' },
          { label: 'Position sensing', value: 'Dual Hall Sensor' },
          { label: 'Magnet pole pitch', value: '30 mm' },
          { label: 'Module power', value: 'DC 120V, 11.4A' },
        ],
        tags: [
          'Moving magnet',
          'Dual Hall Sensor',
          'Modular expansion',
          'Core-type linear motor',
        ],
      },
      pmxt: {
        tagline: 'Expandable high-speed multi-mover system',
        desc: `A series built to move lightweight products at high speed using many movers.
Add modules to expand freely into straight, curved or closed-loop layouts.
Choose roller or LM guides to suit your process.`,
        specs: [
          { label: 'Max speed', value: '3 m/s' },
          { label: 'Max acceleration', value: '2 G' },
          { label: 'Repeatability', value: '±20 μm' },
          { label: 'Expansion', value: 'Modular' },
          { label: 'Drive type', value: 'Moving magnet' },
          { label: 'Position sensing', value: 'Dual Hall Sensor' },
          { label: 'Communication', value: 'CC-Link V2 / EtherCAT' },
          { label: 'Guide options', value: 'Roller / LM guide' },
        ],
        tags: ['CC-Link V2', 'EtherCAT', 'Roller / LM guide', 'Modular'],
      },
      pmls: {
        tagline: 'Same precision and convenience, more economical',
        desc: `An economy lineup built on the performance and technology of PMMS and PMXT.
A dedicated controller removes the need for separate drivers or positioning units,
and built-in Hall sensors keep it running reliably in contaminated environments.`,
        specs: [
          { label: 'Payload', value: '15 kg' },
          { label: 'Max speed', value: '3,000 mm/s' },
          { label: 'Max acceleration', value: '2.4 G' },
          { label: 'Repeatability', value: '±10 μm' },
          { label: 'Drive type', value: 'Moving coil' },
          { label: 'Position sensing', value: 'Dual Hall Sensor' },
          { label: 'Communication', value: 'CC-Link V2 / EtherCAT' },
          { label: 'Dimensions', value: '360 × 300 × 148 mm' },
        ],
        tags: ['Moving coil', 'CC-Link V2', 'EtherCAT', 'Cost-effective'],
      },
      lmd: {
        tagline: '3-axis smart driver with continuous expansion',
        desc: `A smart driver that controls three motor axes.
High-speed communication between LMD1500 units allows continuous expansion to whatever count your system needs,
enabling systems of many shapes and lengths.`,
        specs: [
          { label: 'Dimensions (top)', value: '198 × 164 mm' },
          { label: 'Dimensions (front)', value: '195.4 × 81.3 mm' },
          { label: 'Dimensions (side)', value: '143.3 × 78 mm' },
          { label: 'Control power', value: '12VDC, 1A min.' },
          { label: 'Drive input', value: '24–400 VDC' },
          { label: 'Drive output', value: '120VAC 3-phase' },
          { label: 'Position sensing', value: 'Internal encoder' },
          { label: 'Communication', value: 'CC-Link V2 / EtherCAT' },
        ],
        tags: [
          '3-axis control',
          'CC-Link V2',
          'EtherCAT',
          'Continuous expansion',
        ],
      },
    },
  },

  videos: {
    eyebrow: 'Videos',
    title: 'Product videos',
    sub: 'See the key features of the PMMS robot system and real-world installations.',
    play: 'Play {{ title }}',
    items: {
      lms108: {
        tag: 'In the field',
        title: 'National R&D project: multi-axis LMS control completed',
        description:
          'One Mitsubishi PLC with CC-Link V2\n108 motion axes and 104 movers from a single PLC (previous LMS record: 92 axes; new record: 108)\nSpeeds of 1.2 m/s and up to 3 m/s',
      },
      robotworld2024: {
        tag: 'In the field',
        title: 'PMF logistics system (Robot World 2024)',
        description:
          'The entire logistics system runs from a single PLC, driving all motion and material flow. Load and unload points can be configured freely, and every move uses cable-free magnet carriers.',
      },
      rockwell: {
        tag: 'Product',
        title: 'Battery line: control linked with Rockwell',
        description:
          'Left: PMF LMS / Right: Rockwell LMS, controlled together\nRockwell LMS modules driven by our controller',
      },
      groupMove: {
        tag: 'Product',
        title: 'Moving-magnet carrier group moves & compact transport',
        description:
          'The only synchronized group movement in Korea\nA compact transport system for products under 5 kg, with 54 mm-wide movers\nIndividual carriers can be grouped and moved freely at set intervals',
      },
      xts: {
        tag: 'Product',
        title: 'PMXT-XTS controller demo',
        description: 'Test footage on Hivision System demo equipment',
      },
      scaleless: {
        tag: 'Product',
        title: 'ScaleLess Linear dual synchronous driving',
        description: '',
      },
    },
  },
};
