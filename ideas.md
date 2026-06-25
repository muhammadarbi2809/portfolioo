# Muhammad Arbi — Cinematic Portfolio · Design Brainstorm

## Three Stylistic Approaches

### 1. Obsidian Observatory
A space-observatory feel: a single luminous crystalline object suspended in a void of pure black, with cyan instrument-glow. Cold, precise, awe-first.
**Probability: 0.04**

### 2. Liquid Titanium
Brushed-metal editorial luxury; molten silver sculpture morphing through states, warm-cool metallic reflections, oversized serif headlines as architecture.
**Probability: 0.03**

### 3. Aurora Cartography
A dark navigational chart of a young mind: constellations, drifting particles, an evolving low-poly geode that gains facets as you scroll — like mapping a growing intellect.
**Probability: 0.06**

---

## CHOSEN APPROACH → "Obsidian Observatory" (with Aurora particle DNA)

**Design Movement:** Cinematic minimalism meets Swiss editorial — the visual language of an Apple keynote film crossed with a planetarium exhibition. Architectural negative space, instrument-grade precision.

**Core Principles:**
1. Void-first: pure black canvas where light is the only luxury; restraint over decoration.
2. One hero object: a persistent evolving crystalline sculpture that is the emotional protagonist.
3. Type as architecture: oversized Canela-style serif display fractured by precise mono labels.
4. Motion is camera, not page: scroll = a dolly through a dark exhibition hall.

**Color Philosophy:** Black is not "background" — it is the gallery. Electric blue + cyan glow are the only saturated colors, used like museum spotlighting to signal life, energy, and intellect emerging from darkness. Titanium silver and soft white carry the type. The emotional intent: cold awe warming into human curiosity.

**Layout Paradigm:** Asymmetric, off-axis. Section numbers (01–09) anchored to a fixed left rail like exhibit plaques. Content drifts to thirds — never centered SaaS blocks. The 3D sculpture lives behind/between content in a fixed canvas layer.

**Signature Elements:**
1. The evolving crystal sculpture (icosahedron → faceted geode → radiant completed form).
2. Cyan "ignition lines" — thin glowing rules that draw themselves on scroll.
3. Section plaques: `/ 03 — CAREER` mono labels with a glowing tick.

**Interaction Philosophy:** Every interaction feels instrument-grade: cursor parallax nudges the sculpture, hover reveals soft cyan bloom, scroll velocity subtly disturbs particles. Nothing bouncy — everything weighted and cinematic.

**Animation:** GSAP ScrollTrigger pins + Lenis smooth scroll. Sculpture geometry/material/particles driven by a global scroll-progress value. Headlines mask-reveal upward with stagger. Easing: cubic-bezier(0.23,1,0.32,1) for entrances; long, slow eases for camera moves. Respect prefers-reduced-motion.

**Typography System:**
- Display: "Cormorant Garamond" (free Canela/Editorial-New stand-in) — oversized, light weight, architectural.
- UI/Body: "Inter" tight tracking; Labels: "JetBrains Mono" / "Space Mono" for plaque numbers.
- Hierarchy: enormous serif H1 (clamp up to ~12vw), small mono eyebrows, generous body leading.

**Brand Essence:** A cinematic exhibition of a young, award-winning developer's mind — for anyone who should remember his name — different because it treats a 12-year-old's curiosity with the gravity of a flagship product launch. Personality: precise, luminous, fearless.

**Brand Voice:** Confident, sparse, cinematic. Headlines are statements, not greetings.
- Example 1: "The youngest in the room. Rarely the quietest mind."
- Example 2: "I don't wait to be old enough. I build."

**Wordmark & Logo:** A monogram "MA" formed from two intersecting faceted planes — a small crystalline mark echoing the hero sculpture, cyan-edged on black. Never the name in a default font.

**Signature Brand Color:** Ignition Cyan — `#22D3EE` glowing over pure black `#000000`, supported by electric blue `#3B82F6`.
