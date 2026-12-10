## Design & Technical Specification  
**Version:** 1.1 **Status:** Design direction approved / Technical specification **Project:** Reward Economy Platform **Document type:** Product Design & Technical Specification  
  
## 1. Project Overview  
## 1.1. Purpose  
Create a premium, modern landing page for Reward Economy Platform — an advertising-funded gaming ecosystem where multiple games contribute to a shared economy and players receive seasonal rewards.  
The landing page must communicate:  
* Multiple gaming platforms and their games.  
* Shared economic infrastructure.  
* Advertising revenue flowing into a common Reward Pool.  
* Transparent reward allocation.  
* Contribution Rewards and Lucky Rewards.  
* Seasonal token issuance.  
* The relationship between gameplay activity and the platform economy.  
The website should appeal primarily to potential partners, investors, developers, and technically curious users.  
This is not a typical crypto landing page. It should look and feel like a modern gaming infrastructure product.  
## 1.2. Core Design Concept  
**Layer3 gives the structure.** **TON gives the motion.** **Three.js gives the world.**  
Design inspiration:  
* Layer3 — layout composition, color treatment, information hierarchy.  
* TON.org — small animated icons and subtle micro-interactions.  
* Three.js — spatial visualization of the gaming ecosystem and reward economy.  
The result should be a premium, dark, spatial interface with restrained 3D effects.  
Avoid:  
* Cartoonish graphics.  
* Excessive neon.  
* Generic crypto visuals.  
* Unnecessary 3D elements throughout the entire website.  
* Heavy animations that compromise performance.  
  
## 2. Core Visual Concept  
## 2.1. The Hexagon Universe  
The central visual metaphor is a network of interconnected hexagonal gaming platforms.  
Each hexagon represents an independent gaming platform.  
Each platform may contain multiple games, displayed as a list or collection of game cards.  
The platform itself is represented by a large hexagonal structure. Individual games are represented through their actual screenshots, icons, and metadata.  
The platforms are connected through luminous energy flows to a central Reward Hub.  
The Reward Hub collects the economic flows and releases reward tokens.  
## 2.2. Main Scene  
The main 3D scene contains:  
1. Multiple Platform Hexes.  
2. Games associated with each platform.  
3. Luminous connections between platforms and the central hub.  
4. Central Reward Hub.  
5. Four types of hexagonal reward coins.  
Conceptual structure:  
```
              PLATFORM A
             /    |     \
          Game 1 Game 2 Game 3
                 |
                 |
                 v
             ENERGY FLOW
                 |
                 |
PLATFORM B ---- REWARD HUB ---- PLATFORM C
   |               |                |
 Games             |               Games
                   |
                   v
             REWARD RELEASE
                   |
        +----------+----------+
        |          |          |
   Contribution  First      Second      Third
     Rewards     Prize      Prize       Prize
```
This diagram represents the visual metaphor, not the complete technical or financial architecture.  
  
