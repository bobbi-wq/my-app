import { useState, useEffect } from "react";

const MODULES = [
  {
    id: 1, title: "Landscape Design Foundations", subtitle: "The visual and spatial language of outdoor living",
    lesson: [
      "Landscape design is the intentional practice of shaping outdoor environments to serve both human experience and natural harmony. Unlike interior design, landscape design must account for living systems — plants that grow, seasons that shift, sun that moves — while creating spaces that feel beautiful, functional, and emotionally resonant from the first visit.",
      "Every great outdoor living space is built on six design principles: Unity (the space feels like one cohesive environment), Balance (visual weight is distributed with intention), Scale & Proportion (elements relate correctly to the home and the person), Rhythm (repetition of materials or forms creates movement), Focalization (the eye is guided toward a destination), and Simplicity (restraint creates elegance — more is often less in luxury design).",
      "At the foundation of all design is the relationship between hardscape and softscape — structure and life. The best outdoor environments layer these elements so that architecture and nature feel inseparable. This is the essence of what Rising Tide creates: not just a beautiful yard, but an extension of the home that becomes a place people genuinely live in."
    ],
    keyTerms: [
      { term: "Hardscape", def: "All non-living structural elements: patios, walls, walkways, pergolas, fire features, and pools." },
      { term: "Softscape", def: "All living landscape elements: trees, shrubs, groundcovers, turf, and perennials." },
      { term: "Focal Point", def: "A deliberate visual destination that draws the eye and anchors a space — a fire feature, specimen tree, or water element." },
      { term: "Axis", def: "An imaginary line that organizes space. Design aligned along an axis feels intentional and architecturally connected." },
      { term: "Scale", def: "The size of an element relative to its surroundings. Poor scale is one of the most common design mistakes in residential landscapes." },
      { term: "Unity", def: "The quality of a design reading as one cohesive environment — achieved through consistent materials, colors, and plant palettes." },
      { term: "Circulation", def: "How people move through a space — pathways, sight lines, and the flow from one area to the next." },
      { term: "Rhythm", def: "Repetition of forms, materials, or plants that creates visual flow and design intentionality." }
    ],
    whyItMatters: "When you understand design principles, you can speak intelligently with clients about why something looks right — or doesn't. You stop being someone who takes orders and start being a trusted design advisor. Clients who work with design-led teams make better decisions, invest with more confidence, and refer more enthusiastically.",
    rtApplication: "At Rising Tide, design principles guide every phase — from the first site visit through the final planting. When a client asks 'why does this feel expensive?' the answer is usually excellent scale, strong focalization, and material unity. Use these concepts in discovery: 'What feeling do you want when you walk outside?' is a focalization and unity question in disguise.",
    mistakes: ["Treating design principles as academic — they are practical tools for every client conversation.", "Ignoring scale: oversized furniture in small spaces, or tiny plantings next to a large pergola.", "Lacking a focal point: spaces without a visual anchor feel unresolved and incomplete.", "Over-designing: too many elements, materials, or plant species breaks unity and reads as chaotic.", "Separating hardscape from softscape in planning — they must be designed together."],
    quiz: [
      { q: "Which design principle ensures a space reads as one cohesive environment?", opts: ["Rhythm", "Balance", "Unity", "Focalization"], a: 2 },
      { q: "Hardscape refers to which type of elements?", opts: ["Trees and shrubs", "Non-living structural elements", "Gravel and mulch only", "Plants and turf"], a: 1 },
      { q: "The plants in a client's space are tiny next to a massive pergola. Which principle is broken?", opts: ["Rhythm", "Simplicity", "Scale & Proportion", "Axis"], a: 2 },
      { q: "Which principle creates visual movement and flow through repetition?", opts: ["Focalization", "Rhythm", "Circulation", "Unity"], a: 1 },
      { q: "A fire feature placed at the end of a long sight line from the kitchen door is an example of:", opts: ["Balance", "Softscape layering", "Focalization", "Scale"], a: 2 }
    ],
    assignment: "Walk through three outdoor spaces this week — one you admire, one that feels 'off,' and your own home or office. For each, identify: What is the focal point? Is the scale appropriate? Does the space feel unified or fragmented? Write three sentences about each space using the design vocabulary from this module.",
    cheatSheet: ["UNITY → consistent materials + palette = cohesive environment", "SCALE → elements must relate correctly to the home and the person", "FOCAL POINT → every space needs a visual destination", "HARDSCAPE → structure (patios, walls, pergolas, pools)", "SOFTSCAPE → life (trees, shrubs, groundcovers)", "RHYTHM → repetition creates flow and intentionality", "AXIS → aligned to home's architecture = intentional", "SIMPLICITY → restraint is luxury — edit ruthlessly"]
  },
  {
    id: 2, title: "Designer, Architect & Contractor", subtitle: "Understanding roles so you can position Rising Tide with confidence",
    lesson: [
      "In the landscape industry, titles are used inconsistently — and clients are often confused about what they're buying. Understanding the difference between a Landscape Designer, Landscape Architect, and a Design-Build Contractor is essential for positioning Rising Tide accurately and helping clients understand why our model is different.",
      "A Landscape Architect (LA) holds a state license requiring a four-year accredited degree, examination, and ongoing education. They are legally permitted to stamp grading plans, drainage designs, and structural elements — required on commercial projects or when permits demand engineered drawings. A Landscape Designer typically holds a relevant degree but is not licensed to stamp engineered drawings. They excel in planting design, space planning, and material selection for residential projects.",
      "A Design-Build Contractor like Rising Tide brings design and construction together — meaning the same team that creates your vision builds it. This eliminates handoff errors, accelerates the process, and creates accountability from concept through installation. Clients get one point of contact, one vision, and one team accountable for the entire outcome."
    ],
    keyTerms: [
      { term: "Landscape Architect (LA)", def: "A licensed professional who can stamp engineered drawings for grading, drainage, and structural landscape elements." },
      { term: "Landscape Designer", def: "A trained designer (not licensed) specializing in residential planting and space design — not permitted to stamp structural plans." },
      { term: "Design-Build", def: "A delivery model where one company handles both the design and construction of a project, eliminating handoff gaps." },
      { term: "Stamped Drawings", def: "Engineering drawings signed by a licensed professional, required for permitting complex grading, structural, or drainage work." },
      { term: "ASLA", def: "American Society of Landscape Architects — the professional association for licensed LAs." },
      { term: "Scope of Work", def: "The defined list of all work included in a project agreement — critical for managing expectations." },
      { term: "Design Intent", def: "The designer's vision for how a space will look, feel, and function — guides every decision through construction." }
    ],
    whyItMatters: "Clients will often ask 'Are you a landscape architect?' or compare Rising Tide to a designer they found online. Understanding the distinctions lets you answer confidently, position our design-build model as an advantage, and know when to involve a licensed LA for complex projects requiring stamped drawings.",
    rtApplication: "Rising Tide operates as a design-build company. Our design process is led by trained professionals who understand both design and construction implications of every decision. When permits require stamped drawings (complex drainage, retaining walls over 4 feet, pool-adjacent structures), we coordinate with a licensed LA. Otherwise, our in-house design capability is a key differentiator — one vision, one team.",
    mistakes: ["Overclaiming: never tell a client we are 'licensed landscape architects' unless that's specifically true.", "Underpositioning: don't minimize our design capability — we produce design-level work that many designers cannot match.", "Ignoring when an LA is needed — complex grading, drainage engineering, or HOA-required stamped plans.", "Confusing 'designer' with 'decorator' — design is spatial, functional, and technical, not just aesthetic.", "Failing to explain the design-build advantage — most clients don't know why it matters until you tell them."],
    quiz: [
      { q: "Who is legally permitted to stamp engineered drawings for grading and drainage?", opts: ["Any experienced landscape contractor", "A licensed Landscape Architect", "A Landscape Designer with 10+ years experience", "A certified horticulturist"], a: 1 },
      { q: "Rising Tide operates primarily as a:", opts: ["Pure design firm", "Licensed LA practice", "Design-Build company", "General contractor"], a: 2 },
      { q: "A client needs stamped drawings for a complex drainage design required by their HOA. What should Rising Tide do?", opts: ["Proceed without stamps", "Decline the project", "Coordinate with a licensed LA for the stamped plans", "Have the client hire a separate engineer independently"], a: 2 },
      { q: "The primary advantage of the design-build model is:", opts: ["Lower investment", "Faster permits", "One team handles design and construction, eliminating handoff errors", "More design options"], a: 2 },
      { q: "A Landscape Designer (not a Landscape Architect) is best suited for:", opts: ["Commercial site engineering", "Residential planting and space design", "Structural retaining wall engineering", "Grading permits"], a: 1 }
    ],
    assignment: "Research three other outdoor living companies in the Arizona market. For each, identify: Are they a landscape architect, landscape designer, or design-build contractor? How do they describe their design process? Write a one-paragraph summary of how Rising Tide's model differs — using language you'd actually say to a client.",
    cheatSheet: ["LA = licensed, can stamp drawings, required for complex engineering", "Designer = trained, not licensed, residential focus", "Design-Build = design + construction under one roof (Rising Tide model)", "Stamped drawings = needed for complex permits, HOA requirements", "Always ask: does this project need an LA?", "Design-Build advantage: one vision, one team, no handoffs", "Never overclaim licensing — know what we are and own it confidently"]
  },
  {
    id: 3, title: "Site Analysis", subtitle: "Read the land before you design — every time",
    lesson: [
      "Site analysis is the non-negotiable first step before any design recommendation is made. In Arizona, skipping site analysis doesn't just lead to design errors — it can mean a pool that floods its own equipment pad, a pergola that channels rain onto a patio, or a kitchen that's unusable at 3pm because of brutal west-sun exposure. Reading the land is how we protect the client's investment and set ourselves up for a design that actually works.",
      "A proper site analysis covers eight key dimensions: sun and shade patterns (the sun's path changes dramatically from summer to winter in Arizona), existing drainage patterns (where does water go during a monsoon?), soil composition (Arizona is heavily caliche — a concrete-like calcium carbonate layer that stops drainage and blocks root growth), prevailing wind direction, utility locations, views worth preserving or screening, access points for construction, and existing vegetation worth keeping.",
      "Site analysis is also the moment to identify constraints that affect design scope and investment — a caliche layer 18 inches down, a slope that requires retaining before a level patio is possible, or a utility easement that limits pool placement. Surfacing these early prevents scope surprises mid-project and positions you as the expert who sees what others miss."
    ],
    keyTerms: [
      { term: "Caliche", def: "A hardened calcium carbonate layer common in Arizona soils. Blocks drainage, restricts root growth, and must be broken through for many plantings and drainage systems." },
      { term: "Drainage Plane", def: "The direction water flows across a site. All hardscape must be graded away from structures at a minimum 2% slope." },
      { term: "Sun Path", def: "The arc the sun travels across the sky — changes seasonally and determines shade patterns on the site." },
      { term: "Setback", def: "The minimum distance a structure must be from a property line, per local zoning codes." },
      { term: "Utility Easement", def: "A strip of land where underground utilities run — no permanent structures may be built over easements." },
      { term: "Prevailing Wind", def: "The dominant wind direction for a site. In the Phoenix area, summer monsoon winds often come from the south-southeast." },
      { term: "Finished Grade (FG)", def: "The final elevation of the ground surface after grading and construction." },
      { term: "Sight Line", def: "The view corridor from a window, door, or seating area — to be preserved, enhanced, or screened." }
    ],
    whyItMatters: "Every design decision is a site analysis decision in disguise. A covered patio that faces west without a plan for afternoon sun is a site analysis failure. A planting area installed above a shallow caliche layer that kills every tree within two years is a site analysis failure. Getting this right is how Rising Tide earns trust — and avoids costly warranty situations.",
    rtApplication: "Site analysis happens during the consultation visit. Every Rising Tide team member should walk the site with intention: look up (sun exposure), look down (drainage slope), look out (views), and look underground (know where utilities and caliche are). Use the Site Analysis Checklist before every design begins. Flag constraints in writing so the client understands what the site requires — not just what they want.",
    mistakes: ["Skipping the site visit and designing from a satellite image alone — you will miss critical constraints.", "Not checking for caliche — assume it exists until proven otherwise.", "Ignoring west-facing sun exposure in Arizona — afternoon shade is one of the most valuable design assets here.", "Failing to locate utilities before placing pools, trees, or underground drainage.", "Not documenting existing drainage patterns — this is the source of most post-installation flooding complaints."],
    quiz: [
      { q: "What is caliche?", opts: ["A type of Arizona native plant", "A hardened calcium carbonate soil layer that blocks drainage and root growth", "A gravel base material used under pavers", "A local term for decomposed granite"], a: 1 },
      { q: "What is the minimum recommended slope for hardscape draining away from a structure?", opts: ["0.5%", "1%", "2%", "5%"], a: 2 },
      { q: "Before recommending tree placement near a pool, what site factor should you check first?", opts: ["Sun path", "Caliche depth and utility locations", "HOA rules", "Prevailing wind"], a: 1 },
      { q: "Which direction of sun exposure requires the most careful design attention in Arizona?", opts: ["North", "East", "South", "West"], a: 3 },
      { q: "A utility easement affects design by:", opts: ["Requiring stamped drawings", "Restricting where permanent structures can be built", "Adding 10% to project investment", "Requiring HOA approval"], a: 1 }
    ],
    assignment: "Conduct a full site analysis of your own home or a colleague's property using the Rising Tide Site Analysis Checklist. Document: sun angles at 8am, 12pm, and 4pm; where water flows during rain; any drainage issues; existing trees worth preserving; and the three best and three worst views from the primary indoor living space. Bring your findings to share with the team.",
    cheatSheet: ["ALWAYS check: sun path, drainage, caliche, utilities, setbacks, access", "West sun = most brutal in AZ — design shade intentionally", "Caliche: assume present, test depth before planting trees or installing drainage", "2% minimum slope away from all structures", "Document drainage patterns before design begins", "Call 811 before any excavation — locate utilities first", "Sight lines: preserve, enhance, or screen with intention", "Constraints → disclose early → scope accordingly"]
  },
  {
    id: 4, title: "Client Vision Extraction", subtitle: "Listen for the life they want, not just the features they describe",
    lesson: [
      "The most important skill in luxury design sales is not knowing every plant species or paver option — it's knowing how to draw out a client's true vision. Most clients come to us knowing they want 'something nicer,' but they cannot yet articulate why their current outdoor space fails them or what they truly want from a new one. Our job is to make the invisible visible.",
      "Client vision extraction moves through three layers: the practical (what do they do outside — or wish they did?), the emotional (how do they want to feel in the space?), and the aspirational (what does this space represent for their life and family?). Feature requests live at the practical layer. The vision lives deeper. A client who says 'I want an outdoor kitchen' might actually be saying 'I want to be able to host my family without leaving my guests.'",
      "Use open-ended discovery questions, observe their current space with curiosity, and listen for the words they repeat. When a client says 'calm,' 'resort feel,' or 'low maintenance' — those are design direction words. Write them down. They will guide every material selection, every planting recommendation, and every presentation moment."
    ],
    keyTerms: [
      { term: "Vision Extraction", def: "The discovery process of uncovering a client's true goals, lifestyle needs, and emotional drivers for their outdoor space." },
      { term: "Design Brief", def: "A written summary of client goals, site constraints, must-haves, investment parameters, and timeline — created after discovery." },
      { term: "Decision Maker", def: "The person or persons who have final approval authority on design decisions and investment." },
      { term: "Lifestyle Driver", def: "The underlying daily behavior that shapes the design — entertaining, family meals, morning coffee, dog space, exercise." },
      { term: "Investment Parameter", def: "The client's realistic range for the project — not just what they say, but what the project requires given their vision." },
      { term: "Mood Vocabulary", def: "The emotional and sensory words a client uses to describe their desired space: calm, resort, natural, dramatic, minimal, lush." },
      { term: "Must-Have vs. Nice-to-Have", def: "Distinguishing between non-negotiable elements and desirable additions that may be phased based on investment." }
    ],
    whyItMatters: "Clients who feel understood refer. Clients who feel processed leave. If we jump to solutions before we truly understand the vision, we design the wrong space with the right materials. Vision extraction is the foundation of a proposal that feels personal — and a client who says 'this is exactly what I was imagining' after seeing the design.",
    rtApplication: "The Rising Tide consultation is a vision extraction meeting, not a sales pitch. Come prepared with open-ended questions, a notebook, and genuine curiosity. Walk the site together — most clients reveal their real vision when standing in the space. After the consultation, complete a Design Brief capturing their lifestyle, mood vocabulary, must-haves, and investment parameters. This document drives everything from design to presentation.",
    mistakes: ["Leading with a feature list before asking questions — you'll end up selling them something, not designing for them.", "Accepting the first answer: when a client says 'a patio and some plants,' ask why — the real vision is one layer deeper.", "Ignoring the decision-making dynamic — if both partners are present, learn what matters to each of them.", "Skipping investment discovery — not knowing the investment range leads to designs that miss the mark.", "Forgetting to ask about what they DON'T want — negatives are as revealing as positives."],
    quiz: [
      { q: "A client says 'I just want a nicer outdoor space.' The best next question is:", opts: ["What's your investment range?", "Have you seen any designs you like?", "What do you wish you could do outside that you can't do now?", "What kind of plants do you like?"], a: 2 },
      { q: "The Design Brief serves as:", opts: ["A contract addendum", "A written summary of client goals that guides design and presentation", "A list of standard features", "The permit application"], a: 1 },
      { q: "Which of the following is a 'mood vocabulary' word?", opts: ["Fire pit", "12x24 paver", "Resort feel", "Outdoor kitchen"], a: 2 },
      { q: "A client mentions 'resort feel' twice during the consultation. You should:", opts: ["Note it and look up resort imagery", "Suggest a pool immediately", "Ask what 'resort feel' means to them specifically", "Both note it and ask what it means to them"], a: 3 },
      { q: "During a consultation, the wife mentions low maintenance three times but the husband wants a large vegetable garden. What should you do?", opts: ["Default to the wife's preference", "Ignore the conflict and present both", "Acknowledge the difference and help them reach alignment before designing", "Design low maintenance and add a small garden as a surprise"], a: 2 }
    ],
    assignment: "Conduct a 20-minute mock client consultation with a colleague or family member. Use only open-ended discovery questions — no feature suggestions until the last two minutes. Afterward, write a one-page Design Brief capturing their lifestyle drivers, mood vocabulary, must-haves, nice-to-haves, and investment parameters. Share your Design Brief for feedback.",
    cheatSheet: ["PRACTICAL layer: what they do/want to do", "EMOTIONAL layer: how they want to feel", "ASPIRATIONAL layer: what the space means", "Listen for repeated words → those are design direction", "Always ask: 'What would make this feel like a success?'", "Investment conversation = early, calm, non-apologetic", "Design Brief captures: lifestyle, mood, must-haves, investment, timeline", "Two decision makers = understand both visions before designing"]
  },
  {
    id: 5, title: "Arizona Desert Design Principles", subtitle: "Design with the desert, not against it",
    lesson: [
      "Arizona is not a conventional landscape environment — and designing as if it were is one of the most common and expensive mistakes in outdoor living. The desert demands a different philosophy: one that works with heat, sun, and limited water rather than fighting them. The most beautiful luxury outdoor environments in Arizona are not the ones with the most plants — they're the ones that feel inevitable, as if they could only exist here.",
      "Three forces shape every Arizona outdoor design decision: the sun (intense, low in winter, high in summer, brutal from the west), water (scarce, with seasonal monsoons delivering heavy downpours July through September), and the caliche-rich desert soil (limits drainage and deep planting unless addressed). Every design element should be evaluated through these three lenses.",
      "Shade is the single most valuable design commodity in Arizona. A covered outdoor living space is not a luxury — it's a functional requirement for any space that will actually be used from May through October. Covered patios, ramadas, pergolas with shade fabric, and mature tree canopy are the tools. The direction a patio faces and the depth of its cover will determine whether it's used 3 months a year or 10."
    ],
    keyTerms: [
      { term: "Xeriscaping", def: "A water-wise landscaping approach using drought-tolerant plant selection and design. In Arizona, good xeriscape is also beautiful xeriscape." },
      { term: "Heat Island Effect", def: "Dark, dense hardscape absorbs and radiates heat, raising ambient temperatures. Light-colored materials and strategic planting mitigate this." },
      { term: "Monsoon Season", def: "Arizona's summer storm season, typically July through mid-September. Brings intense short-duration rain events that test drainage systems." },
      { term: "Ramada", def: "A covered outdoor structure, typically open-sided, traditional to Arizona and desert Southwest design. Functionally essential, architecturally distinctive." },
      { term: "Desert-Adapted Plants", def: "Plants not necessarily native but adapted to low water, heat, and desert soils — including many Mediterranean and South American species." },
      { term: "Low-Water Drip System", def: "An irrigation method delivering water directly to plant root zones, minimizing evaporation. Standard for all Rising Tide landscape installations." },
      { term: "Passive Cooling", def: "Using design elements (shade, airflow, reflective materials, water features) to reduce heat without mechanical systems." },
      { term: "Night Landscape", def: "Arizona outdoor living extends after dark, especially in summer. Lighting design and evening orientation are part of every design." }
    ],
    whyItMatters: "A design that doesn't account for the Arizona environment will fail the client — literally. Plants that aren't desert-adapted will die. Patios that face west without shade won't be used. Drainage that doesn't account for monsoon volume will flood. Understanding Arizona design principles is how we deliver spaces that work beautifully, season after season.",
    rtApplication: "Every Rising Tide design incorporates: covered outdoor living area, west-side shade strategy, water-wise plant palette, drip irrigation, drainage sized for monsoon events, and materials selected for heat performance. These are not upsells — they are correct design for this climate. When clients don't understand why these are important, it's our job to educate them.",
    mistakes: ["Installing plants without a drip system — hand watering is inconsistent and plants die.", "Recommending a west-facing patio without overhead shade — it will be unusable from April through October.", "Ignoring the monsoon in drainage design — summer storms deliver 1-2 inches in an hour.", "Using dark hardscape materials in full sun — they can reach 160°F and create extreme heat islands.", "Planting non-desert-adapted species without proper soil amendment — they will fail within two seasons."],
    quiz: [
      { q: "Which season brings intense short-duration rainstorms that test drainage systems in Arizona?", opts: ["Winter", "Spring", "Monsoon (July–September)", "Fall"], a: 2 },
      { q: "Why is covered outdoor living considered functionally essential in Arizona?", opts: ["HOA requirements", "Without shade, outdoor spaces are unusable for most of the year", "Building codes require it", "It increases resale value"], a: 1 },
      { q: "A client wants a dark charcoal concrete patio in a fully exposed south-facing space. Your best response:", opts: ["Approve it — they're the client", "Suggest a lighter travertine and explain the heat performance difference", "Refuse the project", "Add more plants instead"], a: 1 },
      { q: "Xeriscaping in the luxury context means:", opts: ["Rocks and gravel with no plants", "Water-wise, drought-tolerant design that is also beautiful and livable", "Native plants only", "Eliminating irrigation entirely"], a: 1 },
      { q: "Which orientation requires the most careful shade strategy in Arizona?", opts: ["North-facing", "East-facing", "South-facing", "West-facing"], a: 3 }
    ],
    assignment: "Visit three luxury homes or commercial properties in your area and analyze their outdoor spaces through an Arizona design lens. For each, identify: Is there adequate shade for summer use? Are the materials appropriate for heat performance? Do the plants appear desert-adapted? Is there evidence of a managed drainage strategy? Write a one-paragraph evaluation of each.",
    cheatSheet: ["SHADE = #1 design priority in Arizona", "West sun = avoid unprotected exposure April–October", "Monsoon = design drainage for 1-2 inches/hour", "Caliche = break through it for trees and drainage", "Heat island: light materials > dark materials in sun", "Xeriscaping ≠ bare gravel — it means intelligent and beautiful", "Drip irrigation is not optional — it's standard", "Night design matters: AZ outdoor living extends into evening"]
  },
  {
    id: 6, title: "Core Outdoor Living Elements", subtitle: "Know every element, how it works, and how to talk about it",
    lesson: [
      "Luxury outdoor living environments are composed of a defined set of elements — and understanding each one deeply, including how it functions, what it costs to build well, and how it affects the overall experience, is essential for every Rising Tide team member. You cannot design, sell, or support a project you don't fully understand.",
      "The core elements fall into four categories: Shade & Structure (covered patios, pergolas, ramadas, shade sails), Living & Dining (outdoor kitchen, bar, dining area, lounge seating), Fire & Water (fire pit, fireplace, fire table, pool, spa, water features), and Landscape (planting beds, turf or alternative groundcover, decomposed granite, lighting, irrigation). Most luxury projects combine multiple elements from each category into a cohesive outdoor environment.",
      "Each element carries design implications, construction requirements, and investment realities. An outdoor kitchen involves gas lines, electrical, plumbing, and weather-resistant cabinetry. A pool demands permits, engineering, and a timeline. Understanding these implications protects the client from surprise and positions Rising Tide as the knowledgeable guide through a complex process."
    ],
    keyTerms: [
      { term: "Covered Patio", def: "A patio covered by a roof structure attached to or adjacent to the home — the functional anchor of most Arizona outdoor living designs." },
      { term: "Pergola", def: "An open lattice or beam structure that provides partial shade and architectural definition. May be freestanding or attached." },
      { term: "Ramada", def: "A solid-roof freestanding shade structure, often used to define a secondary outdoor room away from the home." },
      { term: "Outdoor Kitchen", def: "A built-in cooking and entertaining station including a grill, counter space, and optional sink, refrigerator, pizza oven, or bar area." },
      { term: "Fire Feature", def: "Any fire element — fire pit, fireplace, fire table, or linear fire burner — that serves as a focal point and extends evening usability." },
      { term: "Pondless Waterfall", def: "A recirculating water feature with no exposed standing water — water flows into a buried reservoir. Low maintenance, no drowning risk." },
      { term: "Turf Alternative", def: "Artificial turf or decomposed granite used in place of natural grass — reduces water consumption and maintenance in Arizona." },
      { term: "Outdoor Room", def: "A defined area within the outdoor environment that functions like a room — living, dining, kitchen — with visual and spatial boundaries." }
    ],
    whyItMatters: "When a client asks 'what could we add?' you need fluency in every element to guide the conversation with authority. You also need to know what each element requires so you never overpromise or undersell its scope. Features sell the project; elements create the experience.",
    rtApplication: "Rising Tide designs outdoor environments as a collection of connected outdoor rooms. In discovery, we identify which elements match the client's lifestyle and vision — not a standard package. Let the vision drive element selection. During presentation, walk through each proposed element and describe the experience it creates — not just what it is.",
    mistakes: ["Listing features like a menu instead of describing experiences — clients buy feelings, not square footage.", "Underestimating the scope of an outdoor kitchen — gas, electrical, plumbing, and structure add significant investment.", "Forgetting that pools require permits and engineering — never estimate pool timelines without accounting for permit lead time.", "Proposing a fire feature without checking local air quality regulations — some municipalities restrict wood burning.", "Over-programming a small space — not every outdoor space needs every element."],
    quiz: [
      { q: "What distinguishes a Ramada from a Pergola?", opts: ["Ramadas are attached to the home; pergolas are not", "Ramadas have a solid roof; pergolas have an open lattice structure", "Ramadas are smaller", "Pergolas are more expensive"], a: 1 },
      { q: "A pondless waterfall is recommended over a traditional pond primarily because:", opts: ["It's less expensive", "It requires no electricity", "There is no exposed standing water and it is lower maintenance", "It produces more sound"], a: 2 },
      { q: "An outdoor kitchen with a sink requires:", opts: ["Only electrical", "Gas, electrical, and plumbing connections", "Only a gas line", "Nothing — sinks run on battery"], a: 1 },
      { q: "A client with young children asks about water features. Which feature would you recommend first?", opts: ["Traditional pond", "Swimming pool", "Pondless waterfall or bubbler", "Water slide"], a: 2 },
      { q: "The concept of 'outdoor rooms' means:", opts: ["Building walls around outdoor spaces", "Defining functional areas with spatial and visual cues", "Using indoor furniture outside", "Dividing the yard into equal sections"], a: 1 }
    ],
    assignment: "Create a personal reference sheet for each core outdoor living element. For each, write: (1) a one-sentence client-facing description of the experience it creates, (2) the primary construction requirements, (3) one common client question and your answer. Cover: covered patio, pergola, outdoor kitchen, fire pit, pool/spa, water feature, and landscape/planting.",
    cheatSheet: ["4 categories: Shade & Structure | Living & Dining | Fire & Water | Landscape", "Outdoor kitchen = gas + electrical + possibly plumbing", "Pool = permits + engineering + 3-4 month typical timeline", "Pondless waterfall = low maintenance, kid-safe, elegant", "Fire feature = focal point + evening use extension", "Outdoor rooms = define zones with design, not walls", "Element selection follows vision — not a default package", "Pergola = open top | Ramada = solid roof | Covered patio = attached to home"]
  },
  {
    id: 7, title: "Materials, Plants, Lighting & Water", subtitle: "The palette that makes a luxury outdoor space feel elevated",
    lesson: [
      "Material and plant selection is where a design becomes a luxury experience. The same layout can feel affordable or extraordinary depending on what it's made of and what it's planted with. A Rising Tide team member who understands materials can guide a client toward selections that will age beautifully, perform in Arizona's climate, and communicate the quality and value of the investment.",
      "Hardscape materials are the foundation: travertine pavers are the classic Arizona luxury choice — cool underfoot, elegant, available in tumbled or chiseled finishes. Concrete pavers offer durability at a range of price points with significant design flexibility. Natural stone (flagstone, quartzite, slate) brings organic texture and uniqueness. Decomposed granite (DG) is the Arizona standard for open ground areas — practical and appropriate when used with design intentionality.",
      "For plants, the Arizona luxury palette is rich with texture and color: Palo Verde trees for light canopy and yellow spring flowers; Agave, Desert Spoon, and Nolina for structure and drama; Lantana, Ruellia, Leucophyllum, and Bougainvillea for color. Lighting and water features are the final layers — they transform a space from day to night and add sensory depth that makes an outdoor environment feel alive, not just beautiful."
    ],
    keyTerms: [
      { term: "Travertine", def: "A natural stone paver. Light-colored, porous, and stays relatively cool underfoot in sun. The classic Arizona luxury choice." },
      { term: "Decomposed Granite (DG)", def: "Crushed granite used as low-maintenance ground cover. Stabilized DG is treated to reduce tracking and shifting." },
      { term: "Ipe", def: "An extremely dense, durable tropical hardwood used for decking. Naturally resistant to insects and moisture. Premium material." },
      { term: "Uplighting", def: "Lighting fixtures placed at ground level to illuminate plants, trees, or architecture from below — creates drama and depth." },
      { term: "Path Lighting", def: "Low-profile fixtures that illuminate walkways and define circulation paths at night." },
      { term: "Smart Lighting Control", def: "A system allowing outdoor lighting to be programmed, scheduled, and controlled remotely — increasingly standard in luxury projects." },
      { term: "Specimen Plant", def: "A single, architecturally significant plant used as a focal point — a large saguaro, multi-trunk palo verde, or dramatic agave." },
      { term: "Plant Palette", def: "The curated set of plant species selected for a project, chosen for visual cohesion, climate performance, and design intent." }
    ],
    whyItMatters: "Material and plant knowledge is a client confidence tool. When you can explain why travertine stays cooler than concrete in Arizona sun, or why a Blue Palo Verde is the right tree for filtered shade near a seating area, the client trusts that every selection has been made with intention. This trust accelerates decisions and protects the investment.",
    rtApplication: "Rising Tide uses a Selections Checklist to guide clients through every material decision. Each selection is connected to a design rationale, not just a style preference. Our approach is curated, not overwhelming — we present 2-3 excellent options for each decision, not 50. The goal is confident selection, not analysis paralysis.",
    mistakes: ["Recommending materials without knowing their heat performance — some materials are 40°F cooler underfoot than others in Arizona sun.", "Proposing water-thirsty plant species without flagging the irrigation implications.", "Under-lighting a design — most luxury spaces are under-lit; good lighting adds immense value for relatively modest cost.", "Treating DG as a filler — well-designed DG areas with edging and specimen plants are design assets, not corners cut.", "Mixing too many paver materials — limit to two primary paver materials per project for visual unity."],
    quiz: [
      { q: "Why is travertine a preferred patio material in Arizona?", opts: ["It's the least expensive option", "It stays relatively cool underfoot and has an elegant appearance", "It never cracks", "HOA requires it"], a: 1 },
      { q: "Uplighting is used primarily to:", opts: ["Light pathways for safety", "Illuminate plants and architecture from below for drama and depth", "Replace overhead string lights", "Reduce energy consumption"], a: 1 },
      { q: "A 'plant palette' refers to:", opts: ["The color of flower blooms only", "The curated set of plant species selected for a project", "The plant investment", "Native plants only"], a: 1 },
      { q: "A Rising Tide Selections Meeting should present clients with:", opts: ["Every available option in the showroom", "A single option per decision to save time", "2-3 curated, excellent options per decision", "No options — Rising Tide decides everything"], a: 2 },
      { q: "The best focal point specimen plant near a luxury Arizona pool:", opts: ["A non-native tropical palm requiring frequent watering", "A large, architecturally dramatic desert plant such as a saguaro or multi-trunk palo verde", "A standard ornamental grass", "Annual flowers in rotating colors"], a: 1 }
    ],
    assignment: "Visit a local stone yard or landscape materials supplier and photograph 10 hardscape materials. For each, note: name, typical use, approximate price range per square foot, and how you would describe it to a client in one sentence. Create a personal materials reference guide you can use during client consultations.",
    cheatSheet: ["Travertine = classic AZ luxury paver, stays cooler underfoot", "DG = ground cover, affordable, use stabilized for high-traffic areas", "Ipe/composite = premium decking option for pool surrounds", "Specimen plants = saguaro, multi-trunk palo verde, large agave", "Color plants: bougainvillea, lantana, ruellia, leucophyllum", "Uplighting = drama | Path lighting = safety + definition", "Smart lighting = standard in luxury projects", "Plant palette: limit species count, repeat for unity"]
  },
  {
    id: 8, title: "Construction Reality", subtitle: "Drainage, grade, base prep, access, and permits — the invisible foundation of every beautiful project",
    lesson: [
      "The most beautiful patio in Arizona will fail within five years if it was installed on an improperly prepared base, over a drainage problem that was never solved, or without accounting for the site's caliche layer. Construction reality is what separates a Rising Tide project from a 'looks good for now' installation. Understanding how projects are actually built — the invisible work below grade — makes you a better salesperson, project manager, and client advocate.",
      "Drainage is the most critical and often most invisible construction element in Arizona. Every patio, pathway, and planted area must have a plan for where water goes during a monsoon storm. Positive drainage away from the home, catch basins, French drains, swales, and drywell systems are the tools. Base preparation — the compacted gravel sub-base under all paving — determines whether pavers stay level for 20 years or shift and crack within 3.",
      "Access and staging are often overlooked until they become a problem. Ask early: how does equipment get to the outdoor space? Is there a gate wide enough for a skid steer? In Arizona, pools, structures, gas lines, electrical, and retaining walls over 4 feet typically all require permits. Never begin design or sales without a clear understanding of the permit landscape for that project."
    ],
    keyTerms: [
      { term: "Sub-base", def: "The compacted gravel layer installed below paving. Provides structural support and drainage for hardscape materials." },
      { term: "Positive Drainage", def: "A site condition where water flows away from structures in all directions — the goal of every grading plan." },
      { term: "French Drain", def: "A gravel-filled trench with a perforated pipe that collects and redirects subsurface water away from structures or problem areas." },
      { term: "Swale", def: "A shallow channel, often vegetated, designed to direct surface water flow across or around a site." },
      { term: "Compaction", def: "The mechanical process of compressing soil or base material to increase density and load-bearing capacity. Required before all hardscape installation." },
      { term: "Grade", def: "The slope of a surface, expressed as a percentage. 2% = 2 inches of drop per 10 horizontal feet." },
      { term: "Permit Pull", def: "The process of applying for and receiving official government approval to perform construction work." },
      { term: "Caliche Break-Out", def: "The process of mechanically breaking through a caliche layer to allow drainage and root penetration — often requires a jackhammer or excavator." }
    ],
    whyItMatters: "Clients don't see base prep, drainage, or permit work — but they experience the results for decades. When water ponds after a monsoon, when pavers shift after a year, when a permit violation creates liability at resale — these are all failures of invisible construction decisions. Your ability to explain and advocate for correct construction practice is part of how Rising Tide earns its price and its reputation.",
    rtApplication: "In every proposal, Rising Tide's scope of work includes proper base preparation, drainage systems, and permit acquisition as defined elements — not afterthoughts. When presenting investment, be able to explain what's in the base work and why it matters: 'The reason our investment is structured this way is that we include proper drainage, compacted base, and all permits — work that less thorough contractors skip.' This is a value conversation, not a cost conversation.",
    mistakes: ["Ignoring drainage until it becomes a post-installation problem — ask about and plan for drainage before design begins.", "Underestimating permit lead times — in Maricopa County, pool permits can take 6-8 weeks.", "Not checking access for equipment — a beautiful design that can't be built without removing a wall is a problem caught too late.", "Failing to break through caliche before planting — trees planted above caliche will fail.", "Not including base prep in investment conversations — clients who don't understand it will undervalue it."],
    quiz: [
      { q: "What is the minimum recommended sub-base depth under hardscape paving in most residential applications?", opts: ["1-2 inches", "2-3 inches", "4-6 inches", "8-10 inches"], a: 2 },
      { q: "A French drain is used to:", opts: ["Create a decorative water feature", "Collect and redirect subsurface water away from structures", "Support paver installation", "Define a garden border"], a: 1 },
      { q: "In Arizona, which of the following typically requires a permit?", opts: ["Installing sod", "Adding a decomposed granite path", "Building a pool", "Planting a tree"], a: 2 },
      { q: "Positive drainage means water flows:", opts: ["Toward the pool for collection", "Away from all structures in all directions", "Into a centralized drain", "Underground only"], a: 1 },
      { q: "A client is surprised their investment includes base preparation work they 'won't see.' Your best response:", opts: ["Offer to remove it to lower investment", "Explain that base prep is what ensures the patio looks great in 20 years, not just 2", "Apologize and say it's required by code", "Move on to the next item"], a: 1 }
    ],
    assignment: "Review the scope of work from one recent or current Rising Tide project. Identify: What drainage solutions are included? What is the base preparation specification? What permits are required and what is the timeline? Write a one-paragraph explanation of the construction scope you could confidently deliver to a client during a presentation.",
    cheatSheet: ["4-6 inch compacted base = minimum under all hardscape", "Positive drainage = water flows away from all structures", "French drain = subsurface water redirect", "Swale = surface water direction channel", "Caliche: break out before planting trees or installing drainage", "AZ permits: pools, structures, gas, electrical, retaining walls >4ft", "Permit lead time: plan 6-8 weeks for pools in Maricopa County", "Access check: can a skid steer get to the site?"]
  },
  {
    id: 9, title: "Client Presentation & Investment", subtitle: "How to present a luxury vision with confidence and clarity",
    lesson: [
      "The design presentation is the most important moment in the client relationship. It's where vision becomes tangible, where trust is tested, and where the investment decision is made or delayed. A well-executed presentation feels like a reveal — the client sees their vision reflected back with a level of clarity and beauty they hadn't imagined. A poor presentation leaves clients confused, anxious about cost, or waiting for something that never arrives.",
      "A luxury presentation follows a specific structure: Start with the vision (remind the client of what they told you they wanted — use their words). Then tell the story of the design (walk them through the space as if they're living in it). Then present the investment (clearly, confidently, and without apology). Then facilitate their decision (help them move forward with the confidence they came to you for). The sequence matters because each step builds the foundation for the next.",
      "The investment conversation is where many non-luxury companies falter — and where Rising Tide must excel. Luxury clients are not looking for the lowest number. They are looking for confidence that their investment is in expert hands. Lead with value: the quality of the materials, the strength of our process, the warranty and service structure. Then present the investment clearly. Never apologize for the investment. Our price reflects our quality."
    ],
    keyTerms: [
      { term: "Design Reveal", def: "The moment a client first sees their proposed design — should be curated, emotional, and structured for maximum impact." },
      { term: "Investment Presentation", def: "The structured process of presenting the project investment — including how it's broken down and why it reflects the quality of the work." },
      { term: "Option Architecture", def: "Presenting 2-3 investment options (full scope, phased approach, core + enhancements) so the client chooses from options rather than yes/no." },
      { term: "Value Articulation", def: "The ability to explain specifically what the client receives for their investment — materials, process, warranty, experience, expertise." },
      { term: "Decision Facilitation", def: "The gentle art of helping a client move from 'I need to think about it' to a confident yes — by removing uncertainty and building clarity." },
      { term: "Selections Meeting", def: "A structured meeting where the client makes material and design choices from curated options — typically follows design approval." },
      { term: "Phased Project", def: "A project divided into stages — allows a client to begin with a defined scope and add elements in future phases." }
    ],
    whyItMatters: "A great design that is poorly presented loses deals. A confident investment presentation that clearly articulates value closes them. Your presentation skills directly affect Rising Tide's revenue, client satisfaction, and referral rate. This is not a soft skill — it is a core revenue-generating competency.",
    rtApplication: "Rising Tide presentations are structured experiences, not spreadsheet walkthroughs. We use visual renderings or mood boards, a clearly organized design narrative, and an investment document that tells the story of the work. We present options when appropriate, but we lead with a recommendation. We follow up presentations with clear next steps and a defined decision timeline. Practice the investment conversation until it feels natural and confident — never apologetic.",
    mistakes: ["Emailing the proposal without a live presentation — clients need a guided experience, not a number to react to alone.", "Apologizing for the investment: 'I know it's a lot' is the death of a luxury presentation.", "Overwhelming clients with too many options — present a recommendation, not a menu.", "Skipping the vision recap at the start — clients need to hear their own words back before they're ready to receive a design.", "Ending without a clear next step — 'let us know what you think' is not a close."],
    quiz: [
      { q: "Which step comes FIRST in a luxury design presentation?", opts: ["Present the investment", "Show 3D renderings", "Remind the client of their vision using their own words", "Introduce the entire team"], a: 2 },
      { q: "Why is emailing a proposal without a live presentation a mistake?", opts: ["It's unprofessional", "Clients need a guided experience to emotionally connect with the design", "Email is unreliable", "It reduces referrals"], a: 1 },
      { q: "Option architecture in a proposal means:", opts: ["Showing 10 design variations", "Offering only a base price", "Presenting 2-3 investment options so the client chooses from options, not yes/no", "Listing all possible upgrades"], a: 2 },
      { q: "A client says 'That's more than we expected.' The best response:", opts: ["Offer an immediate discount", "Apologize and reduce the scope", "Acknowledge, then walk them back through the value of what's included — with confidence", "Ask what their real budget is"], a: 2 },
      { q: "The Selections Meeting happens:", opts: ["Before the design is created", "During the initial consultation", "After design approval, to confirm material and finish choices", "At project closeout"], a: 2 }
    ],
    assignment: "Script a 5-minute design presentation for a hypothetical Rising Tide project. Include: (1) a vision recap using the client's language, (2) a walk through the space as if they're living in it, (3) an investment introduction that leads with value. Practice it out loud three times, then deliver it to a colleague and ask for feedback on confidence, clarity, and investment language.",
    cheatSheet: ["Presentation sequence: Vision → Design Story → Investment → Next Steps", "Use the client's words back to them at the start", "Investment conversation = lead with value, never apologize", "Option architecture: give them a choice between options, not yes/no", "Never email a proposal without a live walkthrough", "End every presentation with a specific next step and date", "Selections meeting = post-approval | confirm materials and finishes", "'I know it's a lot' = never say this"]
  },
  {
    id: 10, title: "Capstone: Design a Luxury AZ Outdoor Living Space", subtitle: "Apply everything — from site analysis to investment presentation",
    lesson: [
      "Congratulations on reaching the capstone. This final module is your opportunity to apply every concept from the course to a complete project scenario. The capstone is not a test of memorization — it's a test of integrated thinking. Can you read a site, understand a client, develop a design, select materials, and present an investment with the confidence and clarity of a Rising Tide professional?",
      "The capstone scenario: You are an Outdoor Living Specialist meeting a new client — the Mercer family — in Scottsdale, AZ. Their property is a 5,000 sq ft residential lot with a 2,400 sq ft home. The outdoor space faces west. There is a 6-inch caliche layer at 18 inches depth. The monsoon drainage currently flows toward the home's foundation. They have no existing outdoor living elements. Their primary vision is a space that feels like a private resort — elegant, calm, and appropriate for both intimate family evenings and occasional entertaining for 20-30 guests.",
      "Your capstone deliverable is a complete project overview that demonstrates mastery of all 10 course modules. It should be detailed enough to be credible, and presented in the language and structure of a real Rising Tide proposal."
    ],
    keyTerms: [
      { term: "Capstone Deliverable", def: "A complete project overview including: site analysis, design concept, element list, materials selections, construction notes, and investment overview." },
      { term: "Design Concept Statement", def: "A brief paragraph describing the emotional and experiential intention of the design — what it feels like to live in this space." },
      { term: "Project Overview", def: "A structured document presenting the complete proposed scope of work, organized for client presentation." }
    ],
    whyItMatters: "Everything you've learned comes together in this capstone. If you can complete this assignment credibly and confidently, you are ready to participate in real client projects at Rising Tide. If you identify gaps, this is the map back to the modules that will strengthen them.",
    rtApplication: "This capstone mirrors a real Rising Tide pre-design proposal process. The format, language, and structure you use here should reflect everything in this course: design-led language, investment mindset, Arizona-appropriate recommendations, and client-centered thinking. Complete it with the same care you would for a real Mercer family.",
    mistakes: ["Defaulting to generic features without connecting them to the client's stated vision.", "Ignoring the site constraints — west sun, caliche, drainage toward home must be addressed in every section.", "Using 'budget' or 'backyard' language — use 'investment' and 'outdoor living space.'", "Presenting without a design concept statement — lead with the experience, then the elements.", "Forgetting the construction reality components — drainage, base prep, and permits must be addressed."],
    quiz: [
      { q: "Given the Mercers' west-facing outdoor space, what is the single most critical design element?", opts: ["A swimming pool", "Substantial overhead shade cover", "A large planting bed", "An outdoor kitchen"], a: 1 },
      { q: "Before designing for the Mercer space, you discover drainage flows toward the home. What must be addressed first?", opts: ["Material selections", "Plant palette", "Drainage correction — redirecting water away from the foundation", "Lighting design"], a: 2 },
      { q: "The Mercers say 'resort feel.' In design terms, this suggests:", opts: ["Tropical plants and bright colors", "A calm, edited palette with high-quality materials, clean lines, and sensory depth from water and lighting", "A large pool only", "Maximizing the number of features"], a: 1 },
      { q: "The caliche layer at 18 inches will directly affect:", opts: ["Paver material selection", "Tree planting and subsurface drainage design", "Lighting fixture choices", "Outdoor kitchen layout"], a: 1 },
      { q: "Your design concept statement for the Mercer project should lead with:", opts: ["A list of features", "The investment total", "The emotional experience the space will create", "The permit requirements"], a: 2 }
    ],
    assignment: "Complete the full Mercer Family Capstone Project. Deliver: (1) Site Analysis Summary using the Site Analysis Checklist, (2) Design Concept Statement — 3-5 sentences on the experience the space creates, (3) Proposed Element List with brief rationale for each, (4) Materials Selections with design rationale, (5) Construction Considerations addressing drainage, base prep, access, and permits, (6) Investment Overview describing what the investment includes and why it is structured the way it is, and (7) a mock 5-minute presentation script. Review your completed capstone with your manager or mentor.",
    cheatSheet: ["Capstone checklist: site analysis → design concept → elements → materials → construction → investment → presentation", "West-facing lot = shade first, always", "Caliche at 18in = address in planting and drainage plan", "Drainage toward home = must correct before design finalizes", "Resort feel = calm, edited, high-quality, sensory depth", "Investment overview leads with VALUE not number", "Design concept statement: 3-5 sentences on the experience", "Use client's words. Always."]
  }
];

