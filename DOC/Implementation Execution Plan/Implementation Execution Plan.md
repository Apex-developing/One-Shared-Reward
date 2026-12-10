## Implementation Execution Plan  
**Version:** 1.0 **Based on:** Landing Page Design & Technical Specification v1.1 **Project:** Reward Economy Platform **Implementation approach:** Incremental / Task-based / Test-driven where practical **Architecture:** Astro + TypeScript + Tailwind CSS + Three.js + GSAP **Hosting:** Cloudflare Workers Static Assets **3D Geometry:** 100% Procedural at Launch **Backend:** Not required **Database:** Not required  
  
## 0. PROJECT EXECUTION PRINCIPLES  
## 0.1. Main Objective  
Implement the Reward Economy Platform landing page as a premium, investor-facing website that visually explains:  
1. Multiple independent gaming platforms.  
2. Multiple games inside each platform.  
3. Shared economic infrastructure.  
4. Advertising revenue flowing into a common Reward Pool.  
5. The central Reward Hub.  
6. Seasonal rewards and token distribution.  
The implementation must follow the approved design direction:  
**Layer3 gives the structure.** **TON gives the motion.** **Three.js gives the world.**  
## 0.2. Mandatory Technical Constraints  
These constraints apply to every implementation phase.  
**3D Geometry**  
* 100% of all 3D geometry must be generated procedurally using Three.js.  
* No Blender-created models.  
* No downloaded GLB/GLTF models.  
* No external 3D geometry libraries or model assets.  
* No pre-rendered 3D models used as substitutes for interactive geometry.  
* SVG, CSS, HTML, textures, and actual 2D game screenshots are allowed.  
* All reusable 3D objects must be generated through project-owned TypeScript modules.  
**Architecture**  
* Astro for the website.  
* TypeScript for application logic.  
* Tailwind CSS for styling.  
* Three.js for 3D rendering.  
* GSAP for coordinated animations.  
* Cloudflare Workers Static Assets for hosting.  
* GitHub for source control and CI/CD.  
**Infrastructure**  
* No always-on server.  
* No dedicated backend.  
* No database.  
* No user authentication.  
* No wallet connection.  
* No live token price.  
* No personal reward balance.  
* No live leaderboard.  
**Design**  
* Premium, restrained, dark visual identity.  
* Hexagonal geometry as the primary visual metaphor.  
* One primary 3D scene.  
* Actual game screenshots.  
* Mobile-first performance considerations.  
* All essential information must remain accessible without WebGL.  
  
## 0.3. Definition of Done  
A task is complete only when:  
1. The requested functionality is implemented.  
2. The implementation follows the technical specification.  
3. No unrelated functionality has been introduced.  
4. TypeScript checks pass where applicable.  
5. The application builds successfully.  
6. Relevant manual or automated tests pass.  
7. No obvious console errors remain.  
8. The implementation is committed to Git.  
9. The task's acceptance criteria are satisfied.  
For 3D tasks, also verify:  
* No geometry is loaded from external model files.  
* Geometry and materials are disposed of correctly.  
* No unnecessary objects are created every frame.  
* The result is visually consistent with the design system.  
  