## 3. Procedural 3D — Mandatory Launch Requirement  
## 3.1. Core Requirement  
**100% of all 3D geometry in the initial release must be generated procedurally using Three.js.**  
No external 3D geometry assets are allowed in the launch version.  
Explicitly out of scope for launch:  
* Blender-created models.  
* Downloaded GLB/GLTF models.  
* External 3D asset libraries.  
* Pre-rendered 3D objects used as substitutes for interactive geometry.  
Textures, SVGs, HTML overlays, and ordinary 2D game screenshots are allowed. The 100% requirement applies to 3D geometry.  
## 3.2. Procedural Geometry Strategy  
Create a small reusable geometry system.  
Instead of implementing each object independently, build reusable generators and components.  
Suggested architecture:  
```
src/
  components/
    3d/
      Core/
        SceneManager.ts
        CameraController.ts
        Lighting.ts
        Materials.ts

      Geometry/
        HexGeometry.ts
        BeveledHexGeometry.ts
        RingGeometry.ts
        FlowGeometry.ts

      Objects/
        PlatformHex.ts
        RewardHub.ts
        HexCoin.ts
        EnergyPath.ts
        ParticleField.ts

      Animations/
        PlatformAnimation.ts
        FlowAnimation.ts
        HubAnimation.ts
        CoinAnimation.ts

      Systems/
        InteractionManager.ts
        PerformanceManager.ts
        ResponsiveScene.ts
```
## 3.3. Procedural Geometry Components  
**A. HexGeometry**  
The base geometry generator.  
Responsibilities:  
* Generate hexagonal shapes.  
* Support configurable radius.  
* Support configurable depth.  
* Support orientation.  
* Support bevel-like edge construction.  
* Support multiple geometry layers.  
Possible implementation approaches:  
* THREE.Shape  
* THREE.ExtrudeGeometry  
* THREE.BufferGeometry  
* Custom vertex and index generation  
The implementation should favor reusable geometry and avoid unnecessary duplication.  
**B. PlatformHex**  
Represents an independent gaming platform.  
Geometry:  
* Main hexagonal base.  
* Raised central platform.  
* Layered borders.  
* Beveled edges.  
* Optional decorative rings.  
* Subtle emissive border.  
Configurable properties:  
```
interface PlatformHexConfig {
  radius: number;
  height: number;
  depth: number;
  baseColor: number;
  accentColor: number;
  emissiveIntensity: number;
  bevelSize: number;
  bevelSegments: number;
}
```
The platform should look like a premium metallic structure, not a cartoon game tile.  
**C. RewardHub**  
The central economic structure.  
Geometry:  
* Multiple concentric hexagonal layers.  
* Central core.  
* Outer protective ring.  
* Inner illuminated chamber.  
* Mechanically separated upper layers.  
The Hub should visually communicate that it collects and transforms incoming economic flows.  
Opening animation:  
1. Outer layers begin to separate.  
2. Internal core becomes visible.  
3. Energy intensity increases.  
4. Four reward coins emerge.  
5. Coins move into their final display positions.  
The Hub should be constructed from separate meshes so each layer can be animated independently.  
**D. HexCoin**  
Represents a reward category.  
Four coin variants:  
1. Contribution Rewards  
2. First Prize  
3. Second Prize  
4. Third Prize  
Geometry:  
* Hexagonal extruded body.  
* Layered outer edge.  
* Inner circular or hexagonal decorative area.  
* Raised border.  
* Optional procedural symbols.  
Coin configuration:  
```
interface HexCoinConfig {
  radius: number;
  thickness: number;
  baseColor: number;
  edgeColor: number;
  emissiveColor: number;
  materialType: 'metallic' | 'gold' | 'silver';
}
```
Text should be rendered separately using an HTML overlay or a generated texture.  
For the initial scene, prioritize readable labels over realistic engraved text.  
**E. EnergyPath**  
Represents the flow of value from gaming platforms to the Reward Hub.  
Use:  
* THREE.CatmullRomCurve3  
* THREE.CubicBezierCurve3  
* THREE.TubeGeometry  
* Custom BufferGeometry  
The flow should visually converge into the central Hub.  
Animation options:  
* Moving particles.  
* Traveling light pulses.  
* Gradient-like emissive effects.  
* Sequential activation of connections.  
Avoid excessive particle counts.  
**F. ParticleField**  
Used for subtle environmental effects.  
Possible effects:  
* Small particles around platforms.  
* Energy particles traveling along paths.  
* Small particles emerging from the Reward Hub.  
* Subtle ambient motion.  
Use THREE.Points or THREE.InstancedMesh where appropriate.  
Avoid creating a separate mesh for every particle.  
## 3.4. Procedural Materials  
Materials should be created programmatically.  
Recommended materials:  
* MeshStandardMaterial  
* MeshPhysicalMaterial  
* MeshBasicMaterial for selected emissive elements  
Visual properties:  
* Metallic surfaces.  
* Moderate roughness.  
* Restrained emissive accents.  
* Layered opacity.  
* Subtle color transitions.  
Avoid excessive transparency and bloom.  
## 3.5. Future Asset Policy  
External geometry assets are not part of the launch scope.  
After launch, the architecture may be extended to support GLB/GLTF if there is a clear reason to introduce complex custom objects.  
This is a future option, not a planned dependency.  
  