const GLOSSARY = [
  { term: "Axis", def: "An imaginary line that organizes space and creates architectural intentionality." },
  { term: "Caliche", def: "A hardened calcium carbonate layer in Arizona soils. Blocks drainage and restricts root growth." },
  { term: "Circulation", def: "The way people move through an outdoor space via pathways and sight lines." },
  { term: "Covered Patio", def: "A patio covered by a roof structure — the functional anchor of most Arizona outdoor living designs." },
  { term: "Decomposed Granite (DG)", def: "Crushed granite used as ground cover. Stabilized DG is treated to reduce shifting." },
  { term: "Design Brief", def: "A written summary of client goals, site constraints, must-haves, and investment parameters." },
  { term: "Design-Build", def: "A delivery model where design and construction are handled by the same company — the Rising Tide model." },
  { term: "Design Intent", def: "The designer's vision for how a space will look, feel, and function." },
  { term: "Drainage Plane", def: "The direction water flows across a site. All hardscape must drain away from structures." },
  { term: "Fire Feature", def: "Any fire element (pit, table, fireplace) used as a focal point and to extend evening usability." },
  { term: "Focal Point", def: "A deliberate visual destination that draws the eye and anchors a space." },
  { term: "French Drain", def: "A gravel-filled trench with perforated pipe that redirects subsurface water." },
  { term: "Grade", def: "The slope of a surface, expressed as a percentage. 2% is the minimum for paving drainage." },
  { term: "Hardscape", def: "All non-living structural elements: patios, walls, walkways, pergolas, fire features, and pools." },
  { term: "Heat Island Effect", def: "Dark materials absorbing and radiating heat — mitigated by light materials and strategic planting." },
  { term: "Investment Parameter", def: "The realistic range for a project's investment — informed by the vision, site, and scope." },
  { term: "Landscape Architect (LA)", def: "A licensed professional permitted to stamp engineering drawings for grading, drainage, and structural work." },
  { term: "Monsoon Season", def: "Arizona's summer storm season (July–September) with intense, short-duration rainfall events." },
  { term: "Mood Vocabulary", def: "The emotional and sensory words a client uses to describe their desired outdoor environment." },
  { term: "Outdoor Kitchen", def: "A built-in cooking and entertaining station with a grill, counters, and optional amenities." },
  { term: "Outdoor Room", def: "A defined functional zone within an outdoor environment — living, dining, kitchen, etc." },
  { term: "Pergola", def: "An open lattice or beam structure providing partial shade and architectural definition." },
  { term: "Plant Palette", def: "The curated set of plant species selected for a project, chosen for visual cohesion and climate performance." },
  { term: "Positive Drainage", def: "A site condition where water flows away from all structures — the goal of all grading." },
  { term: "Ramada", def: "A solid-roof freestanding shade structure. Traditional to Arizona design and functionally essential in the desert climate." },
  { term: "Scale", def: "The size of an element relative to its surroundings. Correct scale is a hallmark of professional design." },
  { term: "Setback", def: "The minimum distance a structure must be from a property line, per local zoning codes." },
  { term: "Sight Line", def: "A view corridor from a window, door, or seating area — to be preserved, enhanced, or screened." },
  { term: "Softscape", def: "All living landscape elements: trees, shrubs, groundcovers, and planted areas." },
  { term: "Specimen Plant", def: "A single, architecturally significant plant used as a focal point." },
  { term: "Sub-base", def: "The compacted gravel layer under all paving that provides structural support and drainage." },
  { term: "Travertine", def: "A natural stone paver — the classic Arizona luxury choice that stays cooler underfoot." },
  { term: "Unity", def: "The quality of a design reading as one cohesive environment — achieved through consistent materials and palette." },
  { term: "Uplighting", def: "Lighting placed at ground level to illuminate plants and architecture from below." },
  { term: "Utility Easement", def: "A strip of land where underground utilities run — no permanent structures permitted." },
  { term: "Vision Extraction", def: "The discovery process of uncovering a client's true goals and emotional drivers for their outdoor space." },
  { term: "Xeriscaping", def: "Water-wise landscaping using drought-tolerant plants and design — in luxury contexts, beautiful and intentional." }
];

