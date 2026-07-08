const siteConfig = {
  companyName: "Windows Service",
  brandLabel: "Local Window Help",
  domain: "windowsservice.example",
  website: "https://windowsservice.example",
  email: "support@windowsservice.example",
  phone: "(833) 214-9048",
  phoneLabel: "Request local window help",
  address: "1200 Market Street, Wilmington, DE 19801",
  companyId: "WS-Aggregator ID 48291",
  footerText:
    "Windows Service is a free homeowner assistance platform that helps match window repair, replacement, installation, and emergency requests with independent local providers.",
  copyright: "All rights reserved. Independent providers only.",
};

const disclaimerText =
  "Disclaimer: This site is a free service to assist homeowners in connecting with local service providers. All contractors/providers are independent and this site does not warrant or guarantee any work performed. It is the responsibility of the homeowner to verify that the hired contractor furnishes the necessary license and insurance required for the work being performed. All persons depicted in a photo or video are actors or models and not contractors listed on this site.";

const services = {
  installation: {
    number: "01",
    title: "Window Installation",
    shortTitle: "Installation",
    url: "window-installation.html",
    image: "img/services/installation.webp",
    summary:
      "Connect with local providers for new window installation, rough opening checks, fit guidance, trim coordination, and cleanup planning.",
    hero:
      "A guided way to find local installers for new residential windows, from first measurements to final walkthrough expectations.",
    included: [
      "Opening measurement and fit review",
      "Single, double-hung, casement, picture, bay, and sliding window installation requests",
      "Frame readiness, flashing, insulation, and trim coordination",
      "Interior protection and debris removal expectations",
      "Provider scheduling for one-room, full-home, and phased projects",
      "Homeowner checklist for license, insurance, and written estimate review",
    ],
    details: [
      {
        heading: "Built for projects that need careful coordination",
        text:
          "New window installation is rarely just a product choice. The opening has to be measured, surrounding materials have to be inspected, and the provider needs to understand whether the project involves replacement units, new construction windows, trim work, or a wider remodeling schedule. Windows Service helps homeowners describe those details clearly before being connected with available local providers.",
      },
      {
        heading: "What homeowners can request",
        text:
          "You can ask for help with one damaged window, several matching units, full-home replacement planning, or installation after renovation work. The request flow is designed to collect the useful basics: window type, approximate size, home access, urgency, material preferences, and whether old units need removal.",
      },
      {
        heading: "How the match helps",
        text:
          "Instead of calling provider after provider, homeowners can submit one concise request. Independent local contractors decide whether they are available and suitable for the job, then follow up directly with next steps, estimates, and site visit timing.",
      },
    ],
    timeline: ["Request intake", "Provider match", "On-site measurements", "Installation plan", "Final review"],
    faqs: [
      "Can I request installation for one window only?",
      "Can providers help compare vinyl, wood, fiberglass, or aluminum options?",
      "Should I verify license and insurance before hiring?",
    ],
  },
  replacement: {
    number: "02",
    title: "Window Replacement",
    shortTitle: "Replacement",
    url: "window-replacement.html",
    image: "img/services/replacement.webp",
    summary:
      "Find local help for aging, drafty, fogged, warped, or hard-to-open windows that may need full replacement.",
    hero:
      "A practical path for homeowners comparing replacement options, energy performance, budgets, and provider availability.",
    included: [
      "Replacement assessment for worn, drafty, damaged, or outdated units",
      "Guidance on insert versus full-frame replacement requests",
      "Support for matching style, finish, grid pattern, and opening type",
      "Project scoping for single-room or whole-home replacement",
      "Estimate-ready notes for materials, access, and timing",
      "Reminder to verify provider licensing, insurance, and warranty terms",
    ],
    details: [
      {
        heading: "Replacement decisions made clearer",
        text:
          "Many homeowners know their windows are failing but are not sure whether they need glass repair, sash repair, insert replacement, or full-frame replacement. Our intake helps organize symptoms like condensation between panes, drafts, water staining, rot, poor operation, and visible frame movement so providers can respond with better context.",
      },
      {
        heading: "Designed around real home conditions",
        text:
          "The platform accounts for the practical details that affect replacement work: home age, window count, interior trim, exterior siding, access limitations, HOA considerations, and whether the homeowner wants matching units or a staged upgrade plan.",
      },
      {
        heading: "Independent provider follow-up",
        text:
          "Windows Service does not sell windows or perform the work. Local providers may contact you to inspect the project, explain product options, and provide their own estimate. The final hiring decision remains with the homeowner.",
      },
    ],
    timeline: ["Symptom review", "Scope request", "Local response", "Product discussion", "Written estimate"],
    faqs: [
      "What is the difference between insert and full-frame replacement?",
      "Can replacement improve drafts and comfort?",
      "Who is responsible for confirming permits or local requirements?",
    ],
  },
  glass: {
    number: "03",
    title: "Glass Repair & Pane Replacement",
    shortTitle: "Glass Repair",
    url: "glass-repair.html",
    image: "img/services/glass-repair.webp",
    summary:
      "Connect with providers for cracked glass, fogged insulated glass units, failed seals, and broken panes.",
    hero:
      "Fast intake for glass problems that need safe handling, clear scoping, and a local professional response.",
    included: [
      "Cracked, chipped, or broken window glass requests",
      "Fogged double-pane or failed insulated glass unit review",
      "Single-pane, double-pane, and specialty glass coordination",
      "Safety notes for damaged glass and temporary protection",
      "Photo-ready request details for faster provider evaluation",
      "Provider follow-up for measurement, ordering, and repair timing",
    ],
    details: [
      {
        heading: "For glass issues that should not be guessed at",
        text:
          "A damaged pane can involve more than visible cracks. The sash, gasket, glazing bead, spacer, or insulated glass unit may also affect the repair. Windows Service helps homeowners submit the right context so independent local providers can determine whether a pane, sash, or whole unit may be needed.",
      },
      {
        heading: "Useful details collected upfront",
        text:
          "The request can include where the window is located, whether the glass is actively loose, approximate dimensions, pane type if known, and whether children, pets, or weather exposure make temporary protection urgent.",
      },
      {
        heading: "Safety-first matching",
        text:
          "The platform is designed to speed up connection, not replace professional judgment. Homeowners should avoid handling broken glass directly and confirm that the provider they hire has the necessary license, insurance, and safe work practices.",
      },
    ],
    timeline: ["Damage notes", "Photo review", "Provider contact", "Measurement", "Pane or IGU repair"],
    faqs: [
      "Can fogged double-pane glass be repaired?",
      "Should I cover a cracked pane before a provider arrives?",
      "Can providers replace just the glass instead of the whole window?",
    ],
  },
  hardware: {
    number: "04",
    title: "Frame, Sash & Hardware Repair",
    shortTitle: "Frame & Hardware",
    url: "frame-hardware-repair.html",
    image: "img/services/frame-hardware.webp",
    summary:
      "Find local help for stuck windows, broken locks, damaged balances, loose hinges, sash problems, and frame concerns.",
    hero:
      "A focused request path for windows that do not open, close, lock, tilt, slide, or seal the way they should.",
    included: [
      "Latch, lock, hinge, crank, roller, and balance issue requests",
      "Stuck sash, misalignment, and operational problem scoping",
      "Frame damage, minor rot, swelling, and trim coordination",
      "Weatherstrip, seal, and gasket condition notes",
      "Provider matching for repair versus replacement recommendations",
      "Checklist for documenting model, photos, and visible hardware type",
    ],
    details: [
      {
        heading: "Small parts can create large comfort problems",
        text:
          "A window that will not lock or stay open may create security, energy, and safety concerns. Hardware problems are often specific to the window type and manufacturer, so a clear description helps providers determine whether adjustment, parts sourcing, or a replacement recommendation is more realistic.",
      },
      {
        heading: "Repair-focused intake",
        text:
          "Homeowners can describe whether the window is painted shut, difficult to slide, missing a crank, failing to latch, dropping unexpectedly, rattling in wind, or showing visible frame movement. Photos of the hardware and frame can make the request easier to evaluate.",
      },
      {
        heading: "Independent evaluation",
        text:
          "Because parts availability and frame condition vary, the provider you hire should inspect the window before promising a repair. Windows Service helps you reach providers, but does not guarantee parts, pricing, or repair outcomes.",
      },
    ],
    timeline: ["Operation issue", "Hardware notes", "Local match", "Parts review", "Repair visit"],
    faqs: [
      "Can old window locks be replaced?",
      "Why does my sash fall after opening?",
      "When is frame damage too severe for repair?",
    ],
  },
  weatherproofing: {
    number: "05",
    title: "Weatherproofing & Efficiency",
    shortTitle: "Weatherproofing",
    url: "weatherproofing.html",
    image: "img/services/weatherproofing.webp",
    summary:
      "Connect with local providers for draft checks, sealing, weatherstripping, caulking, and comfort improvements.",
    hero:
      "A practical way to request help with drafts, leaks, seasonal discomfort, and window efficiency concerns.",
    included: [
      "Draft, air leak, and water intrusion request intake",
      "Caulk, weatherstrip, seal, and flashing concern notes",
      "Comfort and condensation observations",
      "Older-home winterization and maintenance coordination",
      "Repair-versus-replacement discussion with local providers",
      "Homeowner reminders for scope, warranty, and provider verification",
    ],
    details: [
      {
        heading: "Comfort problems need context",
        text:
          "Drafts can come from failed seals, poor insulation, missing weatherstripping, frame movement, exterior caulk failure, or adjacent wall conditions. The request flow helps homeowners describe where the problem occurs and when it is most noticeable.",
      },
      {
        heading: "Targeted provider matching",
        text:
          "Some providers focus on sealing and maintenance, while others may recommend replacement when a window has failed beyond repair. Windows Service helps homeowners connect with providers who can inspect the situation and explain practical options.",
      },
      {
        heading: "Realistic expectations",
        text:
          "Weatherproofing may improve comfort, but it is not a blanket energy guarantee. Homeowners should ask the provider about the expected result, materials used, warranty terms, and whether additional building issues may be involved.",
      },
    ],
    timeline: ["Draft report", "Condition notes", "Provider response", "Inspection", "Seal or repair plan"],
    faqs: [
      "Can drafts be fixed without replacing windows?",
      "What causes condensation near windows?",
      "Should exterior caulking be inspected too?",
    ],
  },
  emergency: {
    number: "06",
    title: "Emergency Window Service",
    shortTitle: "Emergency",
    url: "emergency-window-service.html",
    image: "img/services/emergency.webp",
    summary:
      "Request urgent local help for broken glass, storm damage, unsafe openings, temporary boarding, or rapid repair evaluation.",
    hero:
      "A faster way to reach available local providers when a damaged window affects safety, weather exposure, or home security.",
    included: [
      "Urgent broken window and exposed opening requests",
      "Temporary board-up or safety film coordination",
      "Storm, impact, and accidental damage intake",
      "After-hours availability request routing where providers support it",
      "Photo and access details for faster provider triage",
      "Clear disclaimer that response times and availability are not guaranteed",
    ],
    details: [
      {
        heading: "When a window cannot wait",
        text:
          "A broken or open window can quickly become a security, weather, or safety issue. Windows Service helps homeowners submit urgent details once, then independent local providers can respond if they are available for the location and timing.",
      },
      {
        heading: "Temporary protection matters",
        text:
          "Depending on the damage, a provider may recommend temporary board-up, film, sash securing, glass cleanup, or a follow-up visit after materials are ordered. The goal is to make the situation safer while the permanent repair is scoped.",
      },
      {
        heading: "Availability is provider-dependent",
        text:
          "Windows Service is an aggregator, not an emergency contractor. We do not guarantee response time, workmanship, or provider availability. Homeowners should verify credentials and call emergency services if there is immediate danger.",
      },
    ],
    timeline: ["Urgent request", "Safety notes", "Provider routing", "Temporary protection", "Repair plan"],
    faqs: [
      "Can someone board up a broken window?",
      "Is emergency availability guaranteed?",
      "What should I do if the opening is unsafe?",
    ],
  },
  commercial: {
    number: "07",
    title: "Commercial Window & Storefront Help",
    shortTitle: "Commercial",
    url: "commercial-window-service.html",
    image: "img/services/commercial.webp",
    summary:
      "Connect small businesses and property managers with providers for storefront glass, office windows, and maintenance requests.",
    hero:
      "A business-ready intake path for storefront, office, rental, and light commercial window service needs.",
    included: [
      "Storefront glass, door glass, and office window requests",
      "Tenant improvement and property maintenance scoping",
      "Damage, seal, hardware, and replacement coordination",
      "Access timing for business hours, after-hours, or vacant units",
      "Photo-ready request details for provider review",
      "Reminder to verify commercial insurance, license, and building requirements",
    ],
    details: [
      {
        heading: "For business properties that need organized service",
        text:
          "Commercial window issues can affect security, appearance, foot traffic, and tenant comfort. The platform helps collect location, access, glass type, damage details, urgency, and scheduling constraints before routing the request to independent local providers.",
      },
      {
        heading: "Useful for owners, managers, and tenants",
        text:
          "Requests may involve storefront panes, glass doors, office windows, rental units, common areas, or small facility maintenance. The homeowner-focused disclaimer still applies: providers are independent and should be verified before work begins.",
      },
      {
        heading: "Clear follow-up expectations",
        text:
          "Providers may request photos, on-site measurements, insurance claim details, or landlord authorization. Windows Service only assists with the connection and does not control pricing, scheduling, or final work.",
      },
    ],
    timeline: ["Business request", "Access details", "Provider contact", "Measurement", "Service schedule"],
    faqs: [
      "Can storefront glass be serviced after hours?",
      "Can property managers submit requests?",
      "Should commercial insurance be verified?",
    ],
  },
};