## 4. Hero Section  
## 4.1. Layout  
Two-column layout.  
Left:  
* Product headline.  
* Short description.  
* Primary CTA.  
* Secondary CTA.  
Right:  
* Main 3D scene.  
Suggested headline:  
**One Gaming Ecosystem.** **One Shared Reward Economy.**  
Suggested description:  
"Multiple games. Shared infrastructure. Advertising revenue transformed into seasonal player rewards."  
CTAs:  
* Explore the Ecosystem  
* How It Works  
The wording may be refined during copywriting.  
## 4.2. Hero 3D Scene  
The scene should show:  
* Three or four Platform Hexes.  
* A central Reward Hub.  
* Visible luminous connections.  
* A subtle idle animation.  
* A few floating particles.  
The scene should be understandable immediately, without requiring the user to interact.  
## 4.3. Platform Interaction  
Platform states:  

| State     | Behavior                             |
| --------- | ------------------------------------ |
| Idle      | Slow ambient movement                |
| Hover     | Slight elevation and brighter border |
| Selected  | Platform highlighted                 |
| Connected | Energy flow becomes visible          |
  
On selecting a platform, its associated games can be displayed in a nearby HTML panel.  
Do not force users to interact with the 3D scene to discover basic information.  
  
## 5. Gaming Ecosystem Section  
## 5.1. Purpose  
Show that the ecosystem consists of multiple gaming platforms, each containing multiple games.  
## 5.2. Platform Structure  
Each platform card should contain:  
* Platform name.  
* Short description.  
* Number of games.  
* Game screenshots or thumbnails.  
* Platform status.  
Possible statuses:  
* Live  
* In Development  
* Planned  
Only use accurate statuses.  
## 5.3. Game Cards  
Each game should have:  
* Actual screenshot.  
* Game name.  
* Game category.  
* Short description.  
* Status.  
The project currently has several games either launched or in development.  
Actual screenshots should be used rather than generated fake gameplay images.  
The content model should support multiple games per platform.  
Example:  
```
interface Game {
  id: string;
  name: string;
  description: string;
  category: string;
  image: string;
  status: 'live' | 'development' | 'planned';
}

interface GamingPlatform {
  id: string;
  name: string;
  description: string;
  games: Game[];
}
```
The data model should allow additional platforms and games without changing the layout implementation.  
  
## 6. Economic Flow Section  
## 6.1. Purpose  
Explain how the ecosystem transforms advertising revenue into player rewards.  
This is one of the most important sections of the landing page.  
## 6.2. Economic Loop  
The visual sequence:  
1. Players participate in games.  
2. Games generate advertising revenue.  
3. Revenue enters the platform's accounting system.  
4. Platform fees and operating reserves are allocated.  
5. The remaining amount enters the Reward Pool.  
6. Seasonal rewards are calculated and distributed.  
The animation should communicate this sequence visually.  
## 6.3. Revenue Waterfall  
The currently approved allocation model:  

| Allocation        | Share |
| ----------------- | ----- |
| Platform Fee      | 10%   |
| Operating Reserve | 15%   |
| Reward Pool       | 75%   |
  
Both Platform Fee and Operating Reserve are calculated from Gross Revenue.  
Formula:  
```
Reward Pool = Settled Gross Revenue × 0.75
```
Example:  
```
Settled Gross Revenue: $10,000

Platform Fee:          $1,000
Operating Reserve:     $1,500
Reward Pool:           $7,500
```
Only revenue actually received by the platform is used for final seasonal issuance.  
The website should distinguish estimated, confirmed, and settled revenue when explaining the accounting model.  
  
## 7. Reward Hub and Reward Release  
## 7.1. Visual Concept  
The Reward Hub is the central visual element of the economic loop.  
It collects luminous flows from all gaming platforms.  
Once the economic flow sequence is complete, the Hub opens and releases four types of reward coins.  
## 7.2. Animation Sequence  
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
## 7.3. Reward Coins  
The four coins:  

