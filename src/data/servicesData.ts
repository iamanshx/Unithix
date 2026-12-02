import { CampaignType } from '../types';

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceFormat {
  name: string;
  description: string;
}

export interface ServiceObjectiveAlignment {
  objective: string;
  howItHelps: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceDetailData {
  slug: string;
  number: string;
  cardNumber: string;
  title: string;
  campaignType: CampaignType;
  shortDescription: string;
  visualTag: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition?: string;
  accentLabel: string;
  isIntegratedCard?: boolean;
  // Dedicated Page Content
  headline: string;
  subheadline: string;
  overview: string[];
  deliverables: ServiceDeliverable[];
  campaignFormats: ServiceFormat[];
  objectivesAlignment: ServiceObjectiveAlignment[];
  executionProcess: ServiceProcessStep[];
}

export const SERVICES_DATA: ServiceDetailData[] = [
  {
    slug: 'campus-youth-marketing',
    number: '01',
    cardNumber: '01',
    title: 'Campus & Youth Marketing',
    campaignType: 'Campus & Youth Marketing',
    shortDescription:
      'Campus activations, student ambassadors, product sampling, and college partnerships.',
    visualTag: 'COLLEGES · SAMPLING · FESTS',
    imageUrl:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'College students gathering at a professional campus brand activation and sampling booth',
    imagePosition: 'object-center',
    accentLabel: 'ON-CAMPUS BOOTH',
    headline: 'Authentic Brand Presence Across College Campuses.',
    subheadline:
      'Structured on-campus activations, student ambassador programs, and cultural festival integrations designed to build early brand affinity with young adults.',
    overview: [
      'Reaching college students requires more than digital ad impressions. UNITHIX helps brands establish a tangible presence inside university environments through coordinated on-ground experiences, peer-led outreach, and official campus festival partnerships.',
      'Whether introducing a consumer product, driving app registrations, or building long-term youth relevance, we manage campus permissions, student teams, booth fabrication, and field reporting across target institutions.',
    ],
    deliverables: [
      {
        title: 'Campus Activation Booths & Kiosks',
        description:
          'Custom-fabricated brand zones, interactive product displays, and experience stations deployed in high-footfall campus areas.',
      },
      {
        title: 'Product Sampling & Trial Distribution',
        description:
          'Supervised distribution of product samples, starter kits, or promotional vouchers directly to students with optional feedback capture.',
      },
      {
        title: 'Student Ambassador Programs',
        description:
          'Selection, briefing, and coordination of campus representatives to lead peer-to-peer advocacy, society outreach, and digital amplification.',
      },
      {
        title: 'College Fest Sponsorships & Integrations',
        description:
          'End-to-end negotiation and execution of branding deliverables across cultural, technical, and management festivals.',
      },
    ],
    campaignFormats: [
      {
        name: 'Multi-Campus Sampling Roadshow',
        description:
          'Sequential activation booths across multiple colleges in one or more cities to drive high-volume physical product trials.',
      },
      {
        name: 'Cultural & Tech Fest Takeover',
        description:
          'Stage branding, experience zones, and workshop integrations during peak annual college festivals.',
      },
      {
        name: 'Semester-Long Ambassador Cohort',
        description:
          'Ongoing student representative programs combining campus society events, peer referrals, and social content creation.',
      },
      {
        name: 'Hostel & Hangout Zone Activations',
        description:
          'Targeted hyper-local engagement in student residential hubs, cafeterias, and off-campus student corridors.',
      },
    ],
    objectivesAlignment: [
      {
        objective: 'Early Demographic Adoption',
        howItHelps:
          'Introduces your product or service to college students as they form independent purchasing habits and category preferences.',
      },
      {
        objective: 'First-Hand Product Trials',
        howItHelps:
          'Puts physical products or digital apps directly into students’ hands within a social, peer-validated setting.',
      },
      {
        objective: 'User Acquisition & Sign-Ups',
        howItHelps:
          'Uses QR-enabled onboarding, campus contests, and ambassador referrals to drive verifiable registrations and downloads.',
      },
      {
        objective: 'Cultural Relevance & Word-of-Mouth',
        howItHelps:
          'Creates shareable on-campus moments that generate organic conversations across student communities.',
      },
    ],
    executionProcess: [
      {
        step: '01',
        title: 'Campus Selection & Feasibility',
        description:
          'Identify target cities, academic calendars, student demographics, and college shortlists aligned with your brief.',
      },
      {
        step: '02',
        title: 'Permissions & Creative Production',
        description:
          'Secure institutional or committee approvals, finalize activation mechanics, and fabricate collateral and booth setups.',
      },
      {
        step: '03',
        title: 'On-Ground Deployment',
        description:
          'Manage promoters, student coordinators, inventory logistics, and live engagement activities across each campus.',
      },
      {
        step: '04',
        title: 'Verification & Campaign Wrap Report',
        description:
          'Deliver photographic and video documentation, sampling logs, and a structured post-campaign execution summary.',
      },
    ],
  },
  {
    slug: 'social-meme-marketing',
    number: '02',
    cardNumber: '02',
    title: 'Social & Meme Marketing',
    campaignType: 'Social & Meme Marketing',
    shortDescription:
      'Instagram meme pages, coordinated Reel distribution, and regional social campaigns.',
    visualTag: 'MEME PAGES · REELS · REGIONAL',
    imageUrl:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Close-up smartphone displaying a clean vertical social content feed without platform logos',
    imagePosition: 'object-center',
    accentLabel: 'SOCIAL FEED',
    headline: 'Culture-First Social Distribution & Meme Campaigns.',
    subheadline:
      'Coordinated content seeding across niche communities, regional pages, and high-engagement meme networks to insert your brand into everyday digital conversations.',
    overview: [
      'Audiences frequently skip traditional banner ads but actively engage with native, relatable social content. UNITHIX plans and executes structured social distribution and meme marketing campaigns that translate brand messages into formats people naturally watch and share.',
      'We coordinate across curated Instagram meme pages, pop-culture communities, and regional-language social hubs—managing creative angles, posting schedules, and link tracking under a single unified brief.',
    ],
    deliverables: [
      {
        title: 'Meme Concepting & Creative Adaptation',
        description:
          'Development of static memes, short-form video edits, and topical templates aligned with your brand tone and campaign hook.',
      },
      {
        title: 'Curated Page Network Seeding',
        description:
          'Coordinated publishing across vetted meme, entertainment, youth, and interest-based social pages.',
      },
      {
        title: 'Reel & Short-Form Video Amplification',
        description:
          'Distribution of campaign audio tracks, brand clips, or product moments across multiple community accounts.',
      },
      {
        title: 'Regional Language Social Rollouts',
        description:
          'Localized humour and cultural references tailored for specific state and city-level social ecosystems.',
      },
    ],
    campaignFormats: [
      {
        name: 'Synchronized Launch Wave',
        description:
          'High-frequency posting across multiple community pages within a 48-to-72-hour window to build rapid visibility around a launch or announcement.',
      },
      {
        name: 'Topical & Moment Marketing',
        description:
          'Fast-turnaround creative seeding tied to cultural moments, seasonal events, or trending conversations.',
      },
      {
        name: 'Regional Community Penetration',
        description:
          'Targeted distribution through city-specific and language-specific social pages to support regional market entry.',
      },
      {
        name: 'Audio & Reel Trend Seeding',
        description:
          'Seeding branded soundbites or visual formats across short-form video pages to encourage organic participation.',
      },
    ],
    objectivesAlignment: [
      {
        objective: 'High-Velocity Brand Awareness',
        howItHelps:
          'Places your brand announcement or campaign hook into active social feeds where audiences spend their daily screen time.',
      },
      {
        objective: 'Message Relatability',
        howItHelps:
          'Reframes product features or brand propositions into native internet formats that feel approachable rather than intrusive.',
      },
      {
        objective: 'Regional Market Relevance',
        howItHelps:
          'Connects with audiences in Tier-1, Tier-2, and Tier-3 cities using local idioms and trusted community pages.',
      },
      {
        objective: 'Social Conversation & Shareability',
        howItHelps:
          'Encourages peer-to-peer tagging, saves, and DMs by prioritizing entertaining, context-aware creative angles.',
      },
    ],
    executionProcess: [
      {
        step: '01',
        title: 'Hook & Angle Development',
        description:
          'Define the core brand message, guardrails, and creative angles suitable for community and meme distribution.',
      },
      {
        step: '02',
        title: 'Page Curation & Mapping',
        description:
          'Select relevant social pages across genres (youth, finance, tech, lifestyle, or regional) matching your target audience.',
      },
      {
        step: '03',
        title: 'Coordinated Publishing',
        description:
          'Manage creative approvals, posting schedules, captions, and story links across all participating pages.',
      },
      {
        step: '04',
        title: 'Live Link Tracking & Reporting',
        description:
          'Compile post URLs, publication timestamps, and consolidated engagement metrics into a transparent delivery sheet.',
      },
    ],
  },
  {
    slug: 'influencer-creator-marketing',
    number: '03',
    cardNumber: '03',
    title: 'Influencer & Creator Marketing',
    campaignType: 'Influencer & Creator Marketing',
    shortDescription:
      'Creator collaborations, UGC, and branded content campaigns.',
    visualTag: 'CREATORS · UGC · STORYTELLING',
    imageUrl:
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Creator filming branded content with professional camera and studio lighting setup',
    imagePosition: 'object-center',
    accentLabel: 'CREATOR STUDIO',
    headline: 'Structured Creator Partnerships & Branded Storytelling.',
    subheadline:
      'End-to-end creator discovery, briefing, contracting, and content production across niche voices, regional creators, and UGC specialists.',
    overview: [
      'Effective creator marketing relies on credible alignment between the creator’s voice and the brand’s offering. UNITHIX manages the entire creator workflow—from shortlisting authentic voices and structuring clear creative briefs to overseeing production quality and publishing timelines.',
      'We work with micro, mid-tier, and macro creators as well as UGC producers across lifestyle, technology, education, fashion, food, and regional categories to deliver content built for both organic trust and paid media reuse.',
    ],
    deliverables: [
      {
        title: 'Creator Shortlisting & Vetting',
        description:
          'Curated rosters of creators evaluated for audience relevance, content quality, brand safety, and category fit.',
      },
      {
        title: 'Branded Reels, Shorts & Integrations',
        description:
          'Concepted and scripted short-form or long-form video collaborations published directly on creator channels.',
      },
      {
        title: 'UGC Asset Production',
        description:
          'Authentic creator-shot product reviews, unboxings, and demonstration videos licensed for your brand’s social channels and paid ads.',
      },
      {
        title: 'Event & Activation Creator Attendance',
        description:
          'Coordinating creator visits to pop-ups, retail stores, or campus launches for live coverage and on-site storytelling.',
      },
    ],
    campaignFormats: [
      {
        name: 'Product Seeding & Review Wave',
        description:
          'Coordinated product dispatch and structured review videos across a cohort of niche and micro creators.',
      },
      {
        name: 'Category Authority Partnerships',
        description:
          'In-depth integrations with domain-specific creators (such as tech reviewers, finance educators, or skincare specialists).',
      },
      {
        name: 'Performance UGC Content Library',
        description:
          'Batch production of hook-driven creator videos designed specifically for performance marketing and paid social testing.',
      },
      {
        name: 'Online-to-Offline Creator Amplification',
        description:
          'Pairing physical outdoor hoardings or event activations with creator reels to amplify on-ground campaigns online.',
      },
    ],
    objectivesAlignment: [
      {
        objective: 'Credible Product Education',
        howItHelps:
          'Explains complex product benefits or usage routines through trusted voices your audience already follows.',
      },
      {
        objective: 'Social Proof at Scale',
        howItHelps:
          'Builds visible peer validation across multiple independent creator profiles during a product launch or seasonal push.',
      },
      {
        objective: 'High-Performing Creative Assets',
        howItHelps:
          'Supplies your digital marketing team with native creator video assets that can be whitelisted or repurposed in paid campaigns.',
      },
      {
        objective: 'Targeted Niche Reach',
        howItHelps:
          'Reaches specific interest communities—from gaming and fitness to regional lifestyle—without wasted broad-market spend.',
      },
    ],
    executionProcess: [
      {
        step: '01',
        title: 'Creator Mapping & Selection',
        description:
          'Identify and shortlist creators matching your target persona, geography, language, and budget parameters.',
      },
      {
        step: '02',
        title: 'Briefing, Contracting & Logistics',
        description:
          'Handle commercial negotiations, deliverables agreements, creative scripts, and product shipping.',
      },
      {
        step: '03',
        title: 'Content Review & Publishing',
        description:
          'Review draft videos against brand guidelines and coordinate synchronized go-live schedules and tracking links.',
      },
      {
        step: '04',
        title: 'Asset Handover & Performance Summary',
        description:
          'Provide final published links, downloadable video files (where licensed), and post-campaign reach and engagement reporting.',
      },
    ],
  },
  {
    slug: 'outdoor-transit-advertising',
    number: '04',
    cardNumber: '04',
    title: 'Outdoor & Transit Advertising',
    campaignType: 'Outdoor & Transit Advertising',
    shortDescription:
      'Billboards, hoardings, LED screens, and transit advertising.',
    visualTag: 'BILLBOARDS · LED · TRANSIT',
    imageUrl:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Large-format urban outdoor advertising billboard and city transit corridor',
    imagePosition: 'object-center',
    accentLabel: 'OOH BILLBOARD',
    headline: 'High-Visibility Outdoor & Transit Media Execution.',
    subheadline:
      'Strategic planning, site sourcing, printing, and monitoring for billboards, digital OOH screens, metro networks, and transit branding.',
    overview: [
      'Physical outdoor presence builds unmistakable brand stature and geographic dominance. UNITHIX helps brands plan and deploy Out-of-Home (OOH) and transit advertising across key urban corridors, commercial hubs, and commuter networks.',
      'Instead of navigating fragmented local media owners, you work with one execution partner for site selection, availability verification, artwork adaptation, mounting supervision, and timestamped monitoring.',
    ],
    deliverables: [
      {
        title: 'Large-Format Billboards & Hoardings',
        description:
          'Sourcing and booking of static hoardings, unipoles, and arterial road billboards across high-traffic city junctions.',
      },
      {
        title: 'Digital OOH (DOOH) & LED Screens',
        description:
          'Placements on outdoor digital screens, mall facades, corporate tech parks, and commercial district displays.',
      },
      {
        title: 'Transit & Commuter Media',
        description:
          'Branding across metro trains, station panels, bus shelters, bus wraps, cab fleets, and auto-rickshaw networks.',
      },
      {
        title: 'Production, Mounting & Proof-of-Display',
        description:
          'High-grade flex/vinyl printing, installation coordination, and geo-tagged or timestamped monitoring photographs.',
      },
    ],
    campaignFormats: [
      {
        name: 'City Corridor Domination',
        description:
          'Concentrated billboard and bus-shelter placements along primary commuter routes, business districts, or retail hubs.',
      },
      {
        name: 'Metro & Commuter Network Branding',
        description:
          'Station concourse panels, train interior branding, and entry/exit gate media targeting daily urban commuters.',
      },
      {
        name: 'Hyper-Local Fleet & Auto Transit',
        description:
          'Mobile transit branding across cabs, autos, or buses to build dense street-level visibility within specific pin codes.',
      },
      {
        name: 'DOOH Launch Countdown & Contextual Screens',
        description:
          'Time-slotted digital outdoor screen placements across malls, airports, and corporate hubs for dynamic messaging.',
      },
    ],
    objectivesAlignment: [
      {
        objective: 'City-Wide Brand Authority',
        howItHelps:
          'Establishes immediate physical scale and public credibility in target markets where your audience lives and commutes.',
      },
      {
        objective: 'Geographic & Pin-Code Targeting',
        howItHelps:
          'Focuses media presence around specific retail catchments, corporate hubs, residential zones, or educational corridors.',
      },
      {
        objective: 'Sustained Daily Frequency',
        howItHelps:
          'Reinforces brand recall through repeated daily exposure along routine commuter routes and transit junctions.',
      },
      {
        objective: 'Offline-to-Online Search Lift',
        howItHelps:
          'Supports digital performance and creator campaigns by building high-trust real-world familiarity.',
      },
    ],
    executionProcess: [
      {
        step: '01',
        title: 'Location Mapping & Media Plan',
        description:
          'Shortlist outdoor sites, transit formats, and digital screens based on target city zones, durations, and budget.',
      },
      {
        step: '02',
        title: 'Site Locking & Spec Adaptation',
        description:
          'Confirm inventory availability, adapt creative artwork to exact site dimensions, and oversee print production.',
      },
      {
        step: '03',
        title: 'Installation & Live Deployment',
        description:
          'Coordinate mounting teams or digital screen uploads to ensure timely campaign launch across all booked sites.',
      },
      {
        step: '04',
        title: 'Monitoring & Proof-of-Execution',
        description:
          'Deliver site-by-site photographic documentation and campaign completion logs.',
      },
    ],
  },
  {
    slug: 'experiential-event-marketing',
    number: '05',
    cardNumber: '05',
    title: 'Experiential & Event Marketing',
    campaignType: 'Experiential & Event Marketing',
    shortDescription:
      'Brand activations, product launches, pop-ups, and event partnerships.',
    visualTag: 'ACTIVATIONS · LAUNCHES · POP-UPS',
    imageUrl:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Minimal architectural product launch venue and branded experiential event activation',
    imagePosition: 'object-center',
    accentLabel: 'LIVE ACTIVATION',
    headline: 'Memorable On-Ground Brand Activations & Live Experiences.',
    subheadline:
      'Concept-to-execution management of pop-up installations, product launch events, mall activations, and live consumer experiences.',
    overview: [
      'Physical experiences allow audiences to see, touch, and interact with your brand in ways a screen cannot replicate. UNITHIX designs and produces structured experiential campaigns that turn passive observers into active participants.',
      'From architectural pop-up booths in high-footfall malls and corporate parks to curated product launch showcases, our team handles spatial production, venue coordination, staffing, interactive mechanics, and content capture.',
    ],
    deliverables: [
      {
        title: 'Custom Pop-Up & Booth Fabrication',
        description:
          'Design, structural fabrication, branding, lighting, and setup of bespoke experiential zones and modular installations.',
      },
      {
        title: 'Venue Sourcing & Permissions',
        description:
          'Securing activation spaces across shopping malls, corporate tech parks, high streets, community hubs, and event venues.',
      },
      {
        title: 'Interactive Engagement Mechanics',
        description:
          'Integrating product demo stations, gamified activities, photo booths, QR lead capture, and instant reward redemptions.',
      },
      {
        title: 'Trained Event Staffing & Operations',
        description:
          'Deployment of briefed brand promoters, emcees, supervisors, and technical crew to ensure smooth on-site execution.',
      },
    ],
    campaignFormats: [
      {
        name: 'Mall & High-Street Consumer Pop-Up',
        description:
          'Weekend or multi-day experiential setups in premium malls and retail promenades designed for high consumer footfall.',
      },
      {
        name: 'Corporate Tech Park Activation',
        description:
          'Targeted weekday brand stalls and interactive zones inside office campuses to engage working professionals.',
      },
      {
        name: 'Curated Product Launch Showcase',
        description:
          'Invite-only or hybrid launch events built for creators, media guests, community members, and key stakeholders.',
      },
      {
        name: 'Festival & Live Event Brand Zone',
        description:
          'Dedicated experiential pavilions at music festivals, sporting events, food carnivals, and cultural gatherings.',
      },
    ],
    objectivesAlignment: [
      {
        objective: 'Tangible Product Interaction',
        howItHelps:
          'Lets prospective customers experience product quality, texture, taste, or functionality first-hand.',
      },
      {
        objective: 'High-Intent Lead & Data Capture',
        howItHelps:
          'Combines physical engagement with digital registration flows to build qualified first-party customer lists.',
      },
      {
        objective: 'Content-Worthy Brand Moments',
        howItHelps:
          'Creates visually distinctive setups that encourage organic visitor photos, creator coverage, and social sharing.',
      },
      {
        objective: 'Direct Consumer Feedback',
        howItHelps:
          'Enables real-time conversations with target buyers to understand preferences and objections on the ground.',
      },
    ],
    executionProcess: [
      {
        step: '01',
        title: 'Experience Design & Venue Selection',
        description:
          'Develop the spatial concept, visitor journey, and venue shortlist aligned with your audience and brand aesthetic.',
      },
      {
        step: '02',
        title: 'Fabrication & Operational Planning',
        description:
          'Produce booth structures, signage, and AV setups while finalizing venue permissions and promoter training.',
      },
      {
        step: '03',
        title: 'Live Event Management',
        description:
          'Oversee overnight setup, live crowd engagement, inventory replenishment, and on-site quality control.',
      },
      {
        step: '04',
        title: 'Post-Event Documentation',
        description:
          'Deliver high-resolution event photography, aftermovie clips, lead sheets, and an operational wrap report.',
      },
    ],
  },
  {
    slug: 'retail-product-marketing',
    number: '06',
    cardNumber: '06',
    title: 'Retail & Product Marketing',
    campaignType: 'Retail & Product Marketing',
    shortDescription:
      'Product demonstrations, in-store promotions, and sampling.',
    visualTag: 'IN-STORE · DEMOS · SAMPLING',
    imageUrl:
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Modern monochrome retail product display shelves and in-store presentation counter',
    imagePosition: 'object-center',
    accentLabel: 'RETAIL DISPLAY',
    headline: 'Point-of-Sale Visibility, In-Store Demos & Product Trials.',
    subheadline:
      'Structured retail merchandising, promoter-led product demonstrations, and targeted sampling designed to influence purchase decisions at the point of sale.',
    overview: [
      'When customers are close to making a purchase decision, clear visibility and guided product trials make a decisive difference. UNITHIX executes retail and product marketing programs across modern trade outlets, specialty stores, supermarkets, and high-density residential or commercial touchpoints.',
      'We manage POSM production, in-store display placement, promoter training, and structured product sampling so your brand stands out on the shelf and converts interest into immediate trial.',
    ],
    deliverables: [
      {
        title: 'In-Store POSM & Display Units',
        description:
          'Design and deployment of countertop displays, floor-standing units (FSDUs), shelf talkers, danglers, and cutout standees.',
      },
      {
        title: 'Promoter-Led Product Demonstrations',
        description:
          'Trained retail promoters stationed in stores to explain product benefits, conduct live demos, and assist shoppers.',
      },
      {
        title: 'Targeted Product Sampling Drives',
        description:
          'Wet or dry sampling inside retail aisles, supermarkets, gyms, salons, or residential communities.',
      },
      {
        title: 'Retail Audit & Merchandising Checks',
        description:
          'Photographic verification of display placement, stock visibility, and promotional signage compliance across outlets.',
      },
    ],
    campaignFormats: [
      {
        name: 'Modern Trade & Supermarket Sampling',
        description:
          'Weekend or sustained in-store sampling counters paired with introductory trial offers at high-footfall retail chains.',
      },
      {
        name: 'Specialty Store & Channel Partner Branding',
        description:
          'Co-branded visibility and demo stations across electronics stores, pharmacies, beauty outlets, or fitness centers.',
      },
      {
        name: 'New SKU Retail Launch Rollout',
        description:
          'Coordinated deployment of launch POSM kits and promoter education across multiple city outlets simultaneously.',
      },
      {
        name: 'Catchment & RWA Product Trial Drives',
        description:
          'Direct-to-household or community-level sampling and demonstration booths supporting local retail availability.',
      },
    ],
    objectivesAlignment: [
      {
        objective: 'Point-of-Purchase Conversion',
        howItHelps:
          'Captures shopper attention right at the shelf where category comparisons and buying decisions happen.',
      },
      {
        objective: 'Overcoming New Product Hesitation',
        howItHelps:
          'Reduces buyer friction for new launches through guided tastings, live demonstrations, and immediate Q&A.',
      },
      {
        objective: 'Consistent Multi-Store Presentation',
        howItHelps:
          'Ensures your brand’s visual standards and promotional messaging are executed uniformly across locations.',
      },
      {
        objective: 'Retailer & Trade Confidence',
        howItHelps:
          'Demonstrates active marketing support to retail partners, helping drive faster shelf movement and repeat stocking.',
      },
    ],
    executionProcess: [
      {
        step: '01',
        title: 'Store Mapping & Format Planning',
        description:
          'Identify target retail chains, store categories, or neighborhood catchments suited to your product price point.',
      },
      {
        step: '02',
        title: 'POSM Production & Promoter Training',
        description:
          'Manufacture retail display materials and train field staff on product specifications, pitch scripts, and hygiene standards.',
      },
      {
        step: '03',
        title: 'In-Store Deployment & Sampling',
        description:
          'Execute store setups, manage sample inventory, and supervise promoter attendance and daily trial targets.',
      },
      {
        step: '04',
        title: 'Store-Wise Reporting & Insights',
        description:
          'Compile outlet-level photos, sample distribution counts, and shopper feedback summaries.',
      },
    ],
  },
  {
    slug: 'digital-performance-marketing',
    number: '07',
    cardNumber: '07',
    title: 'Digital & Performance Marketing',
    campaignType: 'Digital & Performance Marketing',
    shortDescription:
      'Digital campaigns, paid advertising coordination, lead generation, and campaign tracking.',
    visualTag: 'PAID MEDIA · LEAD GEN · TRACKING',
    imageUrl:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80',
    imageAlt:
      'Professional marketing analytics workspace displaying campaign performance metrics on screen',
    imagePosition: 'object-center',
    accentLabel: 'CAMPAIGN ANALYTICS',
    headline: 'Accountable Digital Campaigns, Paid Media & Conversion Tracking.',
    subheadline:
      'Structured paid social and search campaigns, landing page funnels, and attribution tracking built to capture demand and generate measurable outcomes.',
    overview: [
      'Digital performance marketing works best when creative assets, audience targeting, and landing page experiences are aligned around clear business objectives. UNITHIX manages paid digital campaigns that turn brand visibility into qualified traffic, leads, and customer actions.',
      'Whether running standalone digital acquisition campaigns or retargeting audiences warmed up through creator, social, and on-ground activations, we focus on clean tracking architecture, disciplined creative testing, and transparent reporting.',
    ],
    deliverables: [
      {
        title: 'Paid Social & Search Campaign Management',
        description:
          'Setup, audience segmentation, bidding strategy, and ongoing optimization across Meta, Google, YouTube, and LinkedIn.',
      },
      {
        title: 'Performance Creative & Ad Variations',
        description:
          'Development of static ad sets, video hooks, and carousel formats tailored for conversion and click-through testing.',
      },
      {
        title: 'Landing Page & Lead Funnel Alignment',
        description:
          'Structuring campaign landing pages, lead capture forms, and instant WhatsApp/CRM routing for minimal drop-off.',
      },
      {
        title: 'Analytics, Pixel & UTM Architecture',
        description:
          'Implementation of conversion pixels, event tracking, custom UTM parameters, and QR attribution links.',
      },
    ],
    campaignFormats: [
      {
        name: 'Lead Generation & B2B/Consumer Inquiry Engine',
        description:
          'Targeted paid campaigns paired with high-intent lead forms or landing pages to build a steady pipeline of prospects.',
      },
      {
        name: 'Product Launch & E-Commerce Acquisition',
        description:
          'Full-funnel catalog, video, and retargeting ads structured to drive online trials, pre-orders, and direct purchases.',
      },
      {
        name: 'Geo-Fenced Digital Amplification',
        description:
          'Location-targeted mobile and social ads running concurrently around active campuses, outdoor billboards, or retail zones.',
      },
      {
        name: 'Creator Whitelisting & Paid Amplification',
        description:
          'Boosting top-performing creator reels and UGC assets with paid media behind them to scale reach and conversions.',
      },
    ],
    objectivesAlignment: [
      {
        objective: 'Measurable Lead & Customer Acquisition',
        howItHelps:
          'Focuses media spend on audiences demonstrating active intent, tracking every click through to form submission or purchase.',
      },
      {
        objective: 'Precision Audience & Geo-Targeting',
        howItHelps:
          'Reaches specific age brackets, professional profiles, interest segments, or city pin codes with tailored messaging.',
      },
      {
        objective: 'Cross-Channel Retargeting',
        howItHelps:
          'Re-engages visitors who interacted with your social content, creator videos, or on-ground QR codes.',
      },
      {
        objective: 'Clear Attribution & Spend Visibility',
        howItHelps:
          'Provides structured reporting on impressions, clicks, cost-per-result, and creative performance without vanity clutter.',
      },
    ],
    executionProcess: [
      {
        step: '01',
        title: 'Funnel & Tracking Setup',
        description:
          'Audit conversion goals, configure tracking pixels and UTM taxonomy, and align landing page or lead form flows.',
      },
      {
        step: '02',
        title: 'Audience Strategy & Creative Matrix',
        description:
          'Build audience cohorts and prepare multiple ad creative variations across copy, visuals, and calls to action.',
      },
      {
        step: '03',
        title: 'Campaign Launch & Iterative Optimization',
        description:
          'Deploy campaigns, monitor pacing and cost efficiency, and reallocate budget toward winning ad sets.',
      },
      {
        step: '04',
        title: 'Performance Review & Insights',
        description:
          'Deliver transparent campaign reports detailing spend, conversion metrics, and actionable next-step recommendations.',
      },
    ],
  },
  {
    slug: 'integrated-campaigns',
    number: '08',
    cardNumber: '01 — 07',
    title: 'Integrated Campaigns',
    campaignType: 'Integrated Campaign',
    shortDescription:
      'Combine multiple categories into one coordinated campaign strategy and rollout.',
    visualTag: 'MULTI-CHANNEL',
    imageUrl: '/assets/aistudio/image_2d71cdd0.png',
    imageAlt:
      'Cohesive 3D visual connecting digital creator content, campus activation, outdoor billboard, and retail product display touchpoints',
    imagePosition: 'object-center',
    accentLabel: 'ECOSYSTEM ROLLOUT',
    isIntegratedCard: true,
    headline: 'One Unified Strategy Across Digital & Real-World Channels.',
    subheadline:
      'Combine campus activations, social & meme distribution, creators, outdoor media, experiential events, retail, and digital performance under a single coordinated campaign plan.',
    overview: [
      'Most brands lose momentum when their outdoor agency, creator agency, social team, and on-ground vendors operate in silos. UNITHIX was built to solve this fragmentation by planning and executing multi-channel campaigns through a single operational partner.',
      'We design cohesive campaign architectures where physical touchpoints—such as billboards, campus booths, and retail displays—reinforce digital touchpoints across creators, meme communities, and paid media, all governed by one timeline, one budget structure, and one reporting framework.',
    ],
    deliverables: [
      {
        title: 'Unified Multi-Channel Campaign Architecture',
        description:
          'A cohesive channel mix, budget allocation, and rollout calendar designed around your primary business objective.',
      },
      {
        title: 'Cross-Channel Creative & Messaging Alignment',
        description:
          'Adapting your core campaign narrative so outdoor hoardings, creator reels, campus booths, and digital ads speak with one voice.',
      },
      {
        title: 'Single-Window Operations & Vendor Management',
        description:
          'One dedicated UNITHIX campaign team managing all digital networks, creators, print production, and field logistics.',
      },
      {
        title: 'Consolidated Multi-Channel Reporting',
        description:
          'A unified post-campaign report combining on-ground proof-of-execution photos, live social/creator links, and digital metrics.',
      },
    ],
    campaignFormats: [
      {
        name: 'Full-Stack Product or Brand Launch',
        description:
          'Synchronizing outdoor billboards, creator unboxings, meme seeding, and experiential launch pop-ups for maximum market impact.',
      },
      {
        name: 'City-Specific Market Entry Blitz',
        description:
          'Combining local transit/OOH media, regional creators, regional meme pages, and retail sampling to establish presence in a new city.',
      },
      {
        name: 'Youth & Campus Ecosystem Takeover',
        description:
          'Pairing on-campus activation booths and college fests with youth meme distribution, student creators, and geo-fenced digital ads.',
      },
      {
        name: 'Offline-to-Online (O2O) Viral Amplification',
        description:
          'Executing a distinctive real-world activation or outdoor installation designed specifically to be filmed by creators and amplified across social feeds.',
      },
    ],
    objectivesAlignment: [
      {
        objective: 'Compounding Brand Recall',
        howItHelps:
          'When audiences see your brand on a billboard, in their social feed, through a trusted creator, and on the ground, familiarity compounds rapidly.',
      },
      {
        objective: 'Operational Speed & Simplicity',
        howItHelps:
          'Eliminates the overhead of briefing, contracting, and chasing five separate agencies for a single campaign rollout.',
      },
      {
        objective: 'Balanced Reach & Depth',
        howItHelps:
          'Pairs high-reach channels (OOH, social seeding, paid ads) with high-touch channels (campus trials, retail demos, experiential pop-ups).',
      },
      {
        objective: 'Flexible Budget Optimization',
        howItHelps:
          'Allows budget to be structured objectively across the channels that best fit your product category, timeline, and geography.',
      },
    ],
    executionProcess: [
      {
        step: '01',
        title: 'Integrated Brief & Channel Mapping',
        description:
          'Align on your core campaign objective, target cities, audience segments, and select the optimal combination of channels.',
      },
      {
        step: '02',
        title: 'Master Rollout Schedule & Production',
        description:
          'Lock outdoor sites, campus permissions, creator rosters, and digital funnels under one synchronized pre-production checklist.',
      },
      {
        step: '03',
        title: 'Coordinated Phased Launch',
        description:
          'Execute teaser, launch, and sustain phases across physical and digital channels with centralized quality control.',
      },
      {
        step: '04',
        title: 'Unified Attribution & Wrap Report',
        description:
          'Deliver a comprehensive review covering every activated channel, visual proof of execution, and consolidated performance insights.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetailData | undefined {
  return SERVICES_DATA.find((service) => service.slug === slug);
}

export function getServiceByCampaignType(
  campaignType: CampaignType | string
): ServiceDetailData | undefined {
  return SERVICES_DATA.find(
    (service) =>
      service.campaignType.toLowerCase() === String(campaignType).toLowerCase() ||
      service.title.toLowerCase() === String(campaignType).toLowerCase()
  );
}