const serviceOrder = ["installation", "replacement", "glass", "hardware", "weatherproofing", "emergency", "commercial"];

const serviceIconPool = ["ruler", "shield-check", "clipboard-check", "wrench", "home", "clock", "badge-check", "file-check-2"];

const serviceEnrichment = {
  installation: {
    detailImage: "img/services/detail-installation.webp",
    detailAlt: "Provider checking level and insulation around a newly installed residential window",
    visualTitle: "What a prepared installation request gives providers",
    visualText:
      "A good installation match starts with the opening, surrounding trim, access, and product expectations. These details help independent providers understand whether the project is a simple unit install, a multi-room schedule, or a job that may require extra carpentry coordination.",
    stats: ["Opening and trim context", "Fit and insulation notes", "Room-by-room scheduling"],
    providerNeeds: ["Approximate window count and sizes", "Photos of interior and exterior openings", "Notes about siding, stucco, brick, or trim", "Preferred project timing and access limits"],
    homeownerPrep: ["Clear furniture near the windows", "Save product labels or quotes if available", "Ask for license and insurance proof", "Request written scope and cleanup expectations"],
    scopeCards: [
      {
        icon: "scan-line",
        title: "Measurement Review",
        text: "Providers may verify rough openings, jamb depth, sill condition, and whether the chosen unit fits the existing structure.",
      },
      {
        icon: "layers",
        title: "Opening Readiness",
        text: "The request can flag rot, water marks, cracked trim, or exterior finish concerns before an on-site visit.",
      },
      {
        icon: "sparkles",
        title: "Finish Coordination",
        text: "Interior trim, exterior sealant, insulation, debris removal, and final walkthrough expectations are kept visible.",
      },
    ],
  },
  replacement: {
    detailImage: "img/services/detail-replacement.webp",
    detailAlt: "Homeowner comparing residential window frame samples with a local provider",
    visualTitle: "Replacement planning with fewer blind spots",
    visualText:
      "Replacement projects often involve comfort goals, appearance matching, aging frames, and budget choices. A fuller intake lets providers see whether the homeowner is asking for insert replacement, full-frame replacement, or a repair-first opinion.",
    stats: ["Draft and seal symptoms", "Style and finish matching", "Whole-home or phased scope"],
    providerNeeds: ["Which windows are failing and why", "Interior and exterior photos", "Known frame material or brand", "Energy, comfort, or appearance priorities"],
    homeownerPrep: ["Compare written estimates by scope", "Confirm warranty terms in writing", "Ask who handles disposal", "Verify permits or HOA requirements where applicable"],
    scopeCards: [
      {
        icon: "replace",
        title: "Insert vs Full-Frame",
        text: "A provider can decide whether the existing frame is usable or whether deeper removal and trim work should be discussed.",
      },
      {
        icon: "thermometer-sun",
        title: "Comfort Goals",
        text: "Drafts, heat gain, condensation, sound, and difficult operation can all shape the replacement recommendation.",
      },
      {
        icon: "palette",
        title: "Home Matching",
        text: "Grid pattern, color, opening style, hardware finish, and exterior profile can be noted before follow-up.",
      },
    ],
  },
  glass: {
    detailImage: "img/services/detail-glass-repair.webp",
    detailAlt: "Insulated residential glass unit being measured for replacement after cracking or seal failure",
    visualTitle: "Glass issues need exact context",
    visualText:
      "Cracked, fogged, or loose panes can involve the glass, sash, spacer, glazing bead, or full window unit. More detail helps providers decide whether a simple pane visit, an insulated glass unit order, or a wider repair conversation is likely.",
    stats: ["Crack and fogging notes", "Pane type and safety context", "Measurement follow-up"],
    providerNeeds: ["Clear photos from a safe distance", "Approximate visible glass size", "Whether the pane is loose or exposed", "Single-pane, double-pane, or specialty glass clues"],
    homeownerPrep: ["Avoid handling broken glass", "Keep children and pets away", "Cover exposure only if safe", "Ask whether the provider orders IGUs or replaces on site"],
    scopeCards: [
      {
        icon: "shield-alert",
        title: "Safety Triage",
        text: "Loose fragments, active exposure, or sharp edges can be flagged so providers understand urgency.",
      },
      {
        icon: "cloud-fog",
        title: "Seal Failure",
        text: "Fogging between panes can indicate insulated glass failure that may require a measured replacement unit.",
      },
      {
        icon: "ruler",
        title: "Glass Matching",
        text: "Tint, grid, tempered glass, low-e coating, and location may affect ordering and availability.",
      },
    ],
  },
  hardware: {
    detailImage: "img/services/detail-frame-hardware.webp",
    detailAlt: "Technician adjusting window latches, balances, hinges, and frame hardware on a residential window",
    visualTitle: "Better notes for parts, operation, and repair decisions",
    visualText:
      "Hardware problems depend on the window type, age, part availability, and frame condition. A detailed request helps providers know whether to inspect, adjust, source parts, or recommend replacement after evaluation.",
    stats: ["Lock and latch symptoms", "Sash movement notes", "Parts and frame condition"],
    providerNeeds: ["Window style and operation problem", "Close-up photos of locks, hinges, or balances", "Whether the sash drops, sticks, or will not lock", "Visible brand markings or part numbers"],
    homeownerPrep: ["Do not force stuck hardware", "Mention security concerns clearly", "Ask if parts are standard or special order", "Confirm whether repair is guaranteed after inspection"],
    scopeCards: [
      {
        icon: "settings",
        title: "Operation Diagnosis",
        text: "Providers may look at alignment, balances, rollers, cranks, hinges, tracks, and weatherstrip condition.",
      },
      {
        icon: "lock-keyhole",
        title: "Security Function",
        text: "Broken locks, loose latches, and windows that will not close can be routed as priority concerns.",
      },
      {
        icon: "package-search",
        title: "Part Availability",
        text: "Older windows may need part matching, model identification, or a realistic repair-versus-replace discussion.",
      },
    ],
  },
  weatherproofing: {
    detailImage: "img/services/detail-weatherproofing.webp",
    detailAlt: "Provider checking window drafts and applying weatherstripping around a residential window",
    visualTitle: "Draft and leak requests should show when, where, and how",
    visualText:
      "Air leaks and water intrusion can come from seals, caulk, flashing, frame movement, or surrounding wall conditions. A stronger request gives providers the pattern of the issue instead of only saying the window feels cold.",
    stats: ["Draft pattern notes", "Seal and caulk context", "Comfort-focused follow-up"],
    providerNeeds: ["Where the draft or leak appears", "Weather conditions when it happens", "Photos of caulk, sill, and trim", "Known condensation or staining patterns"],
    homeownerPrep: ["Note seasonal changes", "Do not seal active water paths blindly", "Ask what materials will be used", "Clarify expected improvement and warranty limits"],
    scopeCards: [
      {
        icon: "wind",
        title: "Air Movement",
        text: "Providers may check weatherstripping, sash contact, gaps, and whether the problem is localized or room-wide.",
      },
      {
        icon: "droplets",
        title: "Water Intrusion",
        text: "Sill stains, wet trim, exterior cracks, and repeated leaks help distinguish window issues from envelope issues.",
      },
      {
        icon: "gauge",
        title: "Comfort Options",
        text: "Sealing, maintenance, repair, or replacement can be discussed depending on inspection results.",
      },
    ],
  },
  emergency: {
    detailImage: "img/services/detail-emergency.webp",
    detailAlt: "Damaged residential window temporarily covered at dusk while awaiting local service",
    visualTitle: "Urgent requests need safety-first details",
    visualText:
      "When a window is broken, open, or storm-damaged, providers need to know whether the home is exposed, whether glass is loose, and whether temporary protection is needed before permanent repair can be planned.",
    stats: ["Exposure and safety notes", "Temporary protection options", "Provider availability routing"],
    providerNeeds: ["Current safety risk and weather exposure", "Photos that avoid broken glass handling", "Access instructions and timing", "Whether board-up, cleanup, or measurement is needed"],
    homeownerPrep: ["Call emergency services for immediate danger", "Keep the area clear", "Avoid touching damaged glass", "Remember availability and response times are not guaranteed"],
    scopeCards: [
      {
        icon: "siren",
        title: "Urgency Sorting",
        text: "The request can separate unsafe openings from less urgent cracked panes so providers can respond appropriately.",
      },
      {
        icon: "panel-top",
        title: "Temporary Cover",
        text: "Board-up, film, or secured covering may be discussed when permanent glass or sash work cannot happen immediately.",
      },
      {
        icon: "cloud-lightning",
        title: "Storm Context",
        text: "Weather, impact, or break-in details can help providers understand access, cleanup, and follow-up needs.",
      },
    ],
  },
  commercial: {
    detailImage: "img/services/detail-commercial.webp",
    detailAlt: "Local provider measuring storefront glass for a small business window service request",
    visualTitle: "Commercial requests need access, authorization, and timing",
    visualText:
      "Business window work often depends on operating hours, tenant approvals, storefront exposure, and commercial insurance. A clear request helps providers understand the property role, glass location, urgency, and scheduling constraints.",
    stats: ["Storefront and office context", "Business-hour access notes", "Authorization reminders"],
    providerNeeds: ["Business type and property role", "Glass location and access constraints", "Photos of storefront, frame, or door glass", "Preferred service window or after-hours need"],
    homeownerPrep: ["Confirm landlord or manager approval", "Verify commercial insurance", "Ask about business-hour disruption", "Document written estimate and scope"],
    scopeCards: [
      {
        icon: "store",
        title: "Storefront Needs",
        text: "Large panes, door glass, frames, and public-facing damage can be described before a provider visit.",
      },
      {
        icon: "calendar-clock",
        title: "Scheduling Fit",
        text: "After-hours access, tenant coordination, vacant units, and customer traffic can be included in the request.",
      },
      {
        icon: "file-badge",
        title: "Commercial Checks",
        text: "Insurance, building rules, permits, and authorization should be verified before hiring any provider.",
      },
    ],
  },
};