| Coin                 | Meaning                                          |
| -------------------- | ------------------------------------------------ |
| Contribution Rewards | Rewards allocated based on weighted contribution |
| First Prize          | First Lucky Reward tier                          |
| Second Prize         | Second Lucky Reward tier                         |
| Third Prize          | Third Lucky Reward tier                          |
  
The current Reward Pool split:  
* 95% Contribution Rewards.  
* 5% Lucky Rewards.  
Lucky Rewards are split:  
* First Prize: 2.5% of the entire Reward Pool.  
* Second Prize: 1.5%.  
* Third Prize: 1%.  
These percentages are approved project decisions and may be displayed in the appropriate explanatory section.  
## 7.4. Interaction  
The coins can:  
* Rotate slowly.  
* Float subtly.  
* Respond to hover.  
* Display a short description.  
* Expand into a detailed information panel.  
Do not create a complicated mini-game or require interaction to understand the reward structure.  
  
## 8. Website Information Architecture  
Recommended page structure:  
```
/
├── Hero
├── Gaming Ecosystem
├── How It Works
├── Economic Loop
├── Reward Engine
├── Revenue Waterfall
├── Tokenomics
├── Transparency
├── Roadmap
├── FAQ
└── Footer
```
## 8.1. Hero  
Main product positioning and 3D ecosystem visualization.  
## 8.2. Gaming Ecosystem  
Show platforms and their associated games.  
Use real screenshots.  
## 8.3. How It Works  
A clear explanation of the player journey and economic model.  
## 8.4. Economic Loop  
Explain the flow of advertising revenue.  
## 8.5. Reward Engine  
Explain how Contribution Rewards and Lucky Rewards work.  
## 8.6. Revenue Waterfall  
Show the 10% / 15% / 75% allocation.  
A small interactive calculator can let users enter a hypothetical gross revenue amount and see the resulting allocations.  
Clearly label it as an illustrative calculator.  
## 8.7. Tokenomics  
Explain:  
* Seasonal issuance.  
* Reference price used for accounting.  
* Reward allocation.  
* Internal balance.  
* Future payout model.  
Important: the $0.01 reference price is an accounting parameter, not a guaranteed market price, guaranteed redemption value, or liquidity commitment.  
Avoid presenting the token as an investment product.  
## 8.8. Transparency  
Explain how revenue is accounted for and how seasonal rewards are calculated.  
A future public analytics dashboard may be linked here.  
Do not display fabricated live statistics.  
## 8.9. Roadmap  
Show actual project milestones.  
Do not promise dates or features that are not approved.  
## 8.10. FAQ  
Potential topics:  
* What is Reward Economy Platform?  
* How do games participate?  
* How are rewards funded?  
* What is the Reward Pool?  
* How are Contribution Rewards calculated?  
* What are Lucky Rewards?  
* When are rewards distributed?  
* Is the token price guaranteed?  
* Can third-party developers integrate games?  
Answers should reflect current project rules, not future assumptions.  
  
## 9. Visual Design System  
## 9.1. Color Palette  

| Token          | Hex     |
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
  
Colors should be applied consistently across the website and 3D scene.  
## 9.2. Typography  
Headings:  
* Space Grotesk or Sora.  
Body:  
* Inter.  
Numbers:  
* Inter with tabular numerals enabled.  
Typography should be clear, modern, and relatively compact.  
## 9.3. Geometry Style  
The hexagonal objects should have:  
* Precise geometry.  
* Beveled edges.  
* Layered construction.  
* Metallic or matte surfaces.  
* Restrained emissive accents.  
* Controlled shadows.  
Avoid:  
* Rounded cartoon shapes.  
* Excessively thick outlines.  
* Excessive glow.  
* Unnecessary mechanical details.  
The overall result should feel like premium digital infrastructure.  
  