const DISCOVERY_QUESTIONS = [
  { category: "Lifestyle & Use", icon: "◈", questions: ["When you imagine using this space on a perfect evening, what are you doing?", "What do you wish you could do outside that you can't do now?", "Who uses this space most — and how often do you entertain?", "Do you have children or pets? How do they use the outdoor space?", "Is morning or evening use more important to you?", "Do you cook outside now? Would you like to?", "How important is low maintenance to you on a scale of 1–10?"] },
  { category: "Vision & Feeling", icon: "◉", questions: ["If this space felt exactly right, how would it make you feel when you stepped outside?", "Are there any spaces — hotels, restaurants, homes — that felt like what you're imagining?", "Describe your vision in three words.", "What does 'luxury' mean to you in an outdoor space?", "Is there anything about your current space you absolutely want to avoid repeating?", "Do you want the space to feel connected to the interior of your home or distinctly different?"] },
  { category: "Investment & Timeline", icon: "◇", questions: ["Have you thought about a range of investment you'd feel comfortable with for this project?", "Is there a timeline driving this project — a milestone, an event, or a season?", "Are you interested in completing everything at once, or would phasing the project over time work for you?", "Have you received any other proposals for this space? What were your impressions?", "What would make this project feel like a success 12 months from now?"] },
  { category: "Design Preferences", icon: "◫", questions: ["Do you prefer clean, modern lines or a more organic, natural feel?", "What materials are you drawn to — stone, wood, concrete, tile?", "Do you prefer a lush, planted environment or a cleaner, more architectural landscape?", "How important is color in the planting — year-round bloom, or a quieter textural palette?", "Are there specific elements you know you want — a pool, a fireplace, an outdoor kitchen?", "Are there any elements you definitely do not want?"] }
];