function qs(selector, scope = document) {
  return scope.querySelector(selector);
}

function qsa(selector, scope = document) {
  return Array.from(scope.querySelectorAll(selector));
}

function setText(selector, value) {
  qsa(selector).forEach((node) => {
    node.textContent = value;
  });
}

function setHref(selector, value) {
  qsa(selector).forEach((node) => {
    node.setAttribute("href", value);
  });
}

function applyConfig() {
  setText("[data-brand-name]", siteConfig.companyName);
  setText("[data-brand-label]", siteConfig.brandLabel);
  setText("[data-email]", siteConfig.email);
  setText("[data-website]", siteConfig.domain);
  setText("[data-phone]", siteConfig.phone);
  setText("[data-phone-label]", siteConfig.phoneLabel);
  setText("[data-address]", siteConfig.address);
  setText("[data-footer-text]", siteConfig.footerText);
  setText("[data-disclaimer]", disclaimerText);
  setText("[data-footer-company-line]", `${siteConfig.companyName} - ${siteConfig.address} - ${siteConfig.companyId}`);
  setText("[data-copyright]", `Copyright ${new Date().getFullYear()} ${siteConfig.companyName}. ${siteConfig.copyright}`);
  setHref("[data-email-href]", `mailto:${siteConfig.email}`);
  setHref("[data-phone-href]", `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`);
  setHref("[data-website-href]", siteConfig.website);
}