## 10. Animation Architecture  
## 10.1. Animation Layers  
Three levels of animation:  
**Layer 1 — CSS**  
Used for:  
* Buttons.  
* Cards.  
* Hover effects.  
* Small icon animations.  
* Text transitions.  
**Layer 2 — GSAP**  
Used for:  
* Scroll-triggered transitions.  
* Section transitions.  
* UI timelines.  
* Coordinating interface animations with 3D events.  
**Layer 3 — Three.js**  
Used for:  
* 3D object movement.  
* Energy flows.  
* Particle animation.  
* Hub opening.  
* Coin emergence.  
* Camera movement.  
## 10.2. Animation Principles  
* Smooth and restrained.  
* No constant excessive movement.  
* Motion should explain relationships.  
* Avoid distracting background animations.  
* Prefer short transitions.  
* Support reduced-motion preferences.  
GSAP should coordinate major animation sequences, while Three.js handles actual object transforms and rendering.  
Avoid having multiple independent systems control the same object at the same time.  
  
## 11. Technical Architecture  
## 11.1. Technology Stack  

| Layer     | Technology                       |
| --------- | -------------------------------- |
| Framework | Astro                            |
| Language  | TypeScript                       |
| Styling   | Tailwind CSS                     |
| 3D Engine | Three.js                         |
| Animation | GSAP                             |
| Hosting   | Cloudflare Workers Static Assets |
| CI/CD     | GitHub                           |
| Analytics | Cloudflare Web Analytics         |
  
****11.2. Architecture Principles****  
The landing page must be fully serverless.  
No always-on server.  
No dedicated backend.  
No database for the initial release.  
No user authentication.  
No wallet connection.  
No live token-price integration.  
No live personal reward balance.  
No live leaderboard.  
The initial website is primarily a static content and visualization application.  
## 11.3. Astro Architecture  
Use Astro for the main website.  
Most content should be statically rendered.  
The 3D scene should be loaded as a client-side component only when needed.  
Recommended approach:  
* Static HTML for page structure.  
* Astro components for content sections.  
* TypeScript for application logic.  
* Three.js dynamically loaded for the main scene.  
* GSAP loaded only for required animations.  
This avoids loading the entire 3D stack before the visitor needs it.  
## 11.4. Suggested Repository Structure  
```
reward-economy-landing/
│
├── public/
│   ├── images/
│   ├── games/
│   ├── icons/
│   └── fonts/
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── ui/
│   │   └── 3d/
│   │       ├── Core/
│   │       ├── Geometry/
│   │       ├── Objects/
│   │       ├── Animations/
│   │       └── Systems/
│   │
│   ├── content/
│   │   ├── platforms.ts
│   │   ├── games.ts
│   │   ├── tokenomics.ts
│   │   └── roadmap.ts
│   │
│   ├── layouts/
│   ├── pages/
│   ├── styles/
│   └── utils/
│
├── tests/
├── astro.config.mjs
├── package.json
└── tsconfig.json
```
  
## 12. Three.js Scene Architecture  
## 12.1. Scene Composition  
One primary 3D scene should be used for the Hero and the economic visualization.  
Avoid creating separate heavy WebGL scenes for every section.  
The scene should support:  
* Desktop composition.  
* Mobile composition.  
* Reduced-motion mode.  
* Static fallback.  
## 12.2. Camera  
Use a perspective camera for the primary desktop scene.  
An orthographic camera may be preferable if a more controlled technical illustration style is required.  
The camera should provide a clear view of all platforms and the central Hub.  
Avoid aggressive camera movement.  
## 12.3. Lighting  
Recommended setup:  
* Ambient or hemisphere light.  
* Main directional light.  
* Small number of point lights.  
* Controlled emissive materials.  
Do not use excessive dynamic lights.  
## 12.4. Geometry Reuse  
Use shared geometries and materials where possible.  
For repeated objects:  
* THREE.InstancedMesh.  
* Shared BufferGeometry.  
* Shared materials.  
Avoid generating identical geometries repeatedly.  
## 12.5. Rendering Lifecycle  
The scene should:  
* Initialize only when required.  
* Pause or reduce rendering when outside the viewport.  
* Stop animation when the page is hidden.  
* Handle WebGL context loss gracefully.  
* Dispose of geometries, materials, and textures when no longer needed.  
* Avoid unnecessary per-frame allocations.  
  
