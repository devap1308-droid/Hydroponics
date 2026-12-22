You are the primary developer implementing my school project website. I have limited time, so take ownership of the implementation and build a complete, polished, working website rather than only giving me suggestions or snippets.
1. Read the project specification first
Before changing files, locate and read plan.md in the project. Treat it as the main content and feature specification.

The website is an advanced educational resource about hydroponics. It must explain:
- What hydroponics is and how it works.
- Its uses, benefits, limitations, and applications.
- Kratky, Deep Water Culture (DWC), Nutrient Film Technique (NFT), Ebb and Flow, and Drip systems.
- How a beginner can plan, set up, monitor, and maintain a hydroponic system.
- Plant nutrients, pH, electrical conductivity (EC), root-zone oxygen, photosynthesis, and environmental conditions.
- Sustainability, vertical farming, automation, and future applications.
Do not omit major topics from the specification just to finish quickly. Prioritize a complete and accurate core website over unnecessary effects or features.
2. Do not initialize or install the project
This website project is new, but do not set up the Vite project yourself. Do not run npm create vite, npm init, npm install, or any other scaffolding or package-installation command. Do not generate or modify package.json, lockfiles, TypeScript configuration, Vite configuration, or other environment/setup files. I will handle project initialization and dependency installation separately.

Use this intended stack when planning the implementation:
- Vite as the development server and build tool.
- React for the UI.
- TypeScript for application code.
- npm for package management.
Create a file named REQ.txt at the workspace root instead. It must clearly list: the required runtime/tooling (Node.js, npm, Vite, React, TypeScript), the dependencies you recommend (including routing only if needed), the purpose of each dependency, the minimum relevant version requirements where you can verify them, and the commands I can run later to initialize the project and install the dependencies. Keep required and optional dependencies separate. Do not invent version numbers; if unsure, write current compatible stable version rather than guessing.

You may inspect the workspace and read plan.md, but do not overwrite unrelated files. Since the project has not been initialized yet, do not pretend that the app can be built or tested. Do not create application source files that depend on a scaffold that does not exist. Your deliverable for this stage is the complete, useful REQ.txt only.

Keep the planned application as a static frontend. It will not need a backend, database, authentication, or external service. Do not switch to Next.js or another framework. Briefly explain what REQ.txt contains when finished.
3. Design direction
Create a modern, restrained, scientific educational website. It should look deliberately designed and content-led, not like a generic AI-generated landing page.

Suggested visual direction:
- Deep forest green and emerald as restrained identity/accent colors.
- Warm off-white or neutral backgrounds.
- Charcoal text with accessible contrast.
- A clear, consistent typography scale.
- Generous but purposeful spacing.
- Strong editorial hierarchy.
- Responsive layouts for desktop, tablet, and mobile.
Avoid:
- Excessive rounded cards or putting every paragraph in a card.
- Repeating the same hero-plus-three-cards layout on every page.
- Generic marketing slogans and filler text.
- Excessive gradients, glassmorphism, glowing borders, blobs, particles, and decorative animations.
- Emoji used as icons.
- Fake statistics, counters, testimonials, reviews, or invented research results.
- Generic stock imagery unrelated to actual hydroponic equipment or plants.
- Unnecessary dependencies and features that do not improve learning.
- Buttons or controls that do not work.
Use cards only when they help distinguish genuinely separate items. Use tables for comparisons, diagrams for processes, photographs for real equipment and crops, and normal typography for explanations. Give each page a layout suited to its content.
4. Required pages and content
Implement these pages with consistent navigation and a shared footer:
1. Home
   - Clear introduction and definition.
   - Explain the basic process with a visual.
   - Preview benefits, applications, and system types.
   - Link visitors to the detailed pages.
2. About Hydroponics
   - Definition and concise history.
   - How roots absorb mineral nutrients.
   - Roles of water, oxygen, light, and growing media.
   - Photosynthesis basics.
   - Comparison with soil-based cultivation.
3. Benefits & Uses
   - Water management, space efficiency, nutrient control, reduced dependence on suitable soil, and controlled production.
   - Applications in homes, schools, urban agriculture, greenhouses, commercial production, and research.
   - Limitations such as setup costs, energy use, maintenance, equipment dependence, and nutrient management.
   - Avoid claiming hydroponics is always cheaper, greener, or more productive.
4. Hydroponic Systems
   - Kratky, DWC, NFT, Ebb and Flow, and Drip.
   - For each: operating principle, components, water movement, pump requirements, advantages, limitations, suitable crop examples, and maintenance considerations.
   - Include a comparison table.
   - Use accurate, clearly labeled diagrams. If original diagrams are impractical, create simple diagrams with HTML/CSS or SVG rather than using misleading images.