function serviceCard(service) {
  return `
    <a class="service-card" href="${service.url}" data-reveal>
      <img src="${service.image}" alt="${service.title}">
      <span class="service-card-content">
        <small>${service.number} / ${service.shortTitle}</small>
        <h3>${service.title}</h3>
        <p>${service.summary}</p>
        <span class="arrow-link">View service <i data-lucide="arrow-up-right"></i></span>
      </span>
    </a>
  `;
}

function renderServiceCards() {
  qsa("[data-services-grid]").forEach((grid) => {
    const limit = Number(grid.dataset.limit || serviceOrder.length);
    grid.innerHTML = serviceOrder.slice(0, limit).map((key) => serviceCard(services[key])).join("");
  });
}

function renderServicePage() {
  const key = document.body.dataset.service;
  if (!key || !services[key]) return;

  const service = services[key];
  const enrichment = serviceEnrichment[key] || {};
  document.title = `${service.title} | ${siteConfig.companyName}`;
  setText("[data-service-title]", service.title);
  setText("[data-service-summary]", service.summary);
  setText("[data-service-hero]", service.hero);
  setText("[data-service-number]", service.number);

  const heroImage = qs("[data-service-image]");
  if (heroImage) {
    heroImage.setAttribute("src", service.image);
    heroImage.setAttribute("alt", service.title);
  }

  const included = qs("[data-service-included]");
  if (included) {
    included.innerHTML = service.included
      .map(
        (item, index) => `
          <li>
            <span class="rich-icon"><i data-lucide="${serviceIconPool[index % serviceIconPool.length]}"></i></span>
            <span>${item}</span>
          </li>
        `
      )
      .join("");
  }

  const details = qs("[data-service-details]");
  if (details) {
    details.innerHTML = service.details
      .map(
        (item) => `
          <section class="detail-block" data-reveal>
            <h3>${item.heading}</h3>
            <p>${item.text}</p>
          </section>
        `
      )
      .join("");

    if (enrichment.detailImage) {
      const stats = enrichment.stats
        .map((item) => `<span><i data-lucide="check-circle-2"></i>${item}</span>`)
        .join("");
      const providerNeeds = enrichment.providerNeeds
        .map((item) => `<li><i data-lucide="arrow-up-right"></i><span>${item}</span></li>`)
        .join("");
      const homeownerPrep = enrichment.homeownerPrep
        .map((item) => `<li><i data-lucide="badge-check"></i><span>${item}</span></li>`)
        .join("");
      const scopeCards = enrichment.scopeCards
        .map(
          (item) => `
            <div class="scope-card">
              <span class="rich-icon rich-icon-large"><i data-lucide="${item.icon}"></i></span>
              <h4>${item.title}</h4>
              <p>${item.text}</p>
            </div>
          `
        )
        .join("");

      details.insertAdjacentHTML(
        "beforeend",
        `
          <section class="detail-block service-visual-block" data-reveal>
            <div class="service-visual-media">
              <img src="${enrichment.detailImage}" alt="${enrichment.detailAlt}">
            </div>
            <div class="service-visual-copy">
              <h3>${enrichment.visualTitle}</h3>
              <p>${enrichment.visualText}</p>
              <div class="service-stat-row">${stats}</div>
            </div>
          </section>
          <section class="detail-block service-context-block" data-reveal>
            <h3>Details that make the match stronger</h3>
            <div class="context-grid">
              <div class="context-panel">
                <h4>What providers may need</h4>
                <ul>${providerNeeds}</ul>
              </div>
              <div class="context-panel">
                <h4>What homeowners can prepare</h4>
                <ul>${homeownerPrep}</ul>
              </div>
            </div>
          </section>
          <section class="scope-card-grid" data-reveal>
            ${scopeCards}
          </section>
        `
      );
    }
  }

  const timeline = qs("[data-service-timeline]");
  if (timeline) {
    timeline.innerHTML = service.timeline.map((item, index) => `<li><strong>0${index + 1}</strong>${item}</li>`).join("");
  }

  const faqs = qs("[data-service-faqs]");
  if (faqs) {
    faqs.innerHTML = service.faqs
      .map(
        (item) => `
          <li>
            <span class="rich-icon rich-icon-small"><i data-lucide="help-circle"></i></span>
            <span>${item}</span>
          </li>
        `
      )
      .join("");
  }
}