## 13. Performance and Responsive Design  
Performance is a core requirement.  
The website must remain usable on mobile devices and ordinary laptops.  
## 13.1. Desktop  
Full scene:  
* All platform hexes.  
* Central Reward Hub.  
* Luminous connections.  
* Particles.  
* Full reward release animation.  
## 13.2. Mobile  
Simplified scene:  
* Fewer particles.  
* Lower render resolution.  
* Reduced post-processing.  
* Less complex lighting.  
* Static or simplified camera.  
* Shorter animation sequences.  
The main visual concept must remain recognizable.  
## 13.3. Performance Rules  
* Dynamic import Three.js.  
* Cap device pixel ratio.  
* Use InstancedMesh for repeated geometry.  
* Reuse geometries and materials.  
* Avoid unnecessary transparent layers.  
* Avoid expensive post-processing unless clearly justified.  
* Stop rendering when the scene is not visible.  
* Respect prefers-reduced-motion.  
## 13.4. Fallback  
If WebGL is unavailable or fails:  
* Display a static representation of the hexagon ecosystem.  
* Preserve all text and explanatory content.  
* Keep the page fully functional.  
The landing page must never depend on WebGL to communicate its core information.  
  
## 14. Content and Asset Strategy  
## 14.1. 3D Assets  
At launch:  
**100% procedural geometry.**  
All 3D objects are created using Three.js.  
No external geometry assets.  
## 14.2. 2D Assets  
Allowed and expected:  
* Actual game screenshots.  
* Game icons.  
* Platform logos.  
* SVG icons.  
* Brand graphics.  
* Typography assets.  
Game screenshots should be optimized and served in modern image formats where possible.  
## 14.3. Content Management  
For the initial release, content can be stored in TypeScript data files.  
Example:  
```
export const platforms = [
  {
    id: 'platform-1',
    name: 'Platform One',
    description: 'A collection of casual games.',
    status: 'live',
    games: [
      {
        id: 'game-1',
        name: 'Game One',
        category: 'Puzzle',
        image: '/games/game-one.webp',
        status: 'live'
      }
    ]
  }
];
```
This is sufficient for a small static website.  
A CMS is not required for the initial release.  
  
## 15. SEO, Accessibility and Security  
## 15.1. SEO  
Include:  
* Page title.  
* Meta description.  
* Open Graph metadata.  
* Twitter/X metadata.  
* Sitemap.  
* Robots.txt.  
* Semantic HTML.  
* Structured metadata where appropriate.  
The website should communicate the product clearly even when search engines do not execute JavaScript.  
## 15.2. Accessibility  
* Keyboard-accessible navigation.  
* Visible focus states.  
* Sufficient contrast.  
* Meaningful image alt text.  
* Accessible buttons and links.  
* Reduced-motion support.  
* No essential information conveyed only through color or animation.  
## 15.3. Security  
* HTTPS.  
* Minimal third-party scripts.  
* No exposed secrets.  
* No unnecessary API endpoints.  
* Restrictive Content Security Policy where practical.  
* Avoid loading untrusted external assets.  
  
## 16. Analytics  
Use Cloudflare Web Analytics initially.  
Track basic events:  
* Page views.  
* CTA clicks.  
* Ecosystem section engagement.  
* FAQ interactions.  
* Telegram/community link clicks.  
Avoid unnecessary tracking.  
Do not collect personal data without a clear purpose and appropriate legal basis.  
  