## PHASE 1 — PROJECT FOUNDATION  
**Objective:** Create a clean, reproducible development environment and establish the technical foundation.  
**Expected result:** A running Astro application with TypeScript, Tailwind CSS, Git, and a basic deployment-ready structure.  
## 1.1. Repository Initialization  
**TASK P1-001 — Create project repository**  
Instructions:  
* Create a dedicated Git repository.  
* Set the repository name to reward-economy-landing.  
* Initialize the default branch.  
* Add a README.md.  
* Add .gitignore.  
* Ensure node_modules, build outputs, local environment files, and temporary files are excluded.  
Acceptance criteria:  
* Repository exists.  
* Initial commit is created.  
* No generated dependencies are committed.  
**TASK P1-002 — Initialize Astro**  
Instructions:  
* Create a new Astro project.  
* Use TypeScript.  
* Select strict TypeScript configuration.  
* Remove unnecessary example components.  
* Verify that the development server starts.  
Acceptance criteria:  
* Astro starts successfully.  
* TypeScript configuration is strict.  
* The default page can be accessed locally.  
**TASK P1-003 — Configure Tailwind CSS**  
Instructions:  
* Install and configure Tailwind CSS using the currently recommended Astro integration.  
* Verify that utility classes work.  
* Remove unnecessary default styling.  
* Create a minimal global stylesheet.  
Acceptance criteria:  
* Tailwind classes render correctly.  
* No conflicting CSS frameworks are installed.  
**TASK P1-004 — Configure TypeScript aliases**  
Instructions:  
* Configure path aliases.  
* Use @/components, @/lib, @/content, @/styles, and @/types.  
* Verify aliases in Astro and TypeScript.  
Acceptance criteria:  
* Imports resolve correctly.  
* No TypeScript alias errors.  
**TASK P1-005 — Establish project scripts**  
Instructions: Create npm scripts for:  
* dev  
* build  
* preview  
* check  
* lint  
* format  
Add the required tooling.  
Acceptance criteria:  
* All scripts run.  
* Build and type checks can be executed independently.  
## 1.2. Code Quality  
**TASK P1-006 — Configure ESLint**  
Instructions:  
* Configure ESLint for TypeScript and Astro.  
* Enable recommended rules.  
* Avoid excessive custom restrictions.  
* Ensure the configuration works with the project's file types.  
Acceptance criteria:  
* Lint command runs.  
* No unexplained lint errors.  
**TASK P1-007 — Configure Prettier**  
Instructions:  
* Configure formatting for TypeScript, Astro, JSON, CSS, and Markdown.  
* Add a consistent formatting convention.  
* Ensure formatting does not conflict with ESLint.  
Acceptance criteria:  
* Prettier can format the entire project.  
* Formatting is reproducible.  
**TASK P1-008 — Create base project documentation**  
Create:  
* README.md  
* ARCHITECTURE.md  
* DEVELOPMENT.md  
Document:  
* Project purpose.  
* Main technologies.  
* Installation.  
* Development commands.  
* Build commands.  
* High-level architecture.  
Acceptance criteria:  
* A new developer can start the project using documentation alone.  
## 1.3. Git Workflow  
**TASK P1-009 — Establish branch conventions**  
Suggested branches:  
* main  
* develop  
* feature/*  
* fix/*  
Instructions:  
* Define commit conventions.  
* Use small, focused commits.  
* Avoid committing incomplete generated files.  
Acceptance criteria:  
* Git workflow is documented.  
**TASK P1-010 — Create initial CI pipeline**  
Instructions:  
* Add GitHub Actions workflow.  
* Run dependency installation.  
* Run TypeScript checks.  
* Run lint.  
* Run production build.  
Acceptance criteria:  
* Workflow runs on pull requests and pushes.  
* Failed checks block successful validation.  
**Phase 1 Exit Criteria**  
* Project starts locally.  
* Production build works.  
* TypeScript checks pass.  
* CI workflow is operational.  
* Documentation exists.  
  
## PHASE 2 — DESIGN SYSTEM AND CONTENT FOUNDATION  
**Objective:** Establish the visual identity, reusable UI components, and content model before implementing the 3D scene.  
**Expected result:** A working design system and a content-driven website foundation.  
## 2.1. Design Tokens  
**TASK P2-001 — Define color tokens**  
Implement the approved palette:  

| Token          | Value   |
| -------------- | ------- |
| Background     | #0B1020 |
| Background Alt | #11182B |
| Surface        | #182238 |
| Surface Raised | #202D46 |
| Primary        | #8979EE |
| Secondary      | #5CCDBB |
| Gold           | #E5BB70 |
| Text Primary   | #F5F6FC |
| Text Secondary | #A6B1C6 |
| Border         | #303D56 |
  
Instructions:  
* Define CSS variables.  
* Map variables to Tailwind theme tokens.  
* Avoid hardcoding colors in individual components.  
Acceptance criteria:  
* Colors are accessible through shared tokens.  
* Components use tokens consistently.  
**TASK P2-002 — Define typography system**  
Instructions:  
* Select Space Grotesk or Sora for headings.  
* Use Inter for body text.  
* Define font weights.  
* Define heading sizes.  
* Define body sizes.  
* Define line heights.  
* Define responsive typography rules.  
Acceptance criteria:  
* Typography is consistent across the site.  
* No arbitrary font sizes are introduced without a reason.  
**TASK P2-003 — Define spacing and layout system**  
Instructions: Define:  
* Page container width.  
* Section spacing.  
* Grid gaps.  
* Card padding.  
* Border radius.  
* Standard content widths.  
Acceptance criteria:  
* Main page sections use a consistent layout system.  
**TASK P2-004 — Define responsive breakpoints**  
Instructions:  
* Define mobile, tablet, desktop, and wide-screen breakpoints.  
* Document expected layout behavior.  
* Ensure breakpoints are consistent between CSS and 3D scene logic.  
Acceptance criteria:  
* No conflicting breakpoint definitions.  
* Responsive behavior is documented.  
## 2.2. Reusable UI Components  
**TASK P2-005 — Create Button component**  
Variants:  
* Primary.  
* Secondary.  
* Ghost.  
* Text.  
Requirements:  
* Hover state.  
* Focus state.  
* Disabled state.  
* Keyboard accessibility.  
Acceptance criteria:  
* All CTA buttons use the same component.  
**TASK P2-006 — Create Container component**  
Instructions:  
* Define standard page width.  
* Support responsive horizontal padding.  
* Avoid duplicated container logic.  
Acceptance criteria:  
* All major sections use the shared container.  
**TASK P2-007 — Create Section component**  
Instructions:  
* Standardize section spacing.  
* Support optional eyebrow labels.  
* Support section headings and descriptions.  
Acceptance criteria:  
* Main sections follow consistent structure.  
**TASK P2-008 — Create Card component**  
Requirements:  
* Default surface.  
* Hover treatment.  
* Border.  
* Optional accent.  
* Responsive padding.  
Acceptance criteria:  
* Platform and game cards can reuse the component.  
**TASK P2-009 — Create Icon component**  
Instructions:  
* Establish one consistent icon approach.  
* Use SVG or a suitable icon library.  
* Avoid mixing unrelated icon styles.  
Acceptance criteria:  
* Icons are consistent and scalable.  
## 2.3. Content Model  
**TASK P2-010 — Define Game type**  
Create TypeScript interface:  
```
interface Game {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  status: 'live' | 'development' | 'planned';
}
```
Acceptance criteria:  
* Type supports all required game metadata.  
**TASK P2-011 — Define GamingPlatform type**  
Create:  
```
interface GamingPlatform {
  id: string;
  name: string;
  description: string;
  status: 'live' | 'development' | 'planned';
  games: Game[];
}
```
Acceptance criteria:  
* One platform can contain any number of games.  
**TASK P2-012 — Define roadmap data type**  
Instructions:  
* Create a typed structure for roadmap phases.  
* Support title, description, status, and optional date.  
* Do not require dates for unconfirmed milestones.  
Acceptance criteria:  
* Roadmap content is independent of page layout.  
**TASK P2-013 — Define tokenomics configuration**  
Instructions: Create a typed configuration containing:  
* Platform Fee: 10%.  
* Operating Reserve: 15%.  
* Reward Pool: 75%.  
* Contribution Rewards: 95% of Reward Pool.  
* Lucky Rewards: 5% of Reward Pool.  
* First Prize: 2.5% of entire Reward Pool.  
* Second Prize: 1.5% of entire Reward Pool.  
* Third Prize: 1% of entire Reward Pool.  
Acceptance criteria:  
* Values are stored centrally.  
* Calculations can reference the same source of truth.  
**TASK P2-014 — Add initial content data**  
Instructions:  
* Add placeholder platform records.  
* Add placeholder game records.  
* Use explicit placeholder images only until actual screenshots are supplied.  
* Mark all placeholder content clearly.  
Acceptance criteria:  
* Content renders from data.  
* No content is duplicated directly across components.  
**Phase 2 Exit Criteria**  
* Design tokens exist.  
* UI components exist.  
* Content model is typed.  
* Platform/game relationships work.  
* Tokenomics configuration is centralized.  
  
## PHASE 3 — PROCEDURAL 3D FOUNDATION  
**Objective:** Build the reusable procedural geometry system.  
This is a critical phase.  
Do not start the full landing page 3D integration until the geometry system is stable.  
**Expected result:** Reusable geometry generators capable of producing all required 3D objects without external model assets.  
## 3.1. Three.js Integration  
**TASK P3-001 — Install Three.js**  
Instructions:  
* Add Three.js.  
* Add TypeScript type support if required by the selected version.  
* Verify imports.  
* Avoid introducing unnecessary 3D frameworks.  
Acceptance criteria:  
* Three.js works inside the Astro project.  
**TASK P3-002 — Create Three.js client entry point**  
Instructions:  
* Create a client-side entry point for the 3D scene.  
* Ensure browser-only APIs are not accessed during Astro static rendering.  
* Use dynamic imports where appropriate.  
Acceptance criteria:  
* Production build works without browser-global errors.  
**TASK P3-003 — Create SceneManager**  
Responsibilities:  
* Initialize scene.  
* Initialize renderer.  
* Initialize camera.  
* Manage animation loop.  
* Handle resizing.  
* Dispose resources.  
Acceptance criteria:  
* A basic scene can render.  
* Scene lifecycle is explicit.  
**TASK P3-004 — Create CameraController**  
Instructions:  
* Support perspective camera.  
* Configure default camera position.  
* Support viewport aspect ratio.  
* Keep camera movement restrained.  
* Provide a method to update the camera on resize.  
Acceptance criteria:  
* Scene remains visible and correctly framed at different viewport sizes.  
**TASK P3-005 — Create Lighting system**  
Instructions:  
* Add ambient or hemisphere lighting.  
* Add directional lighting.  
* Add a limited number of point lights.  
* Centralize lighting configuration.  
Acceptance criteria:  
* Objects are visible with a coherent lighting setup.  
* Lighting is not hardcoded separately in every object.  
## 3.2. Hexagonal Geometry Generators  
**TASK P3-006 — Create HexGeometry generator**  
Instructions:  
* Generate a six-sided shape.  
* Support radius.  
* Support orientation.  
* Support position.  
* Support configurable dimensions.  
Acceptance criteria:  
* Geometry can be generated with different radii.  
* Shape is geometrically correct.  
**TASK P3-007 — Implement extrusion**  
Instructions:  
* Use THREE.ExtrudeGeometry or custom BufferGeometry.  
* Add configurable depth.  
* Verify front and side faces.  
* Check normals and material groups.  
Acceptance criteria:  
* Hexagonal geometry has correct thickness.  
* Lighting works on all visible surfaces.  
**TASK P3-008 — Implement bevel-like edges**  
Instructions:  
* Implement bevel parameters.  
* Support configurable bevel size.  
* Support bevel segments.  
* Verify visual quality.  
* Avoid unnecessarily dense geometry.  
Acceptance criteria:  
* Objects have premium-looking edges.  
* Geometry remains performant.  
**TASK P3-009 — Create layered hex geometry**  
Instructions:  
* Support multiple hexagonal layers.  
* Allow different radii and depths.  
* Support relative positioning.  
* Support independent materials.  
Acceptance criteria:  
* Multiple layers can be composed into a single logical object.  
**TASK P3-010 — Create RingGeometry**  
Instructions:  
* Create reusable ring or border geometry.  
* Support inner and outer radius.  
* Support depth.  
* Support color and material configuration.  
Acceptance criteria:  
* Reusable for Platform Hex and Reward Hub.  
**TASK P3-011 — Create geometry validation tests**  
Test:  
* Radius changes.  
* Depth changes.  
* Bevel changes.  
* Layer composition.  
* Geometry bounding boxes.  
* Non-zero vertex counts.  
* Valid normals.  
Acceptance criteria:  
* Geometry generators produce valid geometry for supported parameters.  
## 3.3. Materials  
**TASK P3-012 — Create Materials module**  
Instructions:  
* Create shared metallic material.  
* Create matte material.  
* Create emissive accent material.  
* Create gold reward material.  
* Create silver reward material.  
* Create neutral dark material.  
Acceptance criteria:  
* Objects can reuse materials.  
* Material configuration is centralized.  
**TASK P3-013 — Tune material appearance**  
Instructions:  
* Test different roughness values.  
* Test metalness.  
* Test emissive intensity.  
* Check colors under the selected lighting.  
* Avoid overusing bloom.  
Acceptance criteria:  
* Material system matches the premium visual direction.  
**TASK P3-014 — Add procedural decorative details**  
Instructions:  
* Create reusable decorative elements.  
* Use geometry layers, rings, grooves, and small shapes.  
* Avoid excessive details.  
* Keep all geometry generated by code.  
Acceptance criteria:  
* Decorative details do not depend on external models.  
**Phase 3 Exit Criteria**  
* Geometry generators work.  
* Hex geometry is reusable.  
* Beveled and layered geometry works.  
* Materials are centralized.  
* Geometry validation passes.  
* No external 3D models are used.  
  
## PHASE 4 — PROCEDURAL 3D OBJECTS  
**Objective:** Build the actual objects used in the ecosystem.  
**Expected result:** Platform Hexes, Reward Hub, Hex Coins, Energy Paths, and Particle Systems.  
## 4.1. Platform Hex  
**TASK P4-001 — Create PlatformHex class**  
Instructions:  
* Compose a base hex.  
* Add raised central surface.  
* Add border layers.  
* Add decorative ring.  
* Use shared geometry and materials.  
Acceptance criteria:  
* Platform Hex can be created through configuration.  
**TASK P4-002 — Add platform visual states**  
States:  
* Idle.  
* Hover.  
* Selected.  
* Connected.  
Instructions:  
* Define visual differences.  
* Implement state changes.  
* Avoid rebuilding the entire geometry on every state transition.  
Acceptance criteria:  
* State transitions work without geometry leaks.  
**TASK P4-003 — Add platform positioning**  
Instructions:  
* Define reusable platform positions.  
* Support 3–4 initial platforms.  
* Keep the central Hub visually dominant.  
* Ensure enough space for labels.  
Acceptance criteria:  
* Platform layout is balanced.  
**TASK P4-004 — Add platform interaction**  
Instructions:  
* Implement raycasting.  
* Detect pointer hover.  
* Detect clicks.  
* Map intersections to platform IDs.  
* Keep interaction separate from rendering logic.  
Acceptance criteria:  
* Platform selection works.  
* Pointer interaction does not break camera or page scrolling.  
## 4.2. Reward Hub  
**TASK P4-005 — Create RewardHub base geometry**  
Instructions:  
* Create layered hexagonal base.  
* Add outer ring.  
* Add inner platform.  
* Add central core.  
Acceptance criteria:  
* Hub is recognizable as the central structure.  
**TASK P4-006 — Separate Hub animation layers**  
Instructions:  
* Make movable layers independent.  
* Define pivot points.  
* Ensure transformations occur around correct axes.  
* Avoid rebuilding meshes during animation.  
Acceptance criteria:  
* Hub layers can be animated independently.  
**TASK P4-007 — Create Hub core**  
Instructions:  
* Add inner illuminated structure.  
* Use emissive material.  
* Add restrained glow.  
* Keep core geometry simple.  
Acceptance criteria:  
* Core is visually distinct without excessive effects.  
**TASK P4-008 — Add Hub idle state**  
Instructions:  
* Add subtle idle movement.  
* Add slow core pulse.  
* Avoid continuous large rotations.  
Acceptance criteria:  
* Hub looks active but not distracting.  
## 4.3. Hex Coins  
**TASK P4-009 — Create HexCoin base geometry**  
Instructions:  
* Create hexagonal body.  
* Add extrusion.  
* Add bevel-like edge.  
* Add inner decorative surface.  
Acceptance criteria:  
* Coin geometry is reusable.  
**TASK P4-010 — Create coin material variants**  
Variants:  
* Contribution.  
* First Prize.  
* Second Prize.  
* Third Prize.  
Instructions:  
* Define separate color and material configurations.  
* Maintain consistent geometry.  
* Use color to distinguish reward types.  
Acceptance criteria:  
* Four coins share geometry logic but have distinct visual identities.  
**TASK P4-011 — Add coin labels**  
Instructions:  
* Use HTML overlay or generated texture.  
* Keep text readable.  
* Support responsive scaling.  
* Avoid embedding complex text into manually constructed geometry.  
Acceptance criteria:  
* Labels remain readable at intended display sizes.  
**TASK P4-012 — Create coin positioning system**  
Instructions:  
* Define final coin positions around or above the Hub.  
* Avoid overlaps.  
* Ensure all four labels are visible.  
* Support desktop and mobile layouts.  
Acceptance criteria:  
* Four coins can be displayed simultaneously.  
## 4.4. Energy Flow  
**TASK P4-013 — Create EnergyPath**  
Instructions:  
* Generate paths using curves.  
* Connect platform positions to the Hub.  
* Support configurable start and end points.  
* Use reusable geometry.  
Acceptance criteria:  
* All paths terminate at the Hub.  
**TASK P4-014 — Create animated flow effect**  
Instructions:  
* Implement traveling light pulses.  
* Use particles or shader-based animation where justified.  
* Keep the effect lightweight.  
* Avoid creating and deleting particles every frame.  
Acceptance criteria:  
* Energy appears to move toward the Hub.  
**TASK P4-015 — Create ParticleField**  
Instructions:  
* Implement ambient particles.  
* Support configurable count.  
* Support movement speed.  
* Support particle size.  
* Support reduced-motion mode.  
Acceptance criteria:  
* Particle system works without excessive CPU/GPU usage.  
**TASK P4-016 — Implement geometry/material disposal**  
Instructions:  
* Define disposal responsibilities.  
* Dispose unique geometries and materials.  
* Avoid disposing shared resources while still in use.  
* Verify cleanup after scene destruction.  
Acceptance criteria:  
* Repeated scene initialization does not accumulate unnecessary GPU resources.  
**Phase 4 Exit Criteria**  
* Platform Hex works.  
* Reward Hub works.  
* Four Hex Coins work.  
* Energy paths work.  
* Particle system works.  
* Interactions work.  
* Resources are correctly managed.  
  
## PHASE 5 — MAIN 3D SCENE AND ANIMATION  
**Objective:** Assemble all procedural objects into one coherent scene.  
**Expected result:** A complete 3D Proof of Concept representing the gaming ecosystem and Reward Hub.  
## 5.1. Scene Composition  
**TASK P5-001 — Create EcosystemScene**  
Instructions:  
* Create one primary scene.  
* Add camera.  
* Add lighting.  
* Add platforms.  
* Add central Hub.  
* Add energy paths.  
* Add particles.  
Acceptance criteria:  
* Scene renders all required objects.  
**TASK P5-002 — Implement desktop composition**  
Instructions:  
* Place 3–4 platforms around the Hub.  
* Keep sufficient negative space.  
* Ensure flows are visually distinguishable.  
* Avoid object overlap.  
Acceptance criteria:  
* Composition is readable at desktop sizes.  
**TASK P5-003 — Implement mobile composition**  
Instructions:  
* Reposition objects for a narrow viewport.  
* Reduce scene complexity.  
* Avoid tiny labels.  
* Consider a more vertical composition.  
* Disable unnecessary camera movement.  
Acceptance criteria:  
* Scene remains understandable on mobile.  
**TASK P5-004 — Implement scene resizing**  
Instructions:  
* Update renderer dimensions.  
* Update camera aspect ratio.  
* Recalculate layout when necessary.  
* Avoid recreating all objects on every resize.  
Acceptance criteria:  
* Scene remains correctly framed after viewport changes.  
## 5.2. Animation Orchestration  
**TASK P5-005 — Define animation state machine**  
Implement:  
```
IDLE
  |
  v
PLATFORMS_ACTIVE
  |
  v
REVENUE_FLOW
  |
  v
HUB_CHARGING
  |
  v
HUB_OPENING
  |
  v
COIN_EMERGENCE
  |
  v
REWARDS_DISPLAYED
```
Acceptance criteria:  
* All states have explicit entry and exit behavior.  
* Invalid state transitions are prevented.  
**TASK P5-006 — Implement platform activation**  
Instructions:  
* Activate platform accents sequentially.  
* Use subtle light changes.  
* Keep the animation short.  
Acceptance criteria:  
* Platform activation is visually clear.  
**TASK P5-007 — Implement energy flow timeline**  
Instructions:  
* Animate flows from platforms to Hub.  
* Stagger flow activation.  
* Ensure all paths converge visually.  
* Avoid abrupt transitions.  
Acceptance criteria:  
* Flow animation is understandable without text.  
**TASK P5-008 — Implement Hub charging**  
Instructions:  
* Increase core emissive intensity.  
* Animate selected layers.  
* Add subtle particles.  
* Keep effects restrained.  
Acceptance criteria:  
* Hub appears to accumulate energy.  
**TASK P5-009 — Implement Hub opening**  
Instructions:  
* Animate outer layers.  
* Reveal the inner core.  
* Use controlled timing.  
* Avoid excessive rotation or mechanical complexity.  
Acceptance criteria:  
* Opening sequence is smooth and visually understandable.  
**TASK P5-010 — Implement coin emergence**  
Instructions:  
* Create four coins.  
* Animate emergence.  
* Position coins in final layout.  
* Animate their entrance sequentially or in a controlled group.  
Acceptance criteria:  
* All four reward coins become visible and readable.  
**TASK P5-011 — Integrate GSAP timeline**  
Instructions:  
* Create one master animation timeline.  
* Use GSAP to coordinate the sequence.  
* Keep Three.js object updates separate from website scroll logic.  
* Prevent conflicting animation ownership.  
Acceptance criteria:  
* Animation sequence can be started, paused, and reset.  
**TASK P5-012 — Add animation replay control**  
Instructions:  
* Provide an optional replay interaction.  
* Ensure it does not restart continuously.  
* Reset objects to initial state before replay.  
Acceptance criteria:  
* Animation can be replayed without reloading the page.  
## 5.3. Scene Interaction  
**TASK P5-013 — Connect platform selection to UI**  
Instructions:  
* Expose selected platform ID.  
* Update HTML overlay or panel.  
* Show associated platform information.  
* Keep text outside the 3D renderer.  
Acceptance criteria:  
* Selecting a platform updates the interface.  
**TASK P5-014 — Add hover information**  
Instructions:  
* Show short platform label.  
* Highlight the selected object.  
* Ensure keyboard users have an equivalent interaction.  
Acceptance criteria:  
* Information is available without relying exclusively on pointer hover.  
**Phase 5 Exit Criteria**  
* Complete 3D Proof of Concept works.  
* All geometry is procedural.  
* Animation state machine works.  
* Four coins emerge from the Hub.  
* Desktop and mobile compositions work.  
  
## PHASE 6 — HERO AND GAMING ECOSYSTEM  
**Objective:** Integrate the 3D scene into the actual landing page and implement the gaming ecosystem section.  
**Expected result:** The first complete user-facing part of the website.  
## 6.1. Header  
**TASK P6-001 — Create site header**  
Instructions:  
* Add logo placeholder.  
* Add navigation.  
* Add primary CTA.  
* Define desktop and mobile variants.  
Acceptance criteria:  
* Header is responsive.  
* Navigation works.  
**TASK P6-002 — Implement mobile navigation**  
Instructions:  
* Add menu toggle.  
* Support keyboard navigation.  
* Close menu after navigation.  
* Ensure accessible labels.  
Acceptance criteria:  
* Navigation works on mobile and keyboard.  
## 6.2. Hero  
**TASK P6-003 — Create Hero layout**  
Instructions:  
* Two-column desktop layout.  
* Text on the left.  
* 3D scene on the right.  
* Stacked layout on mobile.  
Acceptance criteria:  
* Headline and scene are balanced.  
**TASK P6-004 — Add Hero content**  
Suggested headline:  
"One Gaming Ecosystem. One Shared Reward Economy."  
Suggested description:  
"Multiple games. Shared infrastructure. Advertising revenue transformed into seasonal player rewards."  
Instructions:  
* Add CTA buttons.  
* Add short supporting copy.  
* Ensure wording is concise.  
Acceptance criteria:  
* Product concept is understandable within the first screen.  
**TASK P6-005 — Integrate EcosystemScene**  
Instructions:  
* Load scene dynamically.  
* Add loading state.  
* Add fallback.  
* Avoid blocking initial page rendering.  
Acceptance criteria:  
* Page remains usable while the scene loads.  
**TASK P6-006 — Add Hero scroll transition**  
Instructions:  
* Use restrained GSAP or CSS transitions.  
* Avoid forcing scroll behavior.  
* Ensure reduced-motion support.  
Acceptance criteria:  
* Hero transition is smooth and non-intrusive.  
## 6.3. Gaming Ecosystem  
**TASK P6-007 — Create Gaming Ecosystem section**  
Instructions:  
* Introduce the gaming platform concept.  
* Explain that each platform can contain multiple games.  
* Use consistent section layout.  
Acceptance criteria:  
* Section is understandable without 3D interaction.  
**TASK P6-008 — Create PlatformCard**  
Instructions:  
* Display platform name.  
* Display description.  
* Display status.  
* Display game count.  
* Display associated games.  
Acceptance criteria:  
* PlatformCard renders from typed data.  
**TASK P6-009 — Create GameCard**  
Instructions:  
* Display game screenshot.  
* Display game name.  
* Display category.  
* Display status.  
* Add optional short description.  
Acceptance criteria:  
* Multiple games can be rendered inside one platform.  
**TASK P6-010 — Add actual game screenshots**  
Instructions:  
* Collect screenshots from existing games.  
* Use appropriate aspect ratios.  
* Optimize images.  
* Generate WebP or AVIF where appropriate.  
* Add descriptive alt text.  
* Avoid artificial or misleading screenshots.  
Acceptance criteria:  
* All published game cards use approved real screenshots.  
**TASK P6-011 — Add platform/game status badges**  
Instructions:  
* Support Live, In Development, Planned.  
* Use restrained colors.  
* Do not imply that planned games are already available.  
Acceptance criteria:  
* Status is accurate and data-driven.  
**TASK P6-012 — Implement platform detail interaction**  
Instructions:  
* Clicking a platform should show its games.  
* Support direct navigation or an expanded card.  
* Keep the behavior simple.  
Acceptance criteria:  
* Users can discover games without manipulating the 3D scene.  
**Phase 6 Exit Criteria**  
* Header works.  
* Hero works.  
* 3D scene is integrated.  
* Gaming ecosystem renders from content data.  
* Actual screenshots are displayed.  
* Mobile layouts work.  
  
## PHASE 7 — ECONOMIC MODEL AND REWARD SECTIONS  
**Objective:** Explain the economic system clearly and accurately.  
**Expected result:** Visitors can understand how advertising revenue becomes seasonal rewards.  
## 7.1. How It Works  
**TASK P7-001 — Create How It Works section**  
Instructions:  
* Define the main economic steps.  
* Use simple explanatory language.  
* Avoid excessive technical detail.  
* Use icons or simple diagrams.  
Acceptance criteria:  
* The complete flow is understandable without reading the full white paper.  
**TASK P7-002 — Create step components**  
Steps:  
1. Players play games.  
2. Games generate advertising revenue.  
3. Revenue is accounted for.  
4. Reward Pool is calculated.  
5. Seasonal rewards are distributed.  
Acceptance criteria:  
* Each step has a clear title and explanation.  
## 7.2. Economic Loop  
**TASK P7-003 — Create Economic Loop section**  
Instructions:  
* Display gaming platforms.  
* Display revenue flows.  
* Display central Reward Hub.  
* Explain the direction of economic value.  
Acceptance criteria:  
* The visual metaphor matches the main 3D scene.  
**TASK P7-004 — Add flow visualization**  
Instructions:  
* Reuse the main scene or create a lightweight 2D representation.  
* Avoid introducing a second heavy WebGL scene.  
* Synchronize with the same economic terminology.  
Acceptance criteria:  
* The section does not introduce inconsistent visual logic.  
## 7.3. Revenue Waterfall  
**TASK P7-005 — Create Revenue Waterfall component**  
Display:  

| Allocation        | Percentage |
| ----------------- | ---------- |
| Platform Fee      | 10%        |
| Operating Reserve | 15%        |
| Reward Pool       | 75%        |
  
Acceptance criteria:  
* Percentages sum to 100%.  
* Values come from central configuration.  
**TASK P7-006 — Implement calculation utility**  
Formula:  
```
function calculateRevenue(grossRevenue: number) {
  return {
    platformFee: grossRevenue * 0.10,
    operatingReserve: grossRevenue * 0.15,
    rewardPool: grossRevenue * 0.75
  };
}
```
Instructions:  
* Use the centralized configuration rather than duplicated constants.  
* Validate input.  
* Handle zero and invalid values.  
Acceptance criteria:  
* Calculations are correct.  
**TASK P7-007 — Create Revenue Calculator UI**  
Instructions:  
* Add numeric input.  
* Display the three resulting allocations.  
* Format currency.  
* Clearly label the calculator as illustrative.  
Acceptance criteria:  
* Input updates the results.  
* No backend is required.  
**TASK P7-008 — Add revenue status explanation**  
Explain:  
* Estimated.  
* Confirmed.  
* Settled.  
Clarify that final issuance uses received revenue.  
Acceptance criteria:  
* No implication that estimated advertising revenue is already available for payout.  
## 7.4. Reward Engine  
**TASK P7-009 — Create Reward Engine section**  
Instructions:  
* Explain Contribution Rewards.  
* Explain Lucky Rewards.  
* Show the 95% / 5% split.  
Acceptance criteria:  
* The split is visually clear.  
**TASK P7-010 — Create reward allocation visualization**  
Display:  
* Contribution Rewards: 95%.  
* Lucky Rewards: 5%.  
Acceptance criteria:  
* Values match the central tokenomics configuration.  
**TASK P7-011 — Explain Contribution Rewards**  
Instructions:  
* Explain weighted contribution.  
* Explain that game activity and economic contribution are considered.  
* Avoid implying that token rewards are directly paid for individual ad views.  
Acceptance criteria:  
* Wording is consistent with the platform model.  
**TASK P7-012 — Explain Lucky Rewards**  
Display:  
* First Prize: 2.5%.  
* Second Prize: 1.5%.  
* Third Prize: 1%.  
Clarify that these are percentages of the entire Reward Pool.  
Acceptance criteria:  
* Percentages are correctly described.  
**TASK P7-013 — Add seasonal distribution explanation**  
Instructions:  
* Explain seasonal calculation.  
* Explain reward distribution timing.  
* Explain claim period for Lucky Rewards where relevant.  
Acceptance criteria:  
* No unsupported guarantees are introduced.  
## 7.5. Tokenomics  
**TASK P7-014 — Create Tokenomics section**  
Instructions:  
* Explain seasonal issuance.  
* Explain accounting reference price.  
* Explain contribution-based allocation.  
* Explain internal balance and future payout concept.  
Acceptance criteria:  
* Tokenomics is understandable without technical knowledge.  
**TASK P7-015 — Explain reference price**  
Important:  
* $0.01 is an accounting/reference parameter.  
* It is not a guaranteed market price.  
* It is not a guaranteed redemption value.  
* It does not guarantee market liquidity.  
Acceptance criteria:  
* No misleading financial claim.  
**TASK P7-016 — Add transparency disclaimer**  
Instructions:  
* Explain that final distribution depends on settled revenue and applicable operating rules.  
* Avoid investment language.  
* Avoid claims of guaranteed returns.  
Acceptance criteria:  
* Content accurately reflects the project model.  
**Phase 7 Exit Criteria**  
* Economic flow is clear.  
* Revenue waterfall is correct.  
* Calculator works.  
* Reward allocation is correct.  
* Tokenomics wording is accurate.  
  
## PHASE 8 — TRANSPARENCY, ROADMAP, FAQ AND FOOTER  
**Objective:** Complete the informational architecture.  
## 8.1. Transparency  
**TASK P8-001 — Create Transparency section**  
Instructions:  
* Explain revenue accounting.  
* Explain Reward Pool calculation.  
* Explain seasonal allocation.  
* Explain the difference between estimates and settled revenue.  
Acceptance criteria:  
* Visitors understand the principles of accounting.  
**TASK P8-002 — Add future dashboard placeholder**  
Instructions:  
* Add a dashboard information block only if approved.  
* Clearly mark it as a future feature.  
* Do not display fabricated live data.  
Acceptance criteria:  
* No false implication that a live dashboard already exists.  
## 8.2. Roadmap  
**TASK P8-003 — Create Roadmap component**  
Instructions:  
* Render milestones from data.  
* Support completed, in-progress, and planned statuses.  
* Avoid hardcoded layout-specific content.  
Acceptance criteria:  
* Roadmap can be updated by changing data.  
**TASK P8-004 — Add approved roadmap content**  
Instructions:  
* Include only confirmed or clearly marked planned milestones.  
* Avoid promising dates without approval.  
Acceptance criteria:  
* Roadmap is accurate.  
## 8.3. FAQ  
**TASK P8-005 — Create FAQ component**  
Instructions:  
* Implement accessible accordion.  
* Support keyboard interaction.  
* Use clear question/answer structure.  
Acceptance criteria:  
* Accordion works with mouse and keyboard.  
**TASK P8-006 — Add FAQ content**  
Questions:  
* What is Reward Economy Platform?  
* How do games participate?  
* How are rewards funded?  
* What is the Reward Pool?  
* How are Contribution Rewards calculated?  
* What are Lucky Rewards?  
* When are rewards distributed?  
* Is token price guaranteed?  
* Can third-party developers integrate games?  
Acceptance criteria:  
* Answers reflect actual platform decisions.  
## 8.4. Footer  
**TASK P8-007 — Create Footer**  
Include:  
* Logo.  
* Short description.  
* Navigation.  
* Social links.  
* Contact link if available.  
* Legal links when available.  
Acceptance criteria:  
* Footer is responsive and consistent.  
**TASK P8-008 — Add CTA section**  
Instructions:  
* Add a final CTA.  
* Link to approved community or platform destination.  
* Do not add non-functional buttons.  
Acceptance criteria:  
* Every CTA has a valid destination.  
**Phase 8 Exit Criteria**  
* All major page sections exist.  
* Roadmap and FAQ are data-driven.  
* Footer is complete.  
* No placeholder links remain without an explicit placeholder label.  
  
## PHASE 9 — RESPONSIVE DESIGN AND ACCESSIBILITY  
**Objective:** Ensure the complete website works on mobile, tablet, and desktop.  
## 9.1. Responsive Layout  
**TASK P9-001 — Audit desktop layout**  
Check:  
* 1280px.  
* 1440px.  
* 1920px.  
Acceptance criteria:  
* No horizontal overflow.  
* Content widths are controlled.  
* 3D scene remains balanced.  
**TASK P9-002 — Audit tablet layout**  
Check:  
* 768px.  
* 820px.  
* 1024px.  
Acceptance criteria:  
* Navigation and cards adapt correctly.  
* No overlapping content.  
**TASK P9-003 — Audit mobile layout**  
Check:  
* 360px.  
* 375px.  
* 390px.  
* 430px.  
Acceptance criteria:  
* No horizontal overflow.  
* Buttons remain usable.  
* Text is readable.  
* 3D scene does not obscure content.  
**TASK P9-004 — Optimize mobile 3D scene**  
Instructions:  
* Reduce particle count.  
* Reduce rendering resolution.  
* Simplify scene composition.  
* Reduce animation complexity.  
* Disable unnecessary effects.  
Acceptance criteria:  
* Scene remains recognizable.  
* Performance is acceptable on representative devices.  
## 9.2. Accessibility  
**TASK P9-005 — Add semantic HTML**  
Instructions:  
* Use correct heading hierarchy.  
* Use semantic sections.  
* Use buttons for actions.  
* Use links for navigation.  
Acceptance criteria:  
* Page structure is understandable to assistive technologies.  
**TASK P9-006 — Add keyboard navigation**  
Instructions:  
* Test all interactive components.  
* Ensure focus visibility.  
* Support keyboard activation.  
* Avoid pointer-only actions.  
Acceptance criteria:  
* Main website functionality works without a mouse.  
**TASK P9-007 — Add reduced-motion support**  
Instructions:  
* Detect prefers-reduced-motion.  
* Disable or simplify non-essential animations.  
* Preserve essential content and transitions.  
Acceptance criteria:  
* Reduced-motion preference is respected.  
**TASK P9-008 — Audit color contrast**  
Instructions:  
* Check text contrast.  
* Check buttons.  
* Check status badges.  
* Check interactive states.  
Acceptance criteria:  
* Important content remains readable.  
**TASK P9-009 — Add accessible 3D fallback**  
Instructions:  
* Provide descriptive text for the 3D scene.  
* Ensure the scene is not the only source of information.  
* Provide equivalent HTML content.  
Acceptance criteria:  
* All essential information is available without WebGL.  
**Phase 9 Exit Criteria**  
* Desktop, tablet, and mobile layouts work.  
* Accessibility basics are satisfied.  
* Reduced-motion support works.  
* No essential information depends exclusively on 3D.  
  
## PHASE 10 — PERFORMANCE, SEO AND SECURITY  
**Objective:** Prepare the website for production use.  
## 10.1. Three.js Performance  
**TASK P10-001 — Audit geometry complexity**  
Instructions:  
* Inspect geometry vertex counts.  
* Remove unnecessary subdivisions.  
* Reuse geometry where possible.  
* Use InstancedMesh for repeated objects.  
Acceptance criteria:  
* Geometry complexity is justified.  
**TASK P10-002 — Audit render loop**  
Instructions:  
* Avoid unnecessary object creation per frame.  
* Reuse vectors and temporary objects.  
* Avoid repeated calculations that can be cached.  
* Stop rendering when the scene is not visible.  
Acceptance criteria:  
* No obvious CPU-heavy operations in the animation loop.  
**TASK P10-003 — Implement visibility-based rendering**  
Instructions:  
* Use IntersectionObserver or an equivalent lifecycle approach.  
* Pause animation when the scene is outside the viewport.  
* Resume safely when visible.  
Acceptance criteria:  
* Offscreen scene does not continuously consume resources.  
**TASK P10-004 — Implement page visibility handling**  
Instructions:  
* Pause or reduce rendering when the tab is hidden.  
* Resume correctly when visible.  
Acceptance criteria:  
* No unnecessary animation while the page is inactive.  
**TASK P10-005 — Implement WebGL fallback**  
Instructions:  
* Detect WebGL availability.  
* Handle renderer initialization errors.  
* Display static fallback.  
* Keep page content accessible.  
Acceptance criteria:  
* WebGL failure does not break the website.  
**TASK P10-006 — Audit resource disposal**  
Instructions:  
* Verify geometry disposal.  
* Verify material disposal.  
* Verify renderer cleanup.  
* Verify event listener cleanup.  
Acceptance criteria:  
* No repeated initialization leaks.  
## 10.2. Page Performance  
**TASK P10-007 — Optimize images**  
Instructions:  
* Use WebP or AVIF where supported.  
* Resize screenshots to actual display dimensions.  
* Use responsive image sources where appropriate.  
* Lazy-load non-critical images.  
Acceptance criteria:  
* No unnecessarily large images.  
**TASK P10-008 — Optimize fonts**  
Instructions:  
* Load only required font weights.  
* Use WOFF2 where possible.  
* Use font-display strategies appropriately.  
* Avoid unnecessary external font requests.  
Acceptance criteria:  
* Fonts do not significantly delay initial rendering.  
**TASK P10-009 — Reduce JavaScript loading**  
Instructions:  
* Dynamically load Three.js.  
* Avoid shipping unnecessary libraries.  
* Keep static sections independent of 3D code.  
Acceptance criteria:  
* Initial page load does not require the entire 3D application.  
**TASK P10-010 — Run Lighthouse**  
Audit:  
* Performance.  
* Accessibility.  
* Best Practices.  
* SEO.  
Acceptance criteria:  
* Review all major warnings.  
* Document justified exceptions.  
* Establish a baseline for future optimization.  
## 10.3. SEO  
**TASK P10-011 — Add metadata**  
Instructions:  
* Title.  
* Description.  
* Canonical URL.  
* Open Graph.  
* Social preview metadata.  
Acceptance criteria:  
* Metadata is present and correct.  
**TASK P10-012 — Add sitemap and robots.txt**  
Acceptance criteria:  
* Sitemap is accessible.  
* Robots rules are appropriate.  
**TASK P10-013 — Add structured data if appropriate**  
Instructions:  
* Use only accurate schema.  
* Avoid fake reviews, ratings, or financial claims.  
Acceptance criteria:  
* Structured data matches visible content.  
## 10.4. Security and Privacy  
**TASK P10-014 — Review external dependencies**  
Instructions:  
* Remove unused packages.  
* Check dependency versions.  
* Review third-party scripts.  
Acceptance criteria:  
* Dependencies are minimized.  
**TASK P10-015 — Configure security headers**  
Instructions:  
* Configure appropriate security headers at the hosting layer.  
* Add Content Security Policy where practical.  
* Test that required assets continue to load.  
Acceptance criteria:  
* No avoidable insecure configuration remains.  
**TASK P10-016 — Review privacy and analytics**  
Instructions:  
* Document analytics behavior.  
* Avoid unnecessary personal data collection.  
* Add legal notices or consent handling if required by the actual analytics and cookie configuration.  
Acceptance criteria:  
* Tracking behavior is understood and documented.  
**Phase 10 Exit Criteria**  
* Performance reviewed.  
* WebGL fallback works.  
* Images and fonts optimized.  
* SEO metadata exists.  
* Security configuration reviewed.  
  
## PHASE 11 — TESTING AND QUALITY ASSURANCE  
**Objective:** Validate the entire website before deployment.  
## 11.1. Functional Testing  
**TASK P11-001 — Test navigation**  
Check:  
* Header links.  
* Mobile menu.  
* Section anchors.  
* Footer links.  
* CTA destinations.  
Acceptance criteria:  
* All navigation works.  
**TASK P11-002 — Test platform and game data**  
Check:  
* One platform with one game.  
* One platform with multiple games.  
* Multiple platforms.  
* Empty game list.  
* Different game statuses.  
Acceptance criteria:  
* No layout breaks with different valid data configurations.  
**TASK P11-003 — Test revenue calculator**  
Check:  
* Zero.  
* Small values.  
* Large values.  
* Decimal values.  
* Invalid input.  
* Empty input.  
Acceptance criteria:  
* Results are mathematically correct.  
* Invalid values are handled safely.  
**TASK P11-004 — Test FAQ**  
Check:  
* Open.  
* Close.  
* Multiple interactions.  
* Keyboard navigation.  
Acceptance criteria:  
* Accordion behaves consistently.  
## 11.2. 3D Testing  
**TASK P11-005 — Test geometry generators**  
Check:  
* Different hex radii.  
* Different depths.  
* Different bevel sizes.  
* Layer composition.  
* Material variations.  
Acceptance criteria:  
* No invalid geometry.  
**TASK P11-006 — Test animation state machine**  
Check:  
* Start.  
* Complete.  
* Pause.  
* Reset.  
* Replay.  
* Reduced-motion behavior.  
Acceptance criteria:  
* No invalid state transitions.  
**TASK P11-007 — Test scene lifecycle**  
Check:  
* Initialization.  
* Resize.  
* Visibility changes.  
* Page navigation.  
* Destruction.  
* Reinitialization.  
Acceptance criteria:  
* No duplicate render loops or obvious resource leaks.  
**TASK P11-008 — Test WebGL failure**  
Check:  
* Browser without WebGL.  
* Renderer initialization failure.  
* Context loss where testable.  
Acceptance criteria:  
* Static fallback remains functional.  
## 11.3. Cross-Browser Testing  
**TASK P11-009 — Test desktop browsers**  
Check:  
* Chrome.  
* Firefox.  
* Safari.  
* Edge.  
Acceptance criteria:  
* Main page functionality works.  
**TASK P11-010 — Test mobile browsers**  
Check:  
* iOS Safari.  
* Android Chrome.  
Acceptance criteria:  
* Layout and essential interactions work.  
## 11.4. Visual QA  
**TASK P11-011 — Create screenshot baseline**  
Capture:  
* Hero desktop.  
* Hero mobile.  
* Gaming Ecosystem.  
* Economic Loop.  
* Reward Engine.  
* Footer.  
Acceptance criteria:  
* Screenshots are saved for visual regression comparison.  
**TASK P11-012 — Review visual consistency**  
Check:  
* Typography.  
* Spacing.  
* Colors.  
* Card styling.  
* Buttons.  
* Section hierarchy.  
* 3D visual style.  
Acceptance criteria:  
* No major inconsistencies remain.  
**Phase 11 Exit Criteria**  
* Functional tests pass.  
* 3D tests pass.  
* Cross-browser review completed.  
* Visual QA completed.  
* No critical defects remain.  
  
## PHASE 12 — DEPLOYMENT AND RELEASE  
**Objective:** Publish the landing page using fully serverless hosting.  
## 12.1. Cloudflare Setup  
**TASK P12-001 — Prepare Cloudflare project**  
Instructions:  
* Configure Cloudflare account access.  
* Select Workers Static Assets deployment approach.  
* Define production project name.  
Acceptance criteria:  
* Hosting configuration is ready.  
**TASK P12-002 — Configure Astro for Cloudflare**  
Instructions:  
* Follow the current Astro Cloudflare deployment guidance.  
* Configure static output.  
* Avoid adding unnecessary server-side rendering dependencies.  
Acceptance criteria:  
* Astro build output is compatible with deployment configuration.  
**TASK P12-003 — Configure domain**  
Instructions:  
* Connect approved domain.  
* Configure DNS.  
* Verify HTTPS.  
* Verify redirects.  
Acceptance criteria:  
* Production domain works securely.  
**TASK P12-004 — Configure environment separation**  
Instructions:  
* Separate preview and production configuration where needed.  
* Do not store secrets in public frontend variables.  
* Document configuration.  
Acceptance criteria:  
* Deployment environments are understandable and reproducible.  
## 12.2. CI/CD  
**TASK P12-005 — Configure preview deployment**  
Instructions:  
* Deploy pull requests to preview environments where supported.  
* Verify the deployed build.  
* Avoid exposing unfinished production content.  
Acceptance criteria:  
* Preview deployment works.  
**TASK P12-006 — Configure production deployment**  
Instructions:  
* Deploy from the approved production branch.  
* Run build and checks before deployment.  
* Document rollback procedure.  
Acceptance criteria:  
* Production deployment is repeatable.  
**TASK P12-007 — Verify production assets**  
Check:  
* Images.  
* Fonts.  
* JavaScript.  
* CSS.  
* 3D scene.  
* Static fallback.  
Acceptance criteria:  
* All assets load correctly on production domain.  
## 12.3. Final Release  
**TASK P12-008 — Run production smoke tests**  
Check:  
* Homepage.  
* Navigation.  
* Main CTA.  
* Mobile layout.  
* 3D scene.  
* Calculator.  
* Footer links.  
Acceptance criteria:  
* No critical production defects.  
**TASK P12-009 — Verify analytics**  
Instructions:  
* Confirm page view tracking.  
* Confirm approved interaction events.  
* Avoid collecting unnecessary data.  
Acceptance criteria:  
* Analytics works as intended.  
**TASK P12-010 — Prepare release documentation**  
Create:  
* RELEASE_NOTES.md  
* DEPLOYMENT.md  
* KNOWN_ISSUES.md  
Acceptance criteria:  
* Release is documented.  
* Known limitations are visible.  
**TASK P12-011 — Tag release**  
Instructions:  
* Create a Git release tag.  
* Record deployed version.  
* Preserve the deployment reference.  
Acceptance criteria:  
* Release can be identified and reproduced.  
**Phase 12 Exit Criteria**  
* Website is live.  
* HTTPS works.  
* Production build is verified.  
* CI/CD works.  
* Release documentation exists.  
  
## 13. CRITICAL PATH  
The following sequence should be treated as the main dependency chain.  
```
PHASE 1
Project Foundation
    |
    v
PHASE 2
Design System & Content
    |
    v
PHASE 3
Procedural Geometry
    |
    v
PHASE 4
3D Objects
    |
    v
PHASE 5
3D Scene & Animation
    |
    v
PHASE 6
Hero & Gaming Ecosystem
    |
    v
PHASE 7
Economic Model
    |
    v
PHASE 8
Remaining Sections
    |
    v
PHASE 9
Responsive & Accessibility
    |
    v
PHASE 10
Performance, SEO & Security
    |
    v
PHASE 11
QA
    |
    v
PHASE 12
Deployment
```
Some work can be done in parallel:  
* Content writing can progress during 3D development.  
* Game screenshot preparation can progress during Phase 3–5.  
* SEO copy can be prepared during Phase 7–8.  
* Accessibility checks can start as soon as the first UI components exist.  
However, the main 3D scene should not be integrated into the final Hero before the procedural geometry and object systems are sufficiently stable.  
  
## 14. PROJECT RISKS  

| Risk | Impact | Mitigation |
| ------------------------------------------ | ------ | ------------------------------------------------------- |
| Procedural geometry becomes too complex | High | Build reusable generators and test early |
| 3D scene is too heavy | High | Limit geometry, particles, lights, and post-processing |
| Mobile WebGL performance is poor | High | Simplify scene and provide static fallback |
| Animation becomes visually excessive | Medium | Use a restrained master timeline |
| 3D labels are unreadable | Medium | Use HTML overlays |
| Content changes require code modifications | Low | Keep content data separate |
| Game screenshots are inconsistent | Medium | Define screenshot dimensions and crop rules |
| Financial copy is misleading | High | Validate all economic statements against approved rules |
| WebGL failure breaks the page | High | Build fallback early |
| Scope expands during development | High | Keep new features outside the current release plan |
  
## 15. OUT OF SCOPE FOR INITIAL RELEASE  
Do not implement:  
* Backend API.  
* Database.  
* User accounts.  
* Wallet connection.  
* Token transfers.  
* Live token price.  
* Personal reward balances.  
* Live leaderboard.  
* Game SDK.  
* Third-party developer portal.  
* Admin dashboard.  
* Live revenue ingestion.  
* Real-time reward calculations.  
* External 3D geometry assets.  
* Blender or GLB/GLTF models.  
* Multiple independent WebGL scenes.  
* Complex scroll-controlled 3D experiences.  
These features should not be introduced during landing page implementation unless separately approved.  
  
## 16. SOLO DEVELOPER / AI-AGENT WORKFLOW  
## 16.1. Task Execution Rule  
Implement one task at a time.  
Recommended cycle:  
1. Read task description.  
2. Check dependencies.  
3. Inspect existing code.  
4. Identify files to create or modify.  
5. Implement only the requested functionality.  
6. Run relevant checks.  
7. Review changes.  
8. Commit.  
9. Mark task complete.  
10. Move to the next task.  
## 16.2. AI Agent Instructions  
For every task, an AI coding agent should:  
* Read the project architecture documentation.  
* Read the relevant task.  
* Inspect existing code before making changes.  
* Avoid rewriting unrelated files.  
* Avoid introducing unnecessary dependencies.  
* Follow existing naming conventions.  
* Preserve the procedural-only geometry requirement.  
* Run checks after implementation.  
* Report changed files.  
* Report tests performed.  
* Report unresolved issues.  
## 16.3. Task Completion Record  
Maintain a task tracker.  
Suggested format:  

| Task ID | Status      | Commit | Notes                  |
| ------- | ----------- | ------ | ---------------------- |
| P1-001  | Done        | abc123 | Repository initialized |
| P1-002  | In Progress | —      | Astro setup            |
| P1-003  | Pending     | —      | Tailwind setup         |
  
Allowed statuses:  
* Pending  
* In Progress  
* Blocked  
* Review  
* Done  
## 16.4. Recommended Task Size  
A task should ideally:  
* Have one clear objective.  
* Affect a limited number of files.  
* Be implementable independently.  
* Have a clear acceptance criterion.  
* Be reviewable in one focused code review.  
If a task becomes too large, split it into smaller tasks before implementation.  
  
## 17. FINAL PROJECT COMPLETION CHECKLIST  
## Foundation  
* Astro configured.   
* TypeScript configured.   
* Tailwind configured.   
* CI pipeline operational.   
* Documentation created.   
## Design  
* Design tokens implemented.   
* Typography system implemented.   
* UI components implemented.   
* Responsive breakpoints defined.   
## Procedural 3D  
* HexGeometry.   
* BeveledHexGeometry.   
* Layered geometry.   
* Materials.   
* PlatformHex.   
* RewardHub.   
* HexCoin.   
* EnergyPath.   
* ParticleField.   
* Resource disposal.   
## Main Scene  
* SceneManager.   
* CameraController.   
* Lighting.   
* Platform placement.   
* Energy flows.   
* Hub animation.   
* Four coin animations.   
* Interaction system.   
* Mobile scene layout.   
## Website  
* Header.   
* Hero.   
* Gaming Ecosystem.   
* How It Works.   
* Economic Loop.   
* Revenue Waterfall.   
* Revenue Calculator.   
* Reward Engine.   
* Tokenomics.   
* Transparency.   
* Roadmap.   
* FAQ.   
* Footer.   
## Quality  
* Responsive testing.   
* Accessibility review.   
* Reduced-motion support.   
* WebGL fallback.   
* Performance audit.   
* SEO.   
* Security review.   
* Cross-browser testing.   
## Deployment  
* Cloudflare configured.   
* Domain connected.   
* HTTPS verified.   
* CI/CD configured.   
* Production smoke tests passed.   
* Release documented.   
  
## 18. FINAL IMPLEMENTATION RULE  
The project should be built incrementally.  
Do not attempt to implement the entire landing page in one large development task.  
The most important technical milestone is the procedural 3D Proof of Concept.  
Once the following sequence works reliably:  
**Platform Hexes → Energy Flows → Reward Hub → Four Reward Coins**  
the rest of the landing page becomes significantly more straightforward.  
The goal is not to build the most complicated 3D experience possible.  
The goal is to create a fast, premium, understandable representation of the Reward Economy Platform that works reliably on desktop and mobile.  