function setActiveNav() {
  const file = location.pathname.split("/").pop() || "index.html";
  const isServicePage = serviceOrder.some((key) => services[key].url === file) || file === "service-detail.html";
  qsa("[data-nav] a").forEach((link) => {
    const href = link.getAttribute("href");
    if (href === file || (isServicePage && href === "services.html")) {
      link.setAttribute("aria-current", "page");
    }
  });
}

function serviceDropdownItems(extraClass = "") {
  return serviceOrder
    .map((key) => {
      const service = services[key];
      return `<a class="${extraClass}" href="${service.url}"><span>${service.shortTitle}</span><small>${service.number}</small></a>`;
    })
    .join("");
}

function setupServiceDropdowns() {
  qsa(".nav[data-nav]").forEach((nav) => {
    const servicesLink = Array.from(nav.children).find(
      (node) => node.matches && node.matches('a[href="services.html"]')
    );
    if (!servicesLink) return;

    const dropdown = document.createElement("div");
    dropdown.className = "nav-dropdown";
    dropdown.innerHTML = `
      <span class="nav-dropdown-head">
        <a href="services.html">Services</a>
        <button class="nav-dropdown-toggle" type="button" aria-label="Open services list">
          <i data-lucide="chevron-down"></i>
        </button>
      </span>
      <div class="nav-dropdown-menu">
        <a class="nav-dropdown-overview" href="services.html">
          <span>All services</span>
          <i data-lucide="arrow-up-right"></i>
        </a>
        <div class="nav-dropdown-list">
          ${serviceDropdownItems("nav-dropdown-item")}
        </div>
      </div>
    `;
    servicesLink.replaceWith(dropdown);
  });

  qsa(".menu-links[data-nav]").forEach((menu) => {
    const servicesLink = Array.from(menu.children).find(
      (node) => node.matches && node.matches('a[href="services.html"]')
    );
    if (!servicesLink) return;

    const dropdown = document.createElement("div");
    dropdown.className = "menu-dropdown";
    dropdown.innerHTML = `
      <button class="menu-dropdown-toggle" type="button" data-service-menu-toggle aria-expanded="false">
        <span>Services</span>
        <i data-lucide="chevron-down"></i>
      </button>
      <div class="menu-dropdown-list" hidden>
        <a class="menu-dropdown-overview" href="services.html">All services <i data-lucide="arrow-up-right"></i></a>
        ${serviceDropdownItems("menu-dropdown-item")}
      </div>
    `;
    servicesLink.replaceWith(dropdown);
  });

  qsa("[data-service-menu-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
      const dropdown = button.closest(".menu-dropdown");
      const list = qs(".menu-dropdown-list", dropdown);
      const isOpen = dropdown.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
      if (list) list.hidden = !isOpen;
    });
  });
}