## 17. Implementation Roadmap  
## Phase 1 — Foundation  
Deliverables:  
* Astro project.  
* TypeScript configuration.  
* Tailwind setup.  
* Basic page structure.  
* Color and typography system.  
* Responsive layout foundation.  
Acceptance criteria:  
* Website renders correctly without JavaScript.  
* Main navigation works.  
* Mobile layout is functional.  
## Phase 2 — Procedural Geometry System  
Deliverables:  
* HexGeometry generator.  
* BeveledHexGeometry.  
* Shared materials.  
* PlatformHex.  
* HexCoin.  
* Basic RewardHub geometry.  
Acceptance criteria:  
* Every 3D object is generated procedurally.  
* No GLB/GLTF or Blender assets.  
* Geometry is reusable.  
* Parameters can be changed without rewriting the objects.  
## Phase 3 — Main 3D Scene  
Deliverables:  
* SceneManager.  
* Camera.  
* Lighting.  
* Platform placement.  
* Central Reward Hub.  
* Energy paths.  
* Particle system.  
Acceptance criteria:  
* Main scene works on desktop.  
* Platform layout is visually clear.  
* Energy flows converge into the Hub.  
* Performance is acceptable.  
## Phase 4 — Reward Animation  
Deliverables:  
* Hub charging.  
* Hub opening.  
* Four coin emergence animations.  
* Coin positioning.  
* GSAP timeline integration.  
Acceptance criteria:  
* Animation sequence is coherent.  
* Coins remain readable.  
* Animation can be paused or reduced.  
* The scene works without user interaction.  
## Phase 5 — Full Landing Page  
Deliverables:  
* Hero.  
* Gaming Ecosystem.  
* How It Works.  
* Economic Loop.  
* Reward Engine.  
* Revenue Waterfall.  
* Tokenomics.  
* Transparency.  
* Roadmap.  
* FAQ.  
* Footer.  
Acceptance criteria:  
* All sections use consistent visual design.  
* Real game screenshots are integrated.  
* Economic model is accurately represented.  
* No unsupported financial promises.  
## Phase 6 — Optimization and Deployment  
Deliverables:  
* Mobile scene optimization.  
* WebGL fallback.  
* Reduced-motion support.  
* SEO.  
* Analytics.  
* Cloudflare deployment.  
* GitHub CI/CD.  
Acceptance criteria:  
* Works on desktop and mobile.  
* No always-on server.  
* No database.  
* No backend dependency.  
* WebGL failure does not break the website.  
* Performance has been tested on representative mobile and desktop devices.  
  
## 18. Acceptance Criteria — Global  
The landing page is ready for initial release when:  
1. The product positioning is clear within the first screen.  
2. The gaming ecosystem is understandable.  
3. Each platform can contain multiple games.  
4. Real game screenshots are displayed.  
5. The economic flow is visually understandable.  
6. The Reward Hub opens and releases four reward coins.  
7. Revenue allocation is correctly represented.  
8. All 3D geometry is generated procedurally.  
9. No external 3D geometry assets are used.  
10. The page works without WebGL.  
11. The page is responsive.  
12. The page respects reduced-motion settings.  
13. The website is hosted without an always-on server.  
14. No database or backend is required.  
15. No fabricated statistics or financial guarantees are displayed.  
  