const SITE_CHECKLIST = [
  { category: "Sun & Shade", items: ["Document orientation (which direction does the primary outdoor space face?)", "Note sun position at 8am, 12pm, and 4pm", "Identify areas of existing shade (structures, trees, fences)", "Flag west-facing exposures — detail shade requirements"] },
  { category: "Drainage & Water", items: ["Identify existing drainage direction — does water flow toward or away from the home?", "Note any low points where water collects", "Check for existing drainage infrastructure (catch basins, drains)", "Document distance to nearest storm drain or drainage easement"] },
  { category: "Soil & Subsurface", items: ["Test for caliche — probe at 6\", 12\", 18\", 24\" depths", "Note soil type and visible characteristics", "Check for existing irrigation lines", "Locate all underground utilities (call 811)", "Identify utility easements on plat"] },
  { category: "Site Features", items: ["Photograph all four quadrants of the site", "Document existing trees — species, size, condition, keep or remove?", "Note all structures (sheds, walls, existing patios)", "Identify AC units, gas meters, utility access points", "Measure gate widths — can a skid steer access the site?"] },
  { category: "Views & Connections", items: ["Identify primary indoor-outdoor connection points (sliding doors, windows)", "Note views worth preserving from inside the home", "Identify undesirable views to screen", "Assess privacy at property lines — needed or adequate?"] },
  { category: "Zoning & Code", items: ["Confirm setback requirements for structures", "Note any HOA guidelines for outdoor structures, materials, or lighting", "Identify if project will require permits (pool, structure, gas, electrical)", "Check for overhead utilities that affect structure height"] }
];