function setupHeader() {
  const header = qs(".site-header");
  if (!header) return;
  const solidPages = !document.body.classList.contains("has-hero");
  if (solidPages) header.classList.add("is-solid");
  const update = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
}

function renderCompanyInfoOverlay() {
  if (qs('[data-overlay="company-info"]')) return;

  const overlay = document.createElement("div");
  overlay.className = "company-info-overlay";
  overlay.dataset.overlay = "company-info";
  overlay.dataset.clickClose = "";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-labelledby", "company-info-title");
  overlay.innerHTML = `
    <div class="company-info-panel">
      <button class="icon-btn company-info-close" data-close type="button" aria-label="Close company information">
        <i data-lucide="x"></i>
      </button>
      <div class="company-info-head">
        <a class="brand" href="index.html">
          <span class="brand-mark"></span>
          <span class="brand-text">
            <span class="brand-name">${siteConfig.companyName}</span>
            <span class="brand-tagline">${siteConfig.brandLabel}</span>
          </span>
        </a>
        <span class="company-info-badge">Free homeowner assistance platform</span>
      </div>
      <div class="company-info-body">
        <div>
          <p class="section-kicker">About</p>
          <h2 id="company-info-title">Fast window service matching without pretending to be the contractor.</h2>
          <p>
            ${siteConfig.companyName} helps homeowners describe window installation, repair, replacement,
            weatherproofing, emergency, and commercial requests so independent local providers can follow up
            with availability, inspection, and estimate options.
          </p>
          <p>
            We are an aggregator, not a company that performs the contracted work. Homeowners should verify
            provider license, insurance, written scope, pricing, and warranty terms before hiring.
          </p>
        </div>
        <div class="company-info-contact">
          <span>Contact</span>
          <a href="tel:${siteConfig.phone.replace(/[^+\d]/g, "")}"><i data-lucide="phone-call"></i>${siteConfig.phone}</a>
          <a href="mailto:${siteConfig.email}"><i data-lucide="mail"></i>${siteConfig.email}</a>
          <a href="${siteConfig.website}"><i data-lucide="globe"></i>${siteConfig.domain}</a>
          <p><i data-lucide="map-pin"></i>${siteConfig.address}</p>
        </div>
      </div>
      <div class="company-info-actions">
        <a class="btn btn-primary" href="contact.html">Request a quote <i data-lucide="arrow-up-right"></i></a>
        <a class="btn btn-dark" href="services.html">View services</a>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
}

function setupOverlays() {
  qsa("[data-open]").forEach((button) => {
    button.addEventListener("click", () => {
      const isDesktopMenuButton = button.dataset.open === "menu" && window.matchMedia("(min-width: 821px)").matches;
      const overlayName = isDesktopMenuButton ? "company-info" : button.dataset.open;
      const target = qs(`[data-overlay="${overlayName}"]`);
      if (!target) return;
      if (overlayName === "menu") closeServiceMenuDropdowns(target);
      target.classList.add("is-open");
      document.body.classList.add("is-locked");
      const input = qs("input", target);
      if (input) setTimeout(() => input.focus(), 260);
      const closeButton = qs("[data-close]", target);
      if (!input && closeButton) setTimeout(() => closeButton.focus(), 160);
    });
  });

  qsa("[data-close]").forEach((button) => {
    button.addEventListener("click", () => closeOverlay(button.closest("[data-overlay]")));
  });

  qsa("[data-click-close]").forEach((overlay) => {
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay) closeOverlay(overlay);
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") qsa("[data-overlay].is-open").forEach(closeOverlay);
  });
}

function closeServiceMenuDropdowns(scope = document) {
  qsa(".menu-dropdown", scope).forEach((dropdown) => {
    dropdown.classList.remove("is-open");
    const button = qs("[data-service-menu-toggle]", dropdown);
    const list = qs(".menu-dropdown-list", dropdown);
    if (button) button.setAttribute("aria-expanded", "false");
    if (list) list.hidden = true;
  });
}

function closeOverlay(target) {
  if (!target) return;
  target.classList.remove("is-open");
  if (target.dataset.overlay === "menu") closeServiceMenuDropdowns(target);
  if (!qs("[data-overlay].is-open")) document.body.classList.remove("is-locked");
}

function splitRevealText() {
  qsa(".text-reveal").forEach((node) => {
    if (node.dataset.splitDone) return;
    node.dataset.splitDone = "true";
    node.innerHTML = node.textContent
      .trim()
      .split(/\s+/)
      .map((word) => `<span class="word"><span>${word}</span></span>`)
      .join(" ");
  });
}

function setupAnimations() {
  splitRevealText();

  if (window.gsap) {
    if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
    gsap.from(".text-reveal .word > span", {
      yPercent: 110,
      rotation: -4,
      opacity: 0,
      duration: 1.05,
      ease: "power4.out",
      stagger: 0.035,
      delay: 0.12,
    });
    gsap.from(".hero-copy, .hero-actions, .breadcrumbs", {
      y: 36,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.12,
      delay: 0.45,
    });
    qsa("[data-reveal]").forEach((node) => {
      gsap.to(node, {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
          trigger: node,
          start: "top 84%",
        },
      });
    });
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18 }
    );
    qsa("[data-reveal]").forEach((node) => observer.observe(node));
    qsa(".text-reveal .word > span").forEach((node) => (node.style.transform = "translateY(0)"));
  }
}

function setupLenis() {
  if (!window.Lenis) return;
  const lenis = new Lenis({
    duration: 1.08,
    smoothWheel: true,
    wheelMultiplier: 0.85,
  });
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

function setupForms() {
  qsa("[data-contact-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const successText = `Thank you. ${siteConfig.companyName} received your request draft. A local provider may contact you soon, and you can also reach us at ${siteConfig.email}.`;
      const message = qs(".success-message", form.parentElement);
      if (message) {
        message.textContent = successText;
        message.classList.remove("is-visible");
      }

      const modal = qs('[data-overlay="request-success"]');
      if (modal) {
        const modalMessage = qs("[data-success-message]", modal);
        const modalEmail = qs("[data-success-email]", modal);
        if (modalMessage) modalMessage.textContent = successText;
        if (modalEmail) {
          modalEmail.textContent = siteConfig.email;
          modalEmail.setAttribute("href", `mailto:${siteConfig.email}`);
        }
        modal.classList.add("is-open");
        document.body.classList.add("is-locked");
        const closeButton = qs("[data-close]", modal);
        if (closeButton) setTimeout(() => closeButton.focus(), 120);
      } else if (message) {
        message.classList.add("is-visible");
      }
      form.reset();
      if (window.lucide) window.lucide.createIcons();
    });
  });
}

function setupSearch() {
  const form = qs("[data-search-form]");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = qs("input", form);
    const query = input.value.trim().toLowerCase();
    const match = serviceOrder.find((key) => {
      const service = services[key];
      return service.title.toLowerCase().includes(query) || service.summary.toLowerCase().includes(query);
    });
    if (match) location.href = services[match].url;
  });
}

function setupFloatingCta() {
  let cta = qs(".floating-cta");
  if (!cta) {
    cta = document.createElement("a");
    cta.className = "floating-cta";
    document.body.appendChild(cta);
  }

  cta.setAttribute("href", `tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`);
  cta.setAttribute("aria-label", `${siteConfig.phoneLabel}: ${siteConfig.phone}`);
  cta.innerHTML = `
    <span class="floating-cta-icon"><i data-lucide="phone-call"></i></span>
    <span class="floating-cta-label">Call</span>
  `;
  document.body.classList.add("has-floating-cta");

  const update = () => {
    cta.classList.toggle("is-visible", window.scrollY > 96);
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  renderServiceCards();
  renderServicePage();
  setupServiceDropdowns();
  setActiveNav();
  setupHeader();
  renderCompanyInfoOverlay();
  setupOverlays();
  setupForms();
  setupSearch();
  setupFloatingCta();
  setupLenis();
  setupAnimations();
  if (window.lucide) window.lucide.createIcons();
});