## 19. Reference Resources  
## Design Inspiration  
* Layer3: ++[https://layer3.xyz/](https://layer3.xyz/)++  
* TON: ++[https://ton.org/](https://ton.org/)++  
* Awwwards — Three.js websites: ++[https://www.awwwards.com/websites/three-js/](https://www.awwwards.com/websites/three-js/)++  
## Three.js  
Official documentation:  
* ++[https://threejs.org/docs/](https://threejs.org/docs/)++  
Relevant examples:  
* Extruded geometry: ++[https://threejs.org/examples/#webgl_geometry_extrude_shapes](https://threejs.org/examples/#webgl_geometry_extrude_shapes)++  
* Points and sprites: ++[https://threejs.org/examples/#webgl_points_sprites](https://threejs.org/examples/#webgl_points_sprites)++  
* Curves and splines: ++[https://threejs.org/examples/#webgl_lines_splines](https://threejs.org/examples/#webgl_lines_splines)++  
* Instancing: ++[https://threejs.org/examples/#webgl_instancing_performance](https://threejs.org/examples/#webgl_instancing_performance)++  
* Raycasting: ++[https://threejs.org/examples/#webgl_interactive_raycasting_points](https://threejs.org/examples/#webgl_interactive_raycasting_points)++  
* Keyframe animation: ++[https://threejs.org/examples/#webgl_animation_keyframes](https://threejs.org/examples/#webgl_animation_keyframes)++  
* Post-processing bloom: ++[https://threejs.org/examples/#webgl_postprocessing_unreal_bloom](https://threejs.org/examples/#webgl_postprocessing_unreal_bloom)++  
Relevant documentation:  
* BufferGeometry: ++[https://threejs.org/docs/pages/BufferGeometry.html](https://threejs.org/docs/pages/BufferGeometry.html)++  
* ExtrudeGeometry: ++[https://threejs.org/docs/pages/ExtrudeGeometry.html](https://threejs.org/docs/pages/ExtrudeGeometry.html)++  
* Shape: ++[https://threejs.org/docs/pages/Shape.html](https://threejs.org/docs/pages/Shape.html)++  
* InstancedMesh: ++[https://threejs.org/docs/pages/InstancedMesh.html](https://threejs.org/docs/pages/InstancedMesh.html)++  
* WebGLRenderer: ++[https://threejs.org/docs/pages/WebGLRenderer.html](https://threejs.org/docs/pages/WebGLRenderer.html)++  
## GSAP  
* GSAP Timeline: ++[https://gsap.com/docs/v3/GSAP/Timeline/](https://gsap.com/docs/v3/GSAP/Timeline/)++  
* ScrollTrigger: ++[https://gsap.com/docs/v3/Plugins/ScrollTrigger/](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)++  
## Astro  
* Astro Islands: ++[https://docs.astro.build/en/concepts/islands/](https://docs.astro.build/en/concepts/islands/)++  
* Cloudflare deployment: ++[https://docs.astro.build/en/guides/deploy/cloudflare/](https://docs.astro.build/en/guides/deploy/cloudflare/)++  
* Cloudflare Workers framework guide: ++[https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/](https://developers.cloudflare.com/workers/framework-guides/web-apps/astro/)++  
## Cloudflare  
* Workers Static Assets: ++[https://developers.cloudflare.com/workers/static-assets/](https://developers.cloudflare.com/workers/static-assets/)++  
* Web Analytics: ++[https://developers.cloudflare.com/web-analytics/](https://developers.cloudflare.com/web-analytics/)++  
  
## 20. Decision Register  
## Confirmed Decisions  

| Decision | Status |
| ----------------------------------------------- | --------------------------- |
| Premium, investor-facing visual direction | Confirmed |
| Hexagon-based visual identity | Confirmed |
| Each hex represents a gaming platform | Confirmed |
| Each platform may contain multiple games | Confirmed |
| Actual game screenshots will be used | Confirmed |
| Luminous flows converge into central Reward Hub | Confirmed |
| Reward Hub opens and releases four reward coins | Confirmed |
| Four reward categories | Confirmed |
| Layer3 + TON + Three.js design direction | Confirmed |
| One primary 3D scene | Confirmed |
| 100% procedural 3D geometry at launch | Confirmed |
| No GLB/GLTF or Blender assets at launch | Confirmed |
| Serverless architecture | Confirmed |
| No always-on backend for landing page MVP | Confirmed |
| Astro + TypeScript + Tailwind | Proposed technical baseline |
| Three.js + GSAP | Proposed technical baseline |
| Cloudflare Workers Static Assets | Proposed hosting choice |
  
****Open Decisions****  
1. Final brand name and logo.  
2. Final names and grouping of gaming platforms.  
3. Final list of games and their screenshots.  
4. Exact 3D scene composition and camera angle.  
5. Whether the main scene should be interactive on mobile or primarily illustrative.  
6. Final website copy.  
7. Final roadmap milestones.  
8. Whether the landing page will include a public dashboard link at launch.  
9. Final domain and deployment configuration.  
  
## 21. Final Design Principle  
The landing page must communicate a real economic system through a clear visual metaphor.  
The 3D scene is not decoration. It explains the relationship between independent gaming platforms, shared economic infrastructure, and seasonal rewards.  
The visual hierarchy should always prioritize:  
1. Understanding the product.  
2. Understanding the economic model.  
3. Understanding how rewards are generated.  
4. Understanding the role of each gaming platform.  
**Build the world procedurally. Keep the interface simple. Make the economy understandable.**  