5. How to Do Hydroponics
   - Choosing a plant and system.
   - Equipment and materials.
   - Preparing the growing area and nutrient solution.
   - Introducing seedlings.
   - Providing light and root-zone oxygen.
   - Monitoring water level, pH, EC where appropriate, temperature, and plant health.
   - Maintenance, harvesting, and troubleshooting.
   - Include practical electrical and equipment safety notes. Do not provide a universal nutrient recipe; direct users to crop-appropriate product instructions.
6. The Science
   - Macronutrients: N, P, K, Ca, Mg, S.
   - Micronutrients: Fe, Mn, Zn, Cu, B, Mo, Cl.
   - General nutrient roles and possible deficiency effects, with a warning that symptoms overlap.
   - pH and nutrient availability.
   - EC and what it does and does not measure.
   - Root-zone oxygen and cellular respiration.
   - Photosynthesis.
   - Light, temperature, humidity, airflow, and other environmental factors.
   - Measurement tools and their limitations.
7. Future & Sustainability
   - Food security and urban agriculture.
   - Water and nutrient management.
   - Vertical farming.
   - Sensors, automation, and IoT monitoring.
   - Energy use, costs, equipment reliability, and environmental trade-offs.
   - Balanced conclusion: hydroponics complements rather than replaces all traditional agriculture.
Also include:
- A useful glossary of technical terms.
- A references section or references page with real, verifiable sources.
- A small knowledge quiz if time permits.
- A plant guide or system comparison interaction only if it can be implemented reliably.
5. Scientific accuracy and sourcing
Accuracy is more important than impressive-sounding copy.
- Do not invent facts, dates, statistics, citations, study findings, or experimental results.
- Use reliable sources such as university extension services, agricultural universities, government agriculture departments, and peer-reviewed research.
- Verify that every reference exists and supports the claim for which it is used.
- Add citations or source links near relevant claims and a consolidated references section.
- Treat crop-specific pH, EC, nutrient, temperature, and lighting values as crop- and system-dependent.
- Explain that EC indicates overall ionic conductivity and does not identify individual nutrient concentrations.
- Explain that growing media may support roots and manage water/air without necessarily supplying the main nutrients.
- Distinguish proposed experiments from experiments actually performed.
- If a precise claim cannot be verified, omit it or clearly qualify it.
6. Images and diagrams
Use relevant visuals that genuinely explain hydroponics:
- Real plants and roots in hydroponic systems.
- Reservoirs, pumps, air stones, channels, emitters, and growing media.
- Greenhouses and vertical farms.
- Clear diagrams of the five hydroponic systems.
- A labeled plant/root diagram and a photosynthesis diagram.
Do not hotlink random images from unknown sources. Prefer local assets, appropriately licensed images, or reliable image sources whose usage terms can be checked. Add descriptive alt text and captions where useful. Optimize image sizes and avoid huge assets.

If image assets cannot be obtained or licensing is unclear, use a clean diagram or a clearly marked placeholder rather than pretending an image is real or freely reusable.
7. Implementation quality
- Use semantic, maintainable HTML and accessible controls.
- Ensure keyboard navigation and visible focus states.
- Use responsive layouts and test narrow screens.
- Keep navigation and footer consistent.
- Ensure every link, button, menu, and interactive feature works.
- Use meaningful names and organize repeated content into reusable components where appropriate.
- Avoid unnecessary abstractions and overengineering.
- Do not add dependencies unless they solve a real need.
- Respect the existing linting and formatting configuration.
- Do not silence errors or warnings just to make checks pass.
- Do not put all website content into one enormous component or file if the current stack supports sensible organization.
8. Work process
Work in this order:
1. Inspect the workspace and read plan.md.
2. Create a thorough REQ.txt containing the project requirements, recommended dependencies, their purposes, and the commands I can run later to initialize and install them.
3. Do not scaffold the application, install packages, or create application source files during this stage.
4. Summarize the requirements and clearly identify which setup steps I will perform myself.
Do not claim that the website has been implemented or tested. The requested deliverable at this stage is REQ.txt, not a working application.

If you encounter a blocker, explain exactly what is blocked and ask only for information that is genuinely necessary.
9. Final acceptance criteria
The task is complete when:
- A root-level REQ.txt exists.
- It identifies the intended Vite + React + TypeScript + npm stack.
- It separates required from optional dependencies.
- It explains what each recommended dependency is for.
- It includes accurate, copyable setup and installation commands for me to run later.
- It does not claim that setup, implementation, or tests have been performed.
- No project scaffolding, package installation, or application source files have been created or modified.
Start by reading plan.md, then write REQ.txt only.