const PRESENTATION_CHECKLIST = [
  "Vision recap prepared — client's words and phrases ready to open the presentation",
  "Design concept statement written (3-5 sentences on the experience the space creates)",
  "Visual representation prepared (rendering, mood board, or plan drawing)",
  "Element narrative ready — can walk through each zone as a lived experience",
  "Investment document is clear, organized, and tells the story of the work",
  "Value points prepared — ready to articulate what the investment includes",
  "Option architecture ready — 2-3 paths presented, not 10",
  "Selections samples available — materials, colors, textures the client can see and touch",
  "Next steps defined — what happens after approval, timeline overview ready",
  "Selections meeting scheduled or ready to schedule",
  "Contract ready to present upon approval"
];

const SELECTIONS_CHECKLIST = [
  { category: "Hardscape", items: ["Primary paver material and finish", "Secondary accent paver (if applicable)", "Paver color/tone selection", "Coping material (pool, raised planters)", "Wall cap material", "Decomposed granite color (if applicable)"] },
  { category: "Structure & Shade", items: ["Pergola or ramada material (wood, aluminum, steel)", "Color/finish for structural elements", "Shade fabric color (if applicable)", "Roofing material (for solid cover structures)", "Ceiling finish and color"] },
  { category: "Outdoor Kitchen", items: ["Countertop material and color", "Cabinetry material and color", "Grill brand and model", "Sink and faucet selection", "Refrigerator model", "Lighting (under-counter, overhead)"] },
  { category: "Fire & Water", items: ["Fire feature style and material", "Fire media selection (glass, lava rock, log set)", "Gas valve style", "Water feature finish (plaster, stone, tile)", "Water feature tile accent (if applicable)"] },
  { category: "Lighting", items: ["Fixture style (modern, traditional, desert)", "Finish (black, bronze, nickel)", "Smart control system (yes/no)", "String light style (if applicable)", "Pool/spa lighting color"] },
  { category: "Plants & Landscape", items: ["Primary tree selections", "Specimen plant selections", "Shrub and accent plant palette", "Groundcover selection (DG, gravel, mulch)", "Turf type (natural or synthetic — brand and color)"] }
];

const AI_PROMPTS = [
  {
    category: "Design Thinking", icon: "◈",
    prompts: [
      { title: "Design Concept Statement", prompt: "I'm designing a luxury outdoor living space for a client in Scottsdale, Arizona. Their vision is [INSERT MOOD VOCABULARY]. The space is [SIZE] sq ft and faces [DIRECTION]. They want to use it primarily for [USE CASE]. Write a 4-sentence design concept statement in the style of a luxury landscape design firm — calm, evocative, and specific to this client's vision." },
      { title: "Arizona Plant Palette Builder", prompt: "Generate a plant palette for a luxury Arizona outdoor living space. The design intent is [MOOD]. Include: 2 canopy trees, 2 specimen plants, 3 shrubs/groundcovers, and 2 accent/flowering plants. All plants must be desert-adapted and appropriate for USDA Zone 9b-10a. Format as a table with: plant name, common name, water needs, size at maturity, and design role." },
      { title: "Site Analysis Summary", prompt: "Based on the following site notes, write a professional site analysis summary in 3-4 paragraphs. Include: existing conditions, key constraints, and design implications for each constraint. Site notes: [PASTE YOUR NOTES]." }
    ]
  },
  {
    category: "Client Communication", icon: "◉",
    prompts: [
      { title: "Discovery Follow-Up Email", prompt: "Write a warm, professional follow-up email from Rising Tide Luxury Outdoors to a prospective client after an initial consultation. The client's name is [NAME]. Their primary vision is [DESCRIBE VISION]. Include: a brief recap of what we heard, excitement about the design opportunity, and a clear next step. Tone: warm, confident, design-led. Do not mention 'budget' — use 'investment.'" },
      { title: "Investment Conversation Prep", prompt: "I'm preparing to present a project investment of approximately [AMOUNT] to a client whose vision includes [BRIEF DESCRIPTION]. Help me prepare 3-4 value articulation statements explaining what this investment includes beyond the visible elements — craftsmanship, process, warranty, materials quality, and design expertise. Tone: confident, non-apologetic, luxury." },
      { title: "Handling Objections", prompt: "A client has said: '[INSERT OBJECTION].' Write 2-3 thoughtful, non-pushy, confidence-building responses a luxury outdoor design specialist might use. The goal is to acknowledge their concern, reinforce value, and facilitate their decision without pressure." }
    ]
  },
  {
    category: "Design Support", icon: "◇",
    prompts: [
      { title: "Material Comparison for Client", prompt: "Compare [MATERIAL A] and [MATERIAL B] as patio materials for a luxury outdoor living space in Arizona's desert climate. Include: heat performance, durability, maintenance requirements, aesthetic quality, and approximate price range. Format for easy client comprehension — clear, non-technical language." },
      { title: "Project Scope Description", prompt: "Write a compelling scope-of-work description for a luxury outdoor living project that includes: [LIST ELEMENTS]. The tone should be design-led and experience-first — describe what it feels like to use each element, not just what it is. Use 'investment' not 'cost,' and 'outdoor living space' not 'backyard.'" },
      { title: "Capstone Design Review", prompt: "Review my Rising Tide capstone design concept for the Mercer family in Scottsdale, AZ. The property is 5,000 sq ft, west-facing, with caliche at 18 inches and a drainage issue flowing toward the home. Their vision is a 'private resort — elegant, calm, suitable for family and entertaining 20-30 guests.' Here is my design concept: [PASTE CONCEPT]. Evaluate: Does it address all site constraints? Does the design language match the client vision? Are the materials appropriate for Arizona? What would you improve?" }
    ]
  }
];

const TABS = [
  { id: "lesson", label: "Lesson" },
  { id: "terms", label: "Key Terms" },
  { id: "why", label: "Why It Matters" },
  { id: "rt", label: "RT Application" },
  { id: "mistakes", label: "Mistakes to Avoid" },
  { id: "quiz", label: "Quiz" },
  { id: "assignment", label: "Assignment" },
  { id: "cheatsheet", label: "Cheat Sheet" }
];

const NAV_ITEMS = [
  { id: "course", label: "Course Modules", icon: "◈" },
  { id: "glossary", label: "Glossary", icon: "◉" },
  { id: "discovery", label: "Discovery Questions", icon: "◇" },
  { id: "sitechecklist", label: "Site Analysis Checklist", icon: "◎" },
  { id: "presentchecklist", label: "Presentation Checklist", icon: "◫" },
  { id: "selections", label: "Selections Checklist", icon: "⬡" },
  { id: "prompts", label: "AI Prompt Library", icon: "✦" }
];

export default function App() {
  const [view, setView] = useState("course");
  const [activeModule, setActiveModule] = useState(0);
  const [activeTab, setActiveTab] = useState("lesson");
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState({});
  const [completedModules, setCompletedModules] = useState(new Set());
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [glossarySearch, setGlossarySearch] = useState("");
  const [copiedPrompt, setCopiedPrompt] = useState(null);
  const [checklistState, setChecklistState] = useState({});

  const mod = MODULES[activeModule];
  const modId = mod.id;
  const qAnswers = quizAnswers[modId] || {};
  const qSubmitted = quizSubmitted[modId] || false;

  function handleQuizAnswer(qIdx, aIdx) {
    if (qSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [modId]: { ...prev[modId], [qIdx]: aIdx } }));
  }

  function handleQuizSubmit() {
    if (Object.keys(qAnswers).length < mod.quiz.length) return;
    setQuizSubmitted(prev => ({ ...prev, [modId]: true }));
    const score = mod.quiz.filter((q, i) => qAnswers[i] === q.a).length;
    if (score >= 4) setCompletedModules(prev => new Set([...prev, modId]));
  }

  function getQuizScore() {
    return mod.quiz.filter((q, i) => qAnswers[i] === q.a).length;
  }

  function copyPrompt(text, idx) {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedPrompt(idx);
    setTimeout(() => setCopiedPrompt(null), 2000);
  }

  function toggleCheckItem(key) {
    setChecklistState(prev => ({ ...prev, [key]: !prev[key] }));
  }

  const progress = (completedModules.size / MODULES.length) * 100;

  const G = {
    bg: "#0D0C09",
    surface: "#13120E",
    card: "#1A1813",
    cardHover: "#201E18",
    border: "#272420",
    borderLight: "#332F27",
    gold: "#C9A96E",
    goldDim: "rgba(201,169,110,0.2)",
    goldPale: "#E5D4A8",
    goldBright: "#DFC078",
    sage: "#7A8F72",
    sand: "#EDE5D5",
    sandMuted: "#B0A898",
    text: "#EDE5D5",
    textMuted: "#9A9080",
    textDim: "#6A6258",
    terra: "#C07058",
    success: "#7A8F72",
    successBg: "rgba(122,143,114,0.12)",
    errorBg: "rgba(192,112,88,0.12)",
  };

  const filteredGlossary = GLOSSARY.filter(g =>
    g.term.toLowerCase().includes(glossarySearch.toLowerCase()) ||
    g.def.toLowerCase().includes(glossarySearch.toLowerCase())
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: G.bg, fontFamily: "'Georgia', 'Times New Roman', serif", color: G.text, overflow: "hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(201,169,110,0.25); border-radius: 3px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(201,169,110,0.5); }
        .rt-font { font-family: 'Cormorant Garamond', Georgia, serif; }
        .rt-sans { font-family: 'Jost', system-ui, sans-serif; }
        .nav-item:hover { background: rgba(201,169,110,0.08) !important; }
        .module-item:hover { background: rgba(201,169,110,0.06) !important; }
        .tab-btn:hover { color: #C9A96E !important; }
        .quiz-opt:hover:not(.submitted) { border-color: rgba(201,169,110,0.5) !important; background: rgba(201,169,110,0.05) !important; }
        .btn-gold:hover { background: rgba(201,169,110,0.2) !important; }
        .copy-btn:hover { background: rgba(201,169,110,0.15) !important; }
      `}</style>

      {/* Top Bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", height: 56, borderBottom: `1px solid ${G.border}`, background: G.surface, flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button onClick={() => setSidebarOpen(p => !p)} style={{ background: "none", border: "none", color: G.textMuted, cursor: "pointer", padding: "4px 8px", fontSize: 18 }}>
            {sidebarOpen ? "⊟" : "⊞"}
          </button>
          <span className="rt-font" style={{ fontSize: 15, letterSpacing: "0.15em", color: G.gold, textTransform: "uppercase" }}>Rising Tide</span>
          <span style={{ color: G.border, fontSize: 14 }}>|</span>
          <span className="rt-sans" style={{ fontSize: 12, color: G.textMuted, letterSpacing: "0.05em" }}>Luxury Outdoors · Team Training</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 120, height: 3, background: G.border, borderRadius: 2 }}>
              <div style={{ width: `${progress}%`, height: "100%", background: G.gold, borderRadius: 2, transition: "width 0.5s ease" }} />
            </div>
            <span className="rt-sans" style={{ fontSize: 11, color: G.textMuted }}>{completedModules.size}/{MODULES.length}</span>
          </div>
        </div>
      </div>

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* Sidebar */}
        {sidebarOpen && (
          <div style={{ width: 260, background: G.surface, borderRight: `1px solid ${G.border}`, display: "flex", flexDirection: "column", overflow: "hidden", flexShrink: 0 }}>
            <div style={{ padding: "16px 20px 8px", borderBottom: `1px solid ${G.border}` }}>
              <p className="rt-sans" style={{ fontSize: 10, letterSpacing: "0.12em", color: G.textDim, textTransform: "uppercase", marginBottom: 4 }}>Navigation</p>
              {NAV_ITEMS.map(item => (
                <button key={item.id} className="nav-item" onClick={() => { setView(item.id); if (item.id === "course") {} }} style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "8px 10px", background: view === item.id ? "rgba(201,169,110,0.1)" : "transparent", border: "none", borderRadius: 6, color: view === item.id ? G.gold : G.textMuted, cursor: "pointer", textAlign: "left", marginBottom: 2, transition: "all 0.15s" }}>
                  <span className="rt-sans" style={{ fontSize: 12, opacity: 0.7 }}>{item.icon}</span>
                  <span className="rt-sans" style={{ fontSize: 12, letterSpacing: "0.02em" }}>{item.label}</span>
                </button>
              ))}
            </div>
            {view === "course" && (
              <div style={{ flex: 1, overflow: "auto", padding: "12px 12px" }}>
                <p className="rt-sans" style={{ fontSize: 10, letterSpacing: "0.12em", color: G.textDim, textTransform: "uppercase", padding: "4px 8px 8px" }}>Modules</p>
                {MODULES.map((m, i) => (
                  <button key={m.id} className="module-item" onClick={() => { setActiveModule(i); setActiveTab("lesson"); }} style={{ display: "flex", alignItems: "flex-start", gap: 10, width: "100%", padding: "10px 10px", background: i === activeModule ? "rgba(201,169,110,0.1)" : "transparent", border: `1px solid ${i === activeModule ? "rgba(201,169,110,0.25)" : "transparent"}`, borderRadius: 7, color: i === activeModule ? G.sand : G.textMuted, cursor: "pointer", textAlign: "left", marginBottom: 3, transition: "all 0.15s" }}>
                    <span className="rt-sans" style={{ fontSize: 11, color: completedModules.has(m.id) ? G.gold : G.textDim, minWidth: 18, marginTop: 1 }}>{completedModules.has(m.id) ? "✦" : `${m.id < 10 ? "0" + m.id : m.id}`}</span>
                    <span className="rt-sans" style={{ fontSize: 12, lineHeight: 1.4 }}>{m.title}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Main Content */}
        <div style={{ flex: 1, overflow: "auto", padding: "0" }}>
          {view === "course" && (
            <div style={{ maxWidth: 860, margin: "0 auto", padding: "32px 32px 64px" }}>
              {/* Module Header */}
              <div style={{ marginBottom: 28 }}>
                <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>Module {mod.id} of {MODULES.length}</p>
                <h1 className="rt-font" style={{ fontSize: 36, fontWeight: 400, color: G.sand, lineHeight: 1.15, marginBottom: 8 }}>{mod.title}</h1>
                <p className="rt-sans" style={{ fontSize: 14, color: G.textMuted, letterSpacing: "0.02em" }}>{mod.subtitle}</p>
                <div style={{ height: 1, background: `linear-gradient(to right, ${G.gold}40, transparent)`, marginTop: 20 }} />
              </div>

              {/* Tabs */}
              <div style={{ display: "flex", gap: 2, flexWrap: "wrap", marginBottom: 28, background: G.card, borderRadius: 10, padding: 4, border: `1px solid ${G.border}` }}>
                {TABS.map(t => (
                  <button key={t.id} className="tab-btn" onClick={() => setActiveTab(t.id)} style={{ padding: "8px 16px", background: activeTab === t.id ? G.bg : "transparent", border: activeTab === t.id ? `1px solid ${G.border}` : "1px solid transparent", borderRadius: 7, color: activeTab === t.id ? G.gold : G.textMuted, cursor: "pointer", transition: "all 0.15s", fontFamily: "'Jost', sans-serif", fontSize: 12, letterSpacing: "0.03em", fontWeight: activeTab === t.id ? 500 : 400 }}>
                    {t.label}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              {activeTab === "lesson" && (
                <div>
                  {mod.lesson.map((para, i) => (
                    <p key={i} className="rt-font" style={{ fontSize: 18, lineHeight: 1.75, color: G.sand, marginBottom: 20, fontWeight: 300 }}>{para}</p>
                  ))}
                </div>
              )}

              {activeTab === "terms" && (
                <div style={{ display: "grid", gap: 12 }}>
                  {mod.keyTerms.map((kt, i) => (
                    <div key={i} style={{ background: G.card, border: `1px solid ${G.border}`, borderLeft: `3px solid ${G.gold}`, borderRadius: 8, padding: "16px 20px" }}>
                      <p className="rt-font" style={{ fontSize: 17, fontWeight: 500, color: G.goldPale, marginBottom: 6 }}>{kt.term}</p>
                      <p className="rt-sans" style={{ fontSize: 13, color: G.sandMuted, lineHeight: 1.6 }}>{kt.def}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "why" && (
                <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: "28px 32px" }}>
                  <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>Why This Matters</p>
                  <p className="rt-font" style={{ fontSize: 19, lineHeight: 1.75, color: G.sand, fontWeight: 300 }}>{mod.whyItMatters}</p>
                </div>
              )}

              {activeTab === "rt" && (
                <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: "28px 32px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                    <span className="rt-font" style={{ fontSize: 13, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase" }}>Rising Tide Application</span>
                  </div>
                  <p className="rt-font" style={{ fontSize: 19, lineHeight: 1.75, color: G.sand, fontWeight: 300 }}>{mod.rtApplication}</p>
                </div>
              )}

              {activeTab === "mistakes" && (
                <div>
                  <p className="rt-sans" style={{ fontSize: 11, color: G.terra, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>Mistakes to Avoid</p>
                  <div style={{ display: "grid", gap: 10 }}>
                    {mod.mistakes.map((m, i) => (
                      <div key={i} style={{ background: G.card, border: `1px solid ${G.border}`, borderLeft: `3px solid ${G.terra}`, borderRadius: 8, padding: "14px 18px", display: "flex", gap: 14, alignItems: "flex-start" }}>
                        <span className="rt-sans" style={{ color: G.terra, fontSize: 16, marginTop: 1 }}>◌</span>
                        <p className="rt-sans" style={{ fontSize: 13, color: G.sandMuted, lineHeight: 1.6 }}>{m}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "quiz" && (
                <div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
                    <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase" }}>5-Question Quiz</p>
                    {qSubmitted && (
                      <div style={{ background: getQuizScore() >= 4 ? G.successBg : G.errorBg, border: `1px solid ${getQuizScore() >= 4 ? G.sage : G.terra}`, borderRadius: 8, padding: "6px 16px" }}>
                        <span className="rt-sans" style={{ fontSize: 13, color: getQuizScore() >= 4 ? G.sage : G.terra }}>{getQuizScore()}/5 — {getQuizScore() >= 4 ? "Module Complete ✦" : "Review and Retry"}</span>
                      </div>
                    )}
                  </div>
                  <div style={{ display: "grid", gap: 20 }}>
                    {mod.quiz.map((q, qi) => (
                      <div key={qi} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 10, padding: "20px 24px" }}>
                        <p className="rt-font" style={{ fontSize: 17, color: G.sand, marginBottom: 16, lineHeight: 1.5 }}><span style={{ color: G.textDim, marginRight: 8 }}>{qi + 1}.</span>{q.q}</p>
                        <div style={{ display: "grid", gap: 8 }}>
                          {q.opts.map((opt, oi) => {
                            const selected = qAnswers[qi] === oi;
                            const isCorrect = oi === q.a;
                            const showResult = qSubmitted;
                            let bg = "transparent", border = G.border, color = G.textMuted;
                            if (showResult && isCorrect) { bg = G.successBg; border = G.sage; color = G.sage; }
                            else if (showResult && selected && !isCorrect) { bg = G.errorBg; border = G.terra; color = G.terra; }
                            else if (selected && !showResult) { bg = G.goldDim; border = G.gold; color = G.goldPale; }
                            return (
                              <button key={oi} className={!qSubmitted ? "quiz-opt" : ""} onClick={() => handleQuizAnswer(qi, oi)} style={{ display: "flex", alignItems: "center", gap: 12, width: "100%", padding: "11px 16px", background: bg, border: `1px solid ${border}`, borderRadius: 7, color, cursor: qSubmitted ? "default" : "pointer", textAlign: "left", transition: "all 0.15s", fontFamily: "'Jost', sans-serif", fontSize: 13 }}>
                                <span style={{ width: 20, height: 20, borderRadius: "50%", border: `1px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, flexShrink: 0 }}>{showResult && isCorrect ? "✓" : showResult && selected && !isCorrect ? "✕" : String.fromCharCode(65 + oi)}</span>
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                  {!qSubmitted && (
                    <button className="btn-gold" onClick={handleQuizSubmit} style={{ marginTop: 24, padding: "12px 32px", background: "rgba(201,169,110,0.1)", border: `1px solid ${G.gold}`, borderRadius: 8, color: G.gold, cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase" }}>
                      Submit Answers
                    </button>
                  )}
                  {qSubmitted && getQuizScore() < 4 && (
                    <button className="btn-gold" onClick={() => { setQuizAnswers(prev => ({ ...prev, [modId]: {} })); setQuizSubmitted(prev => ({ ...prev, [modId]: false })); }} style={{ marginTop: 16, padding: "10px 24px", background: "transparent", border: `1px solid ${G.border}`, borderRadius: 8, color: G.textMuted, cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: 12 }}>
                      Retry Quiz
                    </button>
                  )}
                </div>
              )}

              {activeTab === "assignment" && (
                <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: "28px 32px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                    <span className="rt-font" style={{ fontSize: 13, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase" }}>Practice Assignment</span>
                  </div>
                  <p className="rt-font" style={{ fontSize: 18, lineHeight: 1.75, color: G.sand, fontWeight: 300 }}>{mod.assignment}</p>
                </div>
              )}

              {activeTab === "cheatsheet" && (
                <div>
                  <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>Field Reference</p>
                  <div style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 12, padding: "24px 28px" }}>
                    <div style={{ display: "grid", gap: 10 }}>
                      {mod.cheatSheet.map((item, i) => (
                        <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", padding: "10px 14px", background: G.bg, borderRadius: 7, border: `1px solid ${G.border}` }}>
                          <span style={{ color: G.gold, fontSize: 12, marginTop: 2 }}>◈</span>
                          <span className="rt-sans" style={{ fontSize: 13, color: G.sandMuted, lineHeight: 1.5 }}>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Module Navigation */}
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 40, paddingTop: 24, borderTop: `1px solid ${G.border}` }}>
                <button onClick={() => { if (activeModule > 0) { setActiveModule(p => p - 1); setActiveTab("lesson"); } }} disabled={activeModule === 0} style={{ padding: "10px 20px", background: "transparent", border: `1px solid ${activeModule === 0 ? G.border : G.borderLight}`, borderRadius: 7, color: activeModule === 0 ? G.textDim : G.textMuted, cursor: activeModule === 0 ? "default" : "pointer", fontFamily: "'Jost', sans-serif", fontSize: 12 }}>
                  ← Previous Module
                </button>
                <button onClick={() => { if (activeModule < MODULES.length - 1) { setActiveModule(p => p + 1); setActiveTab("lesson"); } }} disabled={activeModule === MODULES.length - 1} style={{ padding: "10px 20px", background: activeModule === MODULES.length - 1 ? "transparent" : G.goldDim, border: `1px solid ${activeModule === MODULES.length - 1 ? G.border : G.gold}`, borderRadius: 7, color: activeModule === MODULES.length - 1 ? G.textDim : G.gold, cursor: activeModule === MODULES.length - 1 ? "default" : "pointer", fontFamily: "'Jost', sans-serif", fontSize: 12 }}>
                  Next Module →
                </button>
              </div>
            </div>
          )}

          {view === "glossary" && (
            <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 32px 64px" }}>
              <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>Reference</p>
              <h1 className="rt-font" style={{ fontSize: 36, fontWeight: 400, color: G.sand, marginBottom: 24 }}>Glossary</h1>
              <div style={{ marginBottom: 24 }}>
                <input value={glossarySearch} onChange={e => setGlossarySearch(e.target.value)} placeholder="Search terms and definitions..." style={{ width: "100%", padding: "12px 16px", background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, color: G.sand, fontFamily: "'Jost', sans-serif", fontSize: 13, outline: "none" }} />
              </div>
              <div style={{ display: "grid", gap: 8 }}>
                {filteredGlossary.map((g, i) => (
                  <div key={i} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, padding: "14px 20px", display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ minWidth: 180 }}>
                      <span className="rt-font" style={{ fontSize: 16, fontWeight: 500, color: G.goldPale }}>{g.term}</span>
                    </div>
                    <p className="rt-sans" style={{ fontSize: 13, color: G.sandMuted, lineHeight: 1.6 }}>{g.def}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === "discovery" && (
            <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 32px 64px" }}>
              <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>Client Tools</p>
              <h1 className="rt-font" style={{ fontSize: 36, fontWeight: 400, color: G.sand, marginBottom: 8 }}>Client Discovery Question Bank</h1>
              <p className="rt-sans" style={{ fontSize: 13, color: G.textMuted, marginBottom: 32 }}>Use these in consultations to uncover the vision behind every project.</p>
              {DISCOVERY_QUESTIONS.map((cat, ci) => (
                <div key={ci} style={{ marginBottom: 28 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14, paddingBottom: 10, borderBottom: `1px solid ${G.border}` }}>
                    <span style={{ color: G.gold }}>{cat.icon}</span>
                    <span className="rt-sans" style={{ fontSize: 12, color: G.gold, letterSpacing: "0.1em", textTransform: "uppercase" }}>{cat.category}</span>
                  </div>
                  <div style={{ display: "grid", gap: 8 }}>
                    {cat.questions.map((q, qi) => (
                      <div key={qi} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 8, padding: "13px 18px", display: "flex", gap: 12, alignItems: "flex-start" }}>
                        <span className="rt-sans" style={{ color: G.textDim, fontSize: 12, marginTop: 2 }}>◌</span>
                        <p className="rt-font" style={{ fontSize: 16, color: G.sand, lineHeight: 1.5, fontStyle: "italic", fontWeight: 300 }}>"{q}"</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {view === "sitechecklist" && (
            <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 32px 64px" }}>
              <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>Field Tools</p>
              <h1 className="rt-font" style={{ fontSize: 36, fontWeight: 400, color: G.sand, marginBottom: 8 }}>Site Analysis Checklist</h1>
              <p className="rt-sans" style={{ fontSize: 13, color: G.textMuted, marginBottom: 32 }}>Complete before every design begins. No exceptions.</p>
              {SITE_CHECKLIST.map((cat, ci) => (
                <div key={ci} style={{ marginBottom: 24 }}>
                  <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>{cat.category}</p>
                  <div style={{ display: "grid", gap: 6 }}>
                    {cat.items.map((item, ii) => {
                      const key = `site-${ci}-${ii}`;
                      return (
                        <button key={ii} onClick={() => toggleCheckItem(key)} style={{ display: "flex", alignItems: "flex-start", gap: 12, width: "100%", padding: "11px 16px", background: checklistState[key] ? G.successBg : G.card, border: `1px solid ${checklistState[key] ? G.sage : G.border}`, borderRadius: 7, cursor: "pointer", textAlign: "left" }}>
                          <div style={{ width: 18, height: 18, border: `1px solid ${checklistState[key] ? G.sage : G.borderLight}`, borderRadius: 4, background: checklistState[key] ? G.sage : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                            {checklistState[key] && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
                          </div>
                          <span className="rt-sans" style={{ fontSize: 13, color: checklistState[key] ? G.sage : G.sandMuted, lineHeight: 1.5, textDecoration: checklistState[key] ? "line-through" : "none" }}>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {view === "presentchecklist" && (
            <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 32px 64px" }}>
              <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>Client Experience</p>
              <h1 className="rt-font" style={{ fontSize: 36, fontWeight: 400, color: G.sand, marginBottom: 8 }}>Design Presentation Checklist</h1>
              <p className="rt-sans" style={{ fontSize: 13, color: G.textMuted, marginBottom: 32 }}>Review before every client presentation. The experience matters as much as the design.</p>
              <div style={{ display: "grid", gap: 8 }}>
                {PRESENTATION_CHECKLIST.map((item, i) => {
                  const key = `pres-${i}`;
                  return (
                    <button key={i} onClick={() => toggleCheckItem(key)} style={{ display: "flex", alignItems: "flex-start", gap: 14, width: "100%", padding: "13px 18px", background: checklistState[key] ? G.successBg : G.card, border: `1px solid ${checklistState[key] ? G.sage : G.border}`, borderRadius: 8, cursor: "pointer", textAlign: "left" }}>
                      <div style={{ width: 20, height: 20, border: `1px solid ${checklistState[key] ? G.sage : G.borderLight}`, borderRadius: 5, background: checklistState[key] ? G.sage : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                        {checklistState[key] && <span style={{ color: "#fff", fontSize: 12 }}>✓</span>}
                      </div>
                      <span className="rt-font" style={{ fontSize: 16, color: checklistState[key] ? G.sage : G.sand, lineHeight: 1.5, fontWeight: 300, textDecoration: checklistState[key] ? "line-through" : "none" }}>{item}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {view === "selections" && (
            <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 32px 64px" }}>
              <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>Project Process</p>
              <h1 className="rt-font" style={{ fontSize: 36, fontWeight: 400, color: G.sand, marginBottom: 8 }}>Selections Checklist</h1>
              <p className="rt-sans" style={{ fontSize: 13, color: G.textMuted, marginBottom: 32 }}>Every decision that needs to be made before construction begins.</p>
              {SELECTIONS_CHECKLIST.map((cat, ci) => (
                <div key={ci} style={{ marginBottom: 24 }}>
                  <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>{cat.category}</p>
                  <div style={{ display: "grid", gap: 6 }}>
                    {cat.items.map((item, ii) => {
                      const key = `sel-${ci}-${ii}`;
                      return (
                        <button key={ii} onClick={() => toggleCheckItem(key)} style={{ display: "flex", alignItems: "flex-start", gap: 12, width: "100%", padding: "11px 16px", background: checklistState[key] ? G.successBg : G.card, border: `1px solid ${checklistState[key] ? G.sage : G.border}`, borderRadius: 7, cursor: "pointer", textAlign: "left" }}>
                          <div style={{ width: 18, height: 18, border: `1px solid ${checklistState[key] ? G.sage : G.borderLight}`, borderRadius: 4, background: checklistState[key] ? G.sage : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
                            {checklistState[key] && <span style={{ color: "#fff", fontSize: 11 }}>✓</span>}
                          </div>
                          <span className="rt-sans" style={{ fontSize: 13, color: checklistState[key] ? G.sage : G.sandMuted, lineHeight: 1.5, textDecoration: checklistState[key] ? "line-through" : "none" }}>{item}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {view === "prompts" && (
            <div style={{ maxWidth: 800, margin: "0 auto", padding: "32px 32px 64px" }}>
              <p className="rt-sans" style={{ fontSize: 11, color: G.gold, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 8 }}>AI Tools</p>
              <h1 className="rt-font" style={{ fontSize: 36, fontWeight: 400, color: G.sand, marginBottom: 8 }}>AI Prompt Library</h1>
              <p className="rt-sans" style={{ fontSize: 13, color: G.textMuted, marginBottom: 32 }}>Copy, customize, and paste these into any AI assistant to support design thinking and client communication. Replace the bracketed placeholders with your specific details.</p>
              {AI_PROMPTS.map((cat, ci) => (
                <div key={ci} style={{ marginBottom: 32 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, paddingBottom: 12, borderBottom: `1px solid ${G.border}` }}>
                    <span style={{ color: G.gold }}>{cat.icon}</span>
                    <span className="rt-sans" style={{ fontSize: 12, color: G.gold, letterSpacing: "0.1em", textTransform: "uppercase" }}>{cat.category}</span>
                  </div>
                  <div style={{ display: "grid", gap: 14 }}>
                    {cat.prompts.map((p, pi) => {
                      const key = `${ci}-${pi}`;
                      return (
                        <div key={pi} style={{ background: G.card, border: `1px solid ${G.border}`, borderRadius: 10, overflow: "hidden" }}>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 20px", borderBottom: `1px solid ${G.border}` }}>
                            <span className="rt-font" style={{ fontSize: 16, color: G.goldPale }}>{p.title}</span>
                            <button className="copy-btn" onClick={() => copyPrompt(p.prompt, key)} style={{ padding: "6px 14px", background: copiedPrompt === key ? G.successBg : "transparent", border: `1px solid ${copiedPrompt === key ? G.sage : G.borderLight}`, borderRadius: 6, color: copiedPrompt === key ? G.sage : G.textMuted, cursor: "pointer", fontFamily: "'Jost', sans-serif", fontSize: 11, letterSpacing: "0.05em", transition: "all 0.15s" }}>
                              {copiedPrompt === key ? "✓ Copied" : "Copy Prompt"}
                            </button>
                          </div>
                          <div style={{ padding: "16px 20px" }}>
                            <p className="rt-sans" style={{ fontSize: 12, color: G.textMuted, lineHeight: 1.7, fontStyle: "normal" }}>{p.prompt}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
