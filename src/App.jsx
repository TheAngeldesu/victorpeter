import React, { useState, useEffect, useRef } from 'react';
import { 
  Menu, X, ArrowRight, Monitor, Smartphone, PenTool, 
  Phone, CheckCircle, ArrowUpRight, ChevronLeft,
  Send, XCircle, Layers, Code, Cpu, BookOpen, Coffee, Smile,
  ArrowUpRight as ArrowDiag, User, Moon, Sun, Image as ImageIcon,
  Terminal, Database, Server, Mic, Video, Palette, Globe, HardDrive,
  Star, Play // Fixed: Added Play to imports
} from 'lucide-react';

// NOTE: Uncomment this when running locally with emailjs installed
// import emailjs from '@emailjs/browser';

// --- MOCK DATA ---
const SERVICES_DATA = [
  { id: 'uiux', title: "UI/UX Design", icon: <Monitor />, desc: "Creating intuitive and engaging user interfaces for web and mobile apps.", longDesc: "My UI/UX process involves deep user research, persona creation, and iterative testing. I don't just make things look good; I make them work for your users.", relatedWorks: ['w1', 'w5'] },
  { id: 'mobile', title: "Mobile App Design", icon: <Smartphone />, desc: "Designing sleek, functional mobile experiences for iOS and Android.", longDesc: "Mobile-first is my mantra. I design responsive, touch-friendly interfaces that feel native on both iOS and Android devices.", relatedWorks: ['w1', 'w6'] },
  { id: 'brand', title: "Brand Identity", icon: <CheckCircle />, desc: "Building memorable brands. Logo design, color psychology, typography.", longDesc: "Your brand is your story. I help you tell it through cohesive visual identities, including logo design and typography.", relatedWorks: ['w3'] },
  { id: 'art', title: "Concept Art", icon: <PenTool />, desc: "Bringing ideas to life through digital painting and vector illustration.", longDesc: "Whether for games, storyboards, or marketing materials, my concept art sets the mood and visual direction.", relatedWorks: ['w4'] },
  { id: 'motion', title: "Motion Graphics", icon: <Play />, desc: "Adding life to static designs. Logo animation and UI interactions.", longDesc: "Static is boring. I use motion to guide user attention and add delight to interactions, using tools like After Effects and Rive.", relatedWorks: [] },
  { id: 'dev', title: "Web Development", icon: <Code />, desc: "Turning designs into code using React, Tailwind, and Backend services.", longDesc: "I bridge the gap between design and code. I build pixel-perfect, responsive frontend applications and robust backends.", relatedWorks: ['w2'] }
];

const WORKS_DATA = [
  { 
    id: 'w1', 
    title: "Food Delivery App", 
    category: "App Design", 
    thumbnail: "https://cdn.dribbble.com/userupload/8771425/file/original-f8c9eb4b3cfa90e7584071bf8085c5e0.png?resize=1200x900&vertical=center", 
    client: true, 
    tools: ["Figma", "After Effects"], 
    process: "Research > Wireframe > Prototype > Test",
    gallery: [
      { type: 'image', url: "https://cdn.dribbble.com/userupload/8771422/file/original-329fe914b15effe98059479544e11bd2.jpg?resize=1200x900&vertical=center" },
      { type: 'image', url: "https://cdn.dribbble.com/userupload/8771421/file/original-79e617418100cf5d109305f9246b35cf.jpg?resize=1200x900&vertical=center" },
      { type: 'image', url: "https://cdn.dribbble.com/userupload/8771420/file/original-17c072b43a64d63656107defed8df863.jpg?resize=1200x900&vertical=center" }
    ]
  },
  { 
    id: 'w2', 
    title: "Agency Website", 
    category: "Web Development", 
    thumbnail: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=800&q=80", 
    client: true, 
    tools: ["React", "Tailwind", "Node.js", "MongoDB"], 
    process: "Design > Architecture > Code > Deploy",
    gallery: [
      { type: 'image', url: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&q=80" },
      { type: 'image', url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" }
    ]
  },
  { 
    id: 'w3', 
    title: "Eco Brand Identity", 
    category: "Branding", 
    thumbnail: "https://cdn.dribbble.com/userupload/45217281/file/2140930ba7e9eac0aebc2931cc46ee31.jpg?resize=1200x900&vertical=center", 
    client: false, 
    tools: ["Figma", "Affinity"], 
    process: "Sketching > Vectorizing > Guidelines",
    gallery: [
      { type: 'image', url: "https://cdn.dribbble.com/userupload/45217281/file/2140930ba7e9eac0aebc2931cc46ee31.jpg?resize=1200x900&vertical=center" },
      { type: 'image', url: "https://cdn.dribbble.com/userupload/45217286/file/a8aebe9e0c1a61bd15dbf9aa33aa065f.jpg?resize=1200x900&vertical=center" }
    ]
  },
  { 
    id: 'w4', 
    title: "Art", 
    category: "Concept Art", 
    thumbnail: "https://cdnb.artstation.com/p/assets/images/images/093/964/585/large/chai-.jpg?1764067526", 
    client: false, 
    tools: ["Affinity", "Clip Studio Paint"], 
    process: "Modeling > Texturing > Rendering",
    gallery: [
      { type: 'image', url: "https://cdna.artstation.com/p/assets/images/images/093/964/770/large/chai-.jpg?1764067828" }
    ]
  },
  { 
    id: 'w5', 
    title: "Dashboard UI", 
    category: "UI/UX Design", 
    thumbnail: "https://cdn.dribbble.com/userupload/36734261/file/original-822ee72523e5fd7b7d2d1e968054b218.png?resize=1200x900&vertical=center", 
    client: true, 
    tools: ["Figma", "React"], 
    process: "User Flow > High Fidelity > Handoff",
    gallery: [
      { type: 'image', url: "https://cdn.dribbble.com/userupload/44484391/file/98b29a5449d78eca581f03e24da41daa.png?resize=1200x900&vertical=center" }
    ]
  },
  { 
    id: 'w6', 
    title: "Travel App", 
    category: "Mobile App Design", 
    thumbnail: "https://cdn.dribbble.com/userupload/31024132/file/original-8224e0add00f90d387ab8af18a562477.png?resize=1200x900&vertical=center", 
    client: false, 
    tools: ["Figma", "After Effects"], 
    process: "Concept > Design > Iterate",
    gallery: [
      { type: 'image', url: "https://cdn.dribbble.com/userupload/31024133/file/original-99b39b2df7027134a74ebb5f5703de1a.png?resize=1200x900&vertical=center" }
    ]
  },
];

const NOTES_DATA = [
  { id: 1, title: "Visual Storytelling in Concept Art: Composition, Light, and Color to Evoke Emotion", category: "Art — Visual storytelling & composition", content: `Visual storytelling is the difference between an attractive image and one that lingers in the viewer’s mind. Composition, lighting, and color are the three levers that shape narrative emphasis, mood, reading order, and emotional impact. Good visual storytelling conveys plot, character relationships, and tone without words — essential for concept art, cinematic illustration, and portfolio works that need to communicate ideas quickly and powerfully.

This note breaks down practical approaches to using composition, light, and color to tell stories visually, along with exercises and references for further study.

Core principles (quick reference)

Composition = visual grammar. Use rules (rule of thirds, golden ratio, leading lines, figure/ground, symmetry/asymmetry) to control where the eye goes first and how it travels. These are tools, not laws; break them intentionally. 
StudioBinder
+1

Figure–ground / Gestalt organization. Group elements to form readable shapes and hierarchy; use contrast and spacing to separate focal figures from background. Gestalt principles (proximity, similarity, closure, continuity) explain why some arrangements feel natural. 
The Interaction Design Foundation

Light defines focal priority. Light sculpts form, isolates characters (rim light, key light), and can create emotional tones (soft backlight for nostalgia, harsh side light for drama). Use value contrast to set read order before color.

Color for mood and narrative accents. Use limited palettes for clarity; reserve saturated accents to draw attention. Color temperature (warm vs cool) creates spatial and emotional relationships.

Practical workflow — how to make a cinematic concept piece

Thumbnailing / beats (10–30 thumbnails). Prioritize silhouette readability and the emotional beat — what single image must communicate? Keep thumbnails small and contrast-first. 
Utah Film Center

Value study (1–3 passes). Reduce your scene to grayscale to lock focal contrast and ensure hierarchy works without color. If it reads in grayscale, it will read at color stage.

Color pass (limited palettes). Pick a dominant value/color family and one or two accent colors. Test how accents pull attention. Use Albers-style interaction thinking: colors shift appearance by context — always test adjacent swatches. 
Albers Foundation

Lighting and rim. Add clear key, fill, and rim lights. Use light to direct the eye and to separate foreground from background.

Detail & texture. Add texture selectively; avoid equal detail everywhere. Use sharper detail at the focal plane and softer, simpler treatment in background to enhance depth.

Color-grading and final read. Apply subtle camera-like washes (vignettes, gradients) to unify the piece.

Exercises to sharpen storytelling

30-minute thumbnails: pick a short prompt (e.g., “merchant ship at dusk”) and produce 12 thumbnails emphasizing different moods (melancholic, triumphant, ominous) — note how composition and lighting change the story.

Albers push/pull study: create a grid where the same middle hue sits on multiple backgrounds — annotate the perceived changes. This trains contextual color perception. 
Albers Foundation

Value-only challenge: paint a 20-minute piece in grayscale, then colorize using only one hue and its tints/shades.

Suggested references & further reading (for citation and deeper study)

Composition guides and shot composition breakdowns (film resources often translate directly to concept art). 
StudioBinder
+1

Gestalt and visual perception summaries for designers. 
The Interaction Design Foundation

Josef Albers — Interaction of Color for contextual color experiments.` },
  {
  id: 2,
  title: "Color theory in practice: building brand-ready, accessible palettes (2025 guide)",
  category: "Color theory & study — accessible + research-backed palettes",
  content: `
Color theory is both art and measurable science. Perception depends on hue, saturation, lightness, and context. For designers building brand palettes in 2025, two competing priorities must be balanced: (A) expressive modern palettes that create identity, and (B) accessibility (WCAG contrast, color-blind friendliness) so everyone can perceive your content reliably. Meeting both greatly improves UX and client outcomes.

This guide outlines key color theory concepts, accessibility standards, a step-by-step palette-building workflow, and exercises.

---

### KEY FACTS & STANDARDS

**1. Contrast ratios matter (WCAG 2.1).**  
- Normal text must meet at least 4.5:1 (AA).  
- Large text can have lower contrast.  
- AAA requires 7:1 for normal text.  
Always test color pairs against WCAG.

**2. Color perception is context-dependent (Albers' principle).**  
Colors influence each other. A color may read differently depending on its surrounding colors. Brand swatches should be tested in UI layouts, not just on a swatch board.

**3. Color–emotion associations exist but vary culturally.**  
Studies show patterns (yellow → happiness, blue → calm/sadness), but variation across cultures means emotion-color links should be guides, not strict rules.

---

### BUILDING A MODERN, ACCESSIBLE BRAND PALETTE (STEP-BY-STEP)

**1. Define color roles, not just swatches.**  
Primary, secondary, neutrals, accents, semantic colors. Clear roles remove ambiguity.

**2. Start with neutral system & type scale.**  
Build your greys first. Ensure text and background combinations meet WCAG contrast thresholds.

**3. Choose the brand primary based on value first.**  
Pick a hue and value range that offers good contrast with white or black. Then derive tints/shades.

**4. Reserve one strong accent for CTAs.**  
Your CTA color should stand out and pass contrast checks in all UI states.

**5. Create accessible semantic colors.**  
Success, warning, error colors must be distinguishable even for users with color-vision deficiencies. Add icons or text cues.

**6. Test for color-vision deficiencies.**  
Simulate protanopia, deuteranopia, tritanopia and ensure information stays readable.

**7. Document everything.**  
Provide token names (e.g., --color-primary-500), usage rules, do/don’t examples, and WCAG pass/fail badges.

---

### TOOLS & RESOURCES

- WebAIM Contrast Checker  
- WCAG 2.1 Documentation  
- Color-blind simulators  
- Palette generators with contrast validation  

---

### CASE STUDY IDEA

Select a popular 3-color brand palette, test it against WCAG, fix failures by adjusting brightness (not hue), then show before/after UI mockups. Add downloadable swatches.

---

### EXERCISES TO MASTER ACCESSIBLE PALETTE DESIGN

**1. WCAG Retrofit:**  
Pick any three apps/websites, sample colors, test contrast, propose fixes.

**2. Palette Conversion:**  
Take a saturated social-media-style palette and convert it into a scalable, accessible system with neutrals and a distinct CTA color.

---

### RESEARCH REFERENCES

- W3C WCAG 2.1 Guidelines  
- WebAIM Accessibility Guides  
- Josef Albers – Interaction of Color  
- Peer-reviewed studies on color–emotion relationships  

`
},

  {
  id: 3,
  title: "From sequence to structure: building an AlphaFold-style protein-folding model — practical roadmap for engineers",
  category: "Software Engineering — AlphaFold-style AI (technical deep-dive)",
  content: `
AlphaFold2 (2021) achieved near-experimental accuracy for many single-chain protein structures using evolutionary signals and an attention-based architecture (Evoformer + Structure Module). This was a major breakthrough in computational biology. But several challenges remain: predicting protein complexes, ligand interactions, flexible conformations, and dynamic ensembles.

This guide explains the core ideas behind AlphaFold-type models and provides a practical roadmap for engineers who want to understand or build simplified versions.

---

### WHAT ALPHAFOLD SOLVED — AND WHAT IT DIDN’T

**Solved well:**  
- High-accuracy single-protein structure prediction  
- Use of evolutionary constraints from MSAs  
- End-to-end differentiable architecture for 3D structure generation  

**Still difficult:**  
- Large multi-chain complexes  
- Ligand and drug-binding predictions  
- Protein dynamics and conformational ensembles  
- Disordered / flexible proteins  

---

### CORE TECHNICAL INGREDIENTS (PLAIN LANGUAGE)

**1. MSAs (Multiple Sequence Alignments).**  
Evolution tells you which residues matter. Using MSAs, conserved positions reveal structural constraints. Good MSAs = better predictions.

**2. Templates from structure databases.**  
Homologous structures from PDB provide strong priors when similarities exist.

**3. Neural architecture basics.**  
AlphaFold uses:  
- **Evoformer:** attention across residues and across sequences  
- **Structure module:** outputs 3D coordinates  
Alternative models offer different concepts:  
- RoseTTAFold → 3-track network  
- ESMFold → language-model-driven, often MSA-free  

**4. Data and compute resources.**  
Full training requires huge datasets (UniRef, BFD, MGnify, PDB) and massive compute (TPU/GPU clusters).  
Inference is much lighter using tools like ColabFold.

---

### PRACTICAL ROADMAP FOR ENGINEERS

---

## **Phase 0 — Foundations (weeks)**

- Learn protein structure basics: amino acid chemistry, primary/secondary/tertiary structure, PDB format, coordinates.  
- Read papers: AlphaFold2, RoseTTAFold, ESMFold, Uni-Fold. This reveals design trade-offs.

---

## **Phase 1 — Run open implementations (days → weeks)**

**ColabFold:**  
The easiest starting point. It wraps AlphaFold/RoseTTAFold and uses MMseqs2 for MSA generation. Helps you understand:  
- What inputs look like  
- How confidence (pLDDT) works  
- How to interpret outputs (PDB files, predicted aligned error)

**RoseTTAFold:**  
Try cloud or local notebooks to compare architectures.

**ESMFold / ESM Atlas:**  
A language-model approach that sometimes skips MSAs entirely. Helps you understand what information can be learned from sequences alone.

---

## **Phase 2 — Build small experiments (weeks → months)**

**1. Build a toy pipeline:**  
Sequence → MSA (MMseqs2) → Inference (ColabFold/Uni-Fold) → PDB output → Visualization.  
Great for learning data handling, formats, and workflow.

**2. Reproduce a published experiment:**  
Pick a protein or domain, predict structure, compare with experimental PDB, analyze where errors come from:  
- Low MSA depth  
- Disordered loops  
- Multimer interfaces  

---

## **Phase 3 — Research-level features (months → years)**

Focus on niches that don’t require full retraining:  
- Better calibration of pLDDT/PAE uncertainty  
- Improved heuristics for assembling complexes  
- Protein–ligand docking after prediction  
- Building reproducible web services / APIs for predictions  

Benchmarks: CASP, CAMEO, PDB updates.

---

## **Phase 4 — Scaling up**

Training AlphaFold-scale models requires:  
- Millions of sequences  
- Petabyte-scale storage  
- TPUv3/TPUv4-level clusters  
Most individuals join academic labs, startups, or open-source projects (e.g., Uni-Fold) rather than replicate from scratch.

---

### PRACTICAL TIPS & CAVEATS

**MSA depth is critical.**  
Poor MSAs → poor predictions.  
Metagenomic data helps deepen alignments.

**Interpreting confidence:**  
- **pLDDT:** per-residue confidence (0–100)  
- **PAE map:** alignment error across residue pairs  
Use these to evaluate reliability.

**Don’t claim biomedical accuracy.**  
Computational structures must be experimentally validated (cryo-EM, NMR, crystallography).  
Watch licensing restrictions for AlphaFold 3 and commercial uses.

**Use community tools:**  
ColabFold, Uni-Fold, RoseTTAFold, ESM Atlas all have active ecosystems and learning resources.

---

### EXAMPLE PROJECTS YOU CAN ACTUALLY BUILD

**1. Protein prediction web service MVP**  
Upload FASTA → run ColabFold → output 3D viewer + pLDDT/PAE heatmaps.  
Perfect for combining your web development + ML skills.

**2. Benchmark study**  
Compare ColabFold vs RoseTTAFold vs ESMFold on 50 proteins.  
Analyze where each model fails and why.

**3. Ligand-aware toy pipeline (research-oriented)**  
Predict protein → run simple docking algorithm → evaluate pocket consistency.  
Very educational, shows the next frontier after AlphaFold.

---

### RESPONSIBLE USE & ETHICS

- AlphaFold models and data vary in license; check if commercial use is allowed.  
- Predicted structures are tools for research, not clinical diagnosis.  
- Ensure proper attribution and avoid misuse in biomedical claims.

---

### WHERE TO START (KEY REFERENCES)

- **AlphaFold Nature paper (Jumper et al., 2021)**  
- **AlphaFold DB — large public structure predictions**  
- **ColabFold documentation**  
- **RoseTTAFold (Science 2021)**  
- **ESMFold & ESM Atlas**  
- **Uni-Fold GitHub project**

`
}

];

const TOOLS_LIST = [
  { name: "Tailwind CSS", level: "Expert", icon: <Code size={16} /> },
  { name: "React JS", level: "Expert", icon: <Code size={16} /> },
  { name: "Node.js", level: "Advanced", icon: <Server size={16} /> },
  { name: "Firebase", level: "Advanced", icon: <Database size={16} /> },
  { name: "MongoDB", level: "Intermediate", icon: <Database size={16} /> },
  { name: "Affinity Designer", level: "Expert", icon: <PenTool size={16} /> },
  { name: "Clip Studio Paint", level: "Expert", icon: <Palette size={16} /> },
  { name: "DaVinci Resolve", level: "Advanced", icon: <Video size={16} /> },
  { name: "Adobe After Effects", level: "Advanced", icon: <Video size={16} /> },
  { name: "Premiere Pro", level: "Advanced", icon: <Video size={16} /> },
  { name: "Adobe Audition", level: "Intermediate", icon: <Mic size={16} /> },
  { name: "Figma", level: "Expert", icon: <PenTool size={16} /> },
  { name: "Photoshop", level: "Expert", icon: <ImageIcon size={16} /> },
  { name: "Git/GitHub", level: "Expert", icon: <Code size={16} /> },
  { name: "Docker", level: "Intermediate", icon: <HardDrive size={16} /> },
  { name: "Next.js", level: "Advanced", icon: <Globe size={16} /> },
];

const TESTIMONIALS_DATA = [
  { name: "Edith", role: "UI Developer", image: "https://i.pinimg.com/736x/6f/6c/af/6f6cafaffc78e29ee03b3680f47d3351.jpg", text: "Amazing work, well done" },
  { name: "Velda", role: "Gamer", image: "https://i.pinimg.com/1200x/ff/04/9c/ff049cdc9d0f08e998462a6d209d2566.jpg", text: "I got a job that was in accordance with the salary and field of work. The process of submitting an application was quite cosy." },
  { name: "Yelena P.", role: "Artist", image: "https://i.pinimg.com/1200x/c3/eb/c3/c3ebc3a4d55e13a879b9a26187fed2b6.jpg", text: "Victor's design thinking is simply next level. Our user retention increased by 40% after the redesign." },
  { name: "Dae Chen", role: "Lead Developer", image: "https://i.pinimg.com/736x/d5/35/cb/d535cb53032b09f05c5c15d7cc7a76da.jpg", text: "Incredible attention to detail. The handoff files were perfect and the code quality of the frontend deliverables was top notch." },
  { name: "Sara", role: "Product Owner", image: "https://i.pinimg.com/1200x/82/d3/62/82d362e30fd0958c6ddb0274156a46d5.jpg", text: "Working with Victor was a breeze. He understood our vision immediately and executed it flawlessly." },
  { name: "Amber Jun", role: "Art Director", image: "https://i.pinimg.com/1200x/1f/73/49/1f734925d0e57bfc472a40cebf81dd9e.jpg", text: "The visual identity created for our campaign was exactly what we needed. Bold, modern, and effective." },
  { name: "Emily Zhang", role: "Artist", image: "https://i.pinimg.com/1200x/6e/e1/5d/6ee15d885c47cbce1d0ae3c638727156.jpg", text: "Fast, reliable, and incredibly talented. I wouldn't hesitate to recommend Victor for any web project." },
  { name: "James Wilson", role: "Graphic Designer", image: "https://i.pinimg.com/1200x/e5/9b/1a/e59b1ac93ab128b08d1c3b0156336f19.jpg", text: "The React components were clean and modular. It made integrating with our backend API seamless." },
];

// --- ICONS (OFFICIAL BRAND SVG PATHS) ---
const SocialIcon = ({ type, size = 24, className }) => {
  const icons = {
    whatsapp: <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>,
    instagram: <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className}><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>,
    twitter: <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className}><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>,
  };
  return icons[type] || null;
};

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [darkMode, setDarkMode] = useState(true);
  
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedServiceId, setSelectedServiceId] = useState(null);
  const [selectedNoteId, setSelectedNoteId] = useState(null);
  
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [selectedWorkId, setSelectedWorkId] = useState(null);

  // --- INJECT ANIMATION STYLES DYNAMICALLY ---
  const styleSheet = `
    @keyframes scroll-horizontal {
      0% { transform: translateX(0); }
      100% { transform: translateX(-50%); }
    }
    .animate-scroll-horizontal {
      display: flex;
      width: max-content;
      animation: scroll-horizontal 30s linear infinite;
    }
    .scrolling-container:hover .animate-scroll-horizontal {
      animation-play-state: paused;
    }
  `;

  useEffect(() => {
    const handleScroll = () => setScrollPosition(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isContactOpen || selectedWorkId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isContactOpen, selectedWorkId]);

  const isScrolled = scrollPosition > 50;

  const navigateTo = (page) => {
    setCurrentPage(page);
    setSelectedServiceId(null);
    setSelectedNoteId(null);
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  };

  const handleServiceClick = (id) => {
    setSelectedServiceId(id);
    window.scrollTo(0,0);
  };

  const handleNoteClick = (id) => {
    setSelectedNoteId(id);
    window.scrollTo(0,0);
  };

  const theme = {
    bg: darkMode ? "bg-[#121212]" : "bg-[#FDFCF8]",
    text: darkMode ? "text-white" : "text-gray-900",
    textMuted: darkMode ? "text-gray-400" : "text-gray-500",
    cardBg: darkMode ? "bg-[#1E1E1E]" : "bg-white",
    borderColor: darkMode ? "border-gray-800" : "border-gray-100",
    navGlass: darkMode ? "bg-[#121212]/70 border-white/10" : "bg-white/70 border-white/20"
  };

  const ThemeToggle = () => (
    <button 
      onClick={() => setDarkMode(!darkMode)} 
      className={`p-2 rounded-full transition-all ${darkMode ? 'bg-gray-800 text-yellow-400' : 'bg-gray-100 text-gray-600'}`}
    >
      {darkMode ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );

  return (
    <div className={`min-h-screen ${theme.bg} ${theme.text} font-sans selection:bg-[#FCCB5E] selection:text-black transition-colors duration-300`}>
      <style>{styleSheet}</style>
      
      {/* --- NAVIGATION --- */}
      <nav className={`hidden md:flex fixed top-0 left-0 right-0 z-50 items-center justify-between px-12 py-4 transition-all duration-300 ${isScrolled ? `${theme.navGlass} backdrop-blur-lg shadow-sm border-b` : 'bg-transparent'}`}>
        <div className="text-2xl font-bold font-cursive cursor-pointer" style={{ fontFamily: '"Pacifico", cursive' }} onClick={() => navigateTo('home')}>
          Victor Peter
        </div>
        <div className="flex items-center space-x-8">
          {['Services', 'Works', 'Notes', 'Experience'].map((item) => (
            <button 
              key={item} 
              onClick={() => navigateTo(item.toLowerCase())} 
              className={`text-sm font-bold uppercase tracking-widest hover:text-[#2D7A76] transition-colors ${currentPage === item.toLowerCase() ? 'text-[#2D7A76]' : (darkMode ? 'text-gray-300' : 'text-gray-600')}`}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-6">
          <ThemeToggle />
          <div className="flex items-center">
            <span className="mr-4 font-medium text-sm">+2348061768113</span>
            {/* Phone Icon Call Link */}
            <a href="tel:+2348061768113" className={`p-3 rounded-full shadow-sm hover:shadow-md transition-all border ${theme.borderColor} ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-700'} hover:text-[#2D7A76]`}>
              <Phone size={18} />
            </a>
          </div>
        </div>
      </nav>

      <div className="md:hidden">
        <div className={`fixed top-4 left-4 z-50 px-4 py-2 rounded-full transition-all duration-300 ${isScrolled ? `${theme.navGlass} backdrop-blur-xl shadow-lg border` : 'bg-transparent'}`}>
           <span className="font-cursive text-xl font-bold" style={{ fontFamily: '"Pacifico", cursive' }} onClick={() => navigateTo('home')}>Victor Peter</span>
        </div>
        <div className="fixed top-4 right-4 z-50 flex items-center space-x-3">
           <ThemeToggle />
           <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`p-3 rounded-full transition-all duration-300 ${isScrolled || isMenuOpen ? `${theme.navGlass} backdrop-blur-xl shadow-lg border` : `${theme.cardBg} shadow-md`}`}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        {isMenuOpen && (
          <div className={`fixed inset-0 ${darkMode ? 'bg-[#121212]/95' : 'bg-white/95'} backdrop-blur-2xl z-40 flex flex-col justify-center items-center space-y-8 animate-fade-in`}>
             {['Home', 'Services', 'Works', 'Notes', 'Experience'].map((item) => (
               <button key={item} onClick={() => navigateTo(item.toLowerCase())} className="text-2xl font-bold hover:text-[#E5735D]">
                 {item}
               </button>
             ))}
          </div>
        )}
      </div>

      {/* --- CONTENT --- */}
      <main className="pt-24 md:pt-28 min-h-screen">
        {currentPage === 'home' && <HomeView navigateTo={navigateTo} onOpenContact={() => setIsContactOpen(true)} theme={theme} darkMode={darkMode} onWorkClick={setSelectedWorkId} />}
        {currentPage === 'services' && (
          selectedServiceId 
            ? <ServiceDetailView id={selectedServiceId} onBack={() => setSelectedServiceId(null)} theme={theme} onWorkClick={setSelectedWorkId} />
            : <ServicesView onServiceClick={handleServiceClick} theme={theme} />
        )}
        {currentPage === 'works' && <WorksView onWorkClick={setSelectedWorkId} theme={theme} darkMode={darkMode} />}
        {currentPage === 'experience' && <ExperienceView theme={theme} darkMode={darkMode} />}
        {currentPage === 'notes' && (
          selectedNoteId
            ? <NoteDetailView id={selectedNoteId} onBack={() => setSelectedNoteId(null)} theme={theme} />
            : <NotesView onNoteClick={handleNoteClick} theme={theme} />
        )}
      </main>

      <footer className={`container mx-auto px-6 py-20 border-t ${theme.borderColor} mt-20`}>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end">
          <div className="max-w-lg mb-12 md:mb-0">
             <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">Artist, Designer, Developer. Let's work together</h2>
             <div className="flex items-center text-2xl">
               <span className="font-bold mr-2">Start by</span> 
               <button onClick={() => setIsContactOpen(true)} className="text-[#E5735D] font-bold border-b-2 border-[#E5735D] hover:opacity-80 transition-opacity">saying hi</button>
             </div>
          </div>
          <div className="flex flex-col items-start md:items-end text-left md:text-right">
            <div className="flex flex-col space-y-2 text-sm font-medium uppercase tracking-wider text-gray-400">
               <button onClick={() => navigateTo('services')} className="hover:text-[#E5735D] text-right">Services</button>
               <button onClick={() => navigateTo('works')} className="hover:text-[#E5735D] text-right">Works</button>
               <button onClick={() => navigateTo('notes')} className="hover:text-[#E5735D] text-right">Notes</button>
               <button onClick={() => navigateTo('experience')} className="hover:text-[#E5735D] text-right">Experience</button>
            </div>
          </div>
        </div>
        <div className={`mt-20 pt-8 border-t ${theme.borderColor} flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm`}>
           <div className="mb-4 md:mb-0 font-cursive" style={{ fontFamily: '"Pacifico", cursive' }}>Victor Peter</div>
           <div>© 2025. All Rights Reserved</div>
        </div>
      </footer>

      {isContactOpen && <ContactModal onClose={() => setIsContactOpen(false)} darkMode={darkMode} />}
      {selectedWorkId && <WorkDetailModal workId={selectedWorkId} onClose={() => setSelectedWorkId(null)} darkMode={darkMode} />}
    </div>
  );
};

// --- VIEW COMPONENTS ---

const HomeView = ({ navigateTo, onOpenContact, theme, darkMode, onWorkClick }) => (
  <div className="animate-fade-in-up">
    <header className="container mx-auto px-6 pb-20 relative">
      <div className="flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 z-10 mb-12 md:mb-0 text-center md:text-left">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">Hey There, <br /> I'm Victor Peter  </h1>
          <p className={`text-lg mb-8 max-w-md mx-auto md:mx-0 ${theme.textMuted}`}>Artist, Designer, Developer. Let's work together</p>
          
          <div className="flex flex-col md:items-start mb-10">
             <div className="flex items-center justify-center md:justify-start space-x-8 mb-8">
                <div className="flex items-center space-x-4">
                   <span className="text-6xl font-bold">7+</span>
                   <span className={`text-xs font-bold tracking-widest uppercase leading-tight text-left ${theme.textMuted}`}>Years <br /> Experience</span>
                </div>
                <div className={`w-px h-12 hidden md:block ${darkMode ? 'bg-gray-700' : 'bg-gray-200'}`}></div>
                <button onClick={onOpenContact} className={`group relative ${darkMode ? 'bg-gray-800/50 hover:bg-gray-800' : 'bg-white/30 hover:bg-white/50'} backdrop-blur-md border ${theme.borderColor} shadow-lg rounded-full px-8 py-3 flex items-center text-xl font-bold text-[#E5735D] overflow-hidden transition-all duration-300 hover:px-10 hover:shadow-xl`}>
                   <span className="mr-2">Say Hi</span>
                   <ArrowDiag size={24} className="transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
             </div>

             <div className="hidden md:flex items-center space-x-4">
                <SocialButton icon={<SocialIcon type="whatsapp" />} color="bg-green-50 text-green-600" href="https://wa.me/+2348061768113" />
                <SocialButton icon={<SocialIcon type="instagram" />} color="bg-pink-50 text-pink-600" href="https://instagram.com/theangeldezu" />
                <SocialButton icon={<SocialIcon type="twitter" />} color="bg-blue-50 text-blue-500" href="https://twitter.com/theangeldesu" />
             </div>
          </div>
        </div>

        <div className="w-full md:w-1/2 relative flex flex-col items-center md:items-end">
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10 opacity-90">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="#2D7A76" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,79.6,-46.9C87.4,-34.7,90.1,-20.4,88.8,-6.5C87.5,7.4,82.2,20.9,73.7,32.1C65.2,43.3,53.5,52.2,41.6,59.2C29.7,66.2,17.6,71.3,4.7,72.9C-8.2,74.5,-21.9,72.7,-34.6,66.6C-47.3,60.5,-59,50.1,-67.3,37.6C-75.6,25.1,-80.5,10.5,-79.2,-3.5C-77.9,-17.5,-70.4,-30.9,-60.1,-41.1C-49.8,-51.3,-36.7,-58.3,-23.7,-66.3C-10.7,-74.3,2.2,-83.3,14.4,-82.1C26.6,-80.9,30.5,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
            </svg>
          </div>
          
          {/* --- UPDATED PROFILE IMAGE SECTION --- */}
          <div className="relative w-full flex justify-center items-end z-10">
              <div className="w-64 h-64 md:w-96 md:h-96 relative z-10 flex items-end justify-center">
                <img 
                  src="https://i.pinimg.com/originals/2b/7e/e0/2b7ee08afcfc893ae694c125ec2d2738.gif" 
                  alt="My Profile" 
                  className="w-full h-full object-contain" 
                />
              </div>
          </div>

          <div className="flex md:hidden items-center space-x-3 mt-8">
             <SocialButton icon={<SocialIcon type="whatsapp" />} color="bg-green-50 text-green-600" href="https://wa.me/+2348061768113" />
             <SocialButton icon={<SocialIcon type="instagram" />} color="bg-pink-50 text-pink-600" href="https://instagram.com/theangeldezu" />
             <SocialButton icon={<SocialIcon type="twitter" />} color="bg-blue-50 text-blue-500" href="https://twitter.com/theangeldesu" />
          </div>
        </div>
      </div>
    </header>

    <section className="container mx-auto px-6 py-20">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-2">My Latest Works</h2>
            <p className={theme.textMuted}>Perfect solution for digital experience</p>
          </div>
          <button onClick={() => navigateTo('works')} className="hidden md:flex items-center text-[#E5735D] font-medium hover:underline">
            Explore More Works <ArrowRight size={16} className="ml-2" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {WORKS_DATA.slice(0,3).map(work => (
             <PortfolioCard key={work.id} {...work} theme={theme} darkMode={darkMode} onClick={() => onWorkClick(work.id)} />
           ))}
        </div>
        <div className="mt-8 md:hidden text-center">
            <button onClick={() => navigateTo('works')} className="text-[#E5735D] font-medium">Explore More Works</button>
        </div>
    </section>

    {/* --- AUTO SCROLLING TESTIMONIALS (HORIZONTAL) --- */}
    <section className={`container mx-auto px-6 py-20 ${theme.cardBg} rounded-3xl shadow-sm border ${theme.borderColor} mb-20 overflow-hidden scrolling-container`}>
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-4xl font-bold mb-4">People talk about us</h2>
          <p className={theme.textMuted}>Reviews from our happy clients.</p>
        </div>
        
        <div className="relative w-full overflow-hidden py-10"> 
           {/* Left Gradient */}
           <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[var(--card-bg)] to-transparent z-10 pointer-events-none" style={{ '--card-bg': darkMode ? '#1E1E1E' : '#ffffff' }}></div>
           {/* Right Gradient */}
           <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[var(--card-bg)] to-transparent z-10 pointer-events-none" style={{ '--card-bg': darkMode ? '#1E1E1E' : '#ffffff' }}></div>
           
           {/* Scrolling Container - Horizontal */}
           <div className="flex animate-scroll-horizontal space-x-6 w-max">
             {[...TESTIMONIALS_DATA, ...TESTIMONIALS_DATA].map((t, i) => (
               <div key={i} className="w-[350px] flex-shrink-0 transform transition-transform duration-300 hover:scale-105 hover:z-10">
                  <TestimonialCard {...t} theme={theme} />
               </div>
             ))}
           </div>
        </div>
    </section>

    {/* --- TRUSTPILOT SECTION --- */}
    <section className="container mx-auto px-6 pb-20">
      <div className={`${darkMode ? 'bg-[#00b67a]/10' : 'bg-[#00b67a]/5'} border border-[#00b67a]/20 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between`}>
         <div className="flex items-center mb-6 md:mb-0">
            <div className="bg-[#00b67a] p-3 rounded-full mr-4">
               <Star fill="white" className="text-white" size={24} />
            </div>
            <div>
               <h3 className="text-2xl font-bold">Excellent</h3>
               <div className="flex space-x-1 my-1">
                  {[1,2,3,4,5].map(s => <div key={s} className="bg-[#00b67a] p-1"><Star fill="white" className="text-white" size={12} /></div>)}
               </div>
               <p className="text-sm opacity-70">Based on <span className="font-bold underline">145 reviews</span> on Trustpilot</p>
            </div>
         </div>
         <div className="flex-1 md:ml-12 grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
            <div className={`${theme.cardBg} p-4 rounded-xl border ${theme.borderColor} shadow-sm`}>
               <div className="flex text-[#00b67a] mb-2"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
               <p className={`text-sm font-bold mb-1`}>"Absolutely fantastic work!"</p>
               <p className={`text-xs ${theme.textMuted}`}>Victor delivered way ahead of schedule.</p>
               <p className="text-xs text-gray-400 mt-2">Jerry T. — 2 days ago</p>
            </div>
            <div className={`${theme.cardBg} p-4 rounded-xl border ${theme.borderColor} shadow-sm hidden md:block`}>
               <div className="flex text-[#00b67a] mb-2"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
               <p className={`text-sm font-bold mb-1`}>"Best developer I've hired."</p>
               <p className={`text-xs ${theme.textMuted}`}>Clean code and great communication.</p>
               <p className="text-xs text-gray-400 mt-2">Jenna O. — 1 week ago</p>
            </div>
         </div>
      </div>
    </section>
  </div>
);

const ServicesView = ({ onServiceClick, theme }) => (
  <div className="container mx-auto px-6 py-12 animate-fade-in">
    <div className="text-center max-w-3xl mx-auto mb-16">
      <h1 className="text-5xl font-bold mb-6">My Services</h1>
      <p className={`text-xl ${theme.textMuted}`}>Comprehensive design solutions tailored to your needs.</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {SERVICES_DATA.map((service) => (
        <div key={service.id} onClick={() => onServiceClick(service.id)} className={`${theme.cardBg} p-8 rounded-3xl shadow-sm border ${theme.borderColor} hover:shadow-lg transition-all hover:-translate-y-1 duration-300 cursor-pointer group`}>
           <div className="w-12 h-12 bg-[#2D7A76] rounded-xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform">
             {service.icon}
           </div>
           <h3 className="text-2xl font-bold mb-4 group-hover:text-[#E5735D] transition-colors">{service.title}</h3>
           <p className={`${theme.textMuted} leading-relaxed`}>{service.desc}</p>
           <div className={`mt-6 pt-6 border-t ${theme.borderColor} flex justify-between items-center`}>
             <span className="font-bold text-sm uppercase tracking-wider text-gray-400">Click for details</span>
             <ArrowRight size={16} className="text-[#E5735D] opacity-0 group-hover:opacity-100 transition-opacity" />
           </div>
        </div>
      ))}
    </div>
  </div>
);

const ServiceDetailView = ({ id, onBack, theme, onWorkClick }) => {
  const service = SERVICES_DATA.find(s => s.id === id);
  return (
    <div className="container mx-auto px-6 py-12 animate-fade-in">
      <button onClick={onBack} className={`flex items-center ${theme.textMuted} hover:text-[#E5735D] mb-8 font-bold`}><ChevronLeft /> Back to Services</button>
      <div className="max-w-4xl mx-auto">
        <div className="w-16 h-16 bg-[#2D7A76] rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg">
          {service.icon}
        </div>
        <h1 className="text-5xl font-bold mb-6">{service.title}</h1>
        <p className={`text-xl ${theme.textMuted} leading-relaxed mb-12 border-l-4 border-[#E5735D] pl-6`}>{service.longDesc}</p>
        
        <h3 className="text-2xl font-bold mb-6">Related Works</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {WORKS_DATA.filter(w => service.relatedWorks.includes(w.id)).map(work => (
            <div key={work.id} onClick={() => onWorkClick(work.id)} className={`rounded-2xl overflow-hidden shadow-sm border ${theme.borderColor} cursor-pointer group hover:shadow-md transition-all`}>
               <div className="h-48 overflow-hidden relative">
                 <img src={work.thumbnail} alt={work.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                 <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white font-bold text-sm bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">View Project</span>
                 </div>
               </div>
               <div className={`p-4 ${theme.cardBg}`}>
                 <h4 className="font-bold group-hover:text-[#E5735D] transition-colors">{work.title}</h4>
               </div>
            </div>
          ))}
          {service.relatedWorks.length === 0 && <p className="text-gray-400 italic">No specific case studies uploaded yet for this category.</p>}
        </div>
      </div>
    </div>
  );
};

const WorksView = ({ onWorkClick, theme, darkMode }) => (
  <div className="container mx-auto px-6 py-12 animate-fade-in">
    <h1 className="text-5xl font-bold mb-4 text-center">Selected Works</h1>
    <p className={`text-center ${theme.textMuted} mb-12`}>Click on any project to see the details.</p>
    <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
       {WORKS_DATA.map((work) => (
         <PortfolioCard key={work.id} {...work} img={work.thumbnail} theme={theme} darkMode={darkMode} onClick={() => onWorkClick(work.id)} />
       ))}
    </div>
  </div>
);

const NotesView = ({ onNoteClick, theme }) => (
  <div className="container mx-auto px-6 py-12 animate-fade-in text-center">
    <h1 className="text-4xl font-bold mb-6">Notes & Thoughts</h1>
    <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
       {NOTES_DATA.map(note => (
         <div key={note.id} onClick={() => onNoteClick(note.id)} className={`${theme.cardBg} p-8 rounded-3xl shadow-sm text-left hover:-translate-y-2 transition-transform duration-300 cursor-pointer group border ${theme.borderColor}`}>
           <span className="text-xs font-bold text-[#E5735D] uppercase tracking-wider">{note.category}</span>
           <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-[#2D7A76] transition-colors">{note.title}</h3>
           <p className={`${theme.textMuted} text-sm line-clamp-3`}>{note.content}</p>
           <button className="mt-4 text-sm font-bold underline">Read Full Article</button>
         </div>
       ))}
    </div>
  </div>
);

const NoteDetailView = ({ id, onBack, theme }) => {
  const note = NOTES_DATA.find(n => n.id === id);
  return (
    <div className="container mx-auto px-6 py-12 animate-fade-in max-w-3xl">
       <button onClick={onBack} className={`flex items-center ${theme.textMuted} hover:text-[#E5735D] mb-8 font-bold`}><ChevronLeft /> Back to Notes</button>
       <span className="text-sm font-bold text-[#E5735D] uppercase tracking-wider">{note.category}</span>
       <h1 className="text-4xl md:text-5xl font-bold mt-2 mb-8">{note.title}</h1>
       <div className={`prose prose-lg ${theme.textMuted} leading-loose`}>
          <p>{note.content}</p>
          <p className="mt-6">By Victor Peter</p>
       </div>
    </div>
  );
};

const ExperienceView = ({ theme, darkMode }) => (
  <div className="container mx-auto px-6 py-12 animate-fade-in">
    <div className="max-w-4xl mx-auto">
      <h1 className="text-5xl font-bold mb-4">Resume & Bio</h1>
      <p className={`text-xl ${theme.textMuted} mb-12`}>My professional journey, education, and what makes me tick.</p>
      
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 flex items-center"><Smile className="mr-3 text-[#2D7A76]" /> About Me</h2>
        <div className={`${theme.cardBg} p-8 rounded-3xl border ${theme.borderColor} shadow-sm leading-relaxed ${theme.textMuted}`}>
           <p className="mb-4">I’m a multidisciplinary creator and engineer based in Nigeria: a software engineer and web developer who paints, sketches, and builds interactive experiences. Over the past five years I’ve blended art and engineering into a single creative practice—designing concept art and characters, producing commercial graphic work, and building web apps and AI-adjacent prototypes that showcase those projects online.

My art is rooted in narrative and emotion. I create concept and character art in a cinematic anime style, with a focus on composition, lighting, and color to convey mood and story. I enjoy turning biblical and classical themes into original visual narratives (I’m currently developing Christian-themed anime concepts that combine symbolic powers and dramatic visual transformations). As a graphic designer I craft posters, banners, and typography-driven layouts that marry strong illustrations with clear messaging.

On the engineering side I build modern, maintainable front-end experiences and quick ML/AI pipelines for research and demos. My toolset spans React + Vite + Tailwind for fast, production-ready interfaces; Figma for UI/UX and prototyping (I’m using the free plan extensively); and Android Studio for mobile work. I bridge art and code by shipping portfolio sites, interactive showcases, and small tools that help artists and clients visualize concepts and brand systems.

Tools & workflows I rely on: Clip Studio Paint for character and line work, Adobe Creative Cloud & Affinity Suite for production-level design and compositing, and Canva for quick mobile mockups. For engineering and prototyping I use React, Vite, Tailwind, and simple Node/Express backends. I also run experiments with ML/AI tools and open-source research code (e.g., ColabFold / Uni-Fold style pipelines) to learn how models can accelerate creative workflows.

Teaching and sharing are important to me. I run online classes and workshops covering web development, UI/UX, and creative pipelines for artists transitioning into digital product design. I love mentoring creators who want to combine strong visual storytelling with pragmatic engineering.

When I’m not working you’ll usually find me watching anime (big fan of classical and modern styles), playing video games to study world design and character pacing, or sketching quick thumbnails and value studies. I bring curiosity, discipline, and a strong sense of visual narrative to every project—whether it’s a brand system, a character sheet, or a full portfolio site.

If you want bold concept art, a polished brand system, or a modern interface that highlights creative work, let’s talk. I build things that look cinematic, feel intentional, and ship reliably.</p>
           <p>Currently trying to bring 6 different world changing software ideas to life</p>
        </div>
      </section>

      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-8 flex items-center"><Layers className="mr-3 text-[#E5735D]" /> Work History</h2>
        <div className={`space-y-10 border-l-2 ${darkMode ? 'border-gray-800' : 'border-gray-100'} pl-8 ml-3`}>
           <ExperienceItem role="Graphic Designer , Social Media Manager" company="Favour & Gift Servicew" date="2024 - 2025" desc="Managed the process from start to finish" theme={theme} />
           <ExperienceItem role="Freelance Concept Artist" company="Artificial Core" date="2023 - 2024" desc="Hired Concept Assets for Game Production" theme={theme} />
        </div>
      </section>

      <section className="mb-16">
         <h2 className="text-2xl font-bold mb-8 flex items-center"><Coffee className="mr-3 text-gray-400" /> Hobbies & Interests</h2>
         <div className="flex flex-wrap gap-4">
            {["Anime", "Art", "Video Games", "Cooking", "Sketching", "Sci-Fi Movies"].map(hobby => (
              <span key={hobby} className={`px-6 py-3 ${theme.cardBg} rounded-full border ${theme.borderColor} shadow-sm ${theme.textMuted} font-medium hover:opacity-80 transition-colors cursor-default`}>
                {hobby}
              </span>
            ))}
         </div>
      </section>

      <section className="mb-16">
         <h2 className="text-2xl font-bold mb-8 flex items-center"><Cpu className="mr-3 text-[#2D7A76]" /> Tools & Software</h2>
         <div className={`${theme.cardBg} p-8 rounded-3xl border ${theme.borderColor}`}>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
               {TOOLS_LIST.map((tool, idx) => (
                 <ToolBadge key={idx} name={tool.name} level={tool.level} icon={tool.icon} theme={theme} />
               ))}
            </div>
         </div>
      </section>
    </div>
  </div>
);

const ContactModal = ({ onClose, darkMode }) => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();
    
    

    /* // --- EMAILJS INTEGRATION --- */
    
    // 1. Admin Notification Template ID (sent to you)
    const ADMIN_TEMPLATE_ID = 'template_ah759e9';
    // 2. User Confirmation Template ID (sent to them)
    const USER_AUTOREPLY_TEMPLATE_ID = 'template_tfoqkuk';
    
    const SERVICE_ID = 'service_u80nyc5';
    const PUBLIC_KEY = 'wb2fLmZnXjPhWX4AR';

    // First, send admin notification
    emailjs.sendForm(SERVICE_ID, ADMIN_TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
          console.log('Admin notification sent');
          
          // Second, send user auto-reply
          // You can reuse the form.current here as well, provided the template variables match
          return emailjs.sendForm(SERVICE_ID, USER_AUTOREPLY_TEMPLATE_ID, form.current, PUBLIC_KEY);
      })
      .then(() => {
          console.log('User auto-reply sent');
          alert("Message Sent Successfully!");
          onClose();
      })
      .catch((error) => {
          console.log(error.text);
          alert("Failed to send message. Please try again.");
      });
    
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm" onClick={onClose}>
       <div className={`${darkMode ? 'bg-[#1E1E1E]/90 text-white' : 'bg-white/80 text-gray-900'} backdrop-blur-xl border ${darkMode ? 'border-gray-700' : 'border-white/50'} p-8 rounded-3xl shadow-2xl w-full max-w-lg relative animate-scale-in`} onClick={e => e.stopPropagation()}>
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-[#E5735D]"><XCircle /></button>
          <h2 className="text-3xl font-bold mb-2">Say Hi! 👋</h2>
          <p className="text-gray-500 mb-8">Drop me a line and let's start a conversation.</p>
          <form ref={form} className="space-y-4" onSubmit={sendEmail}>
             <input name="user_name" required type="text" className={`w-full p-3 rounded-xl ${darkMode ? 'bg-black/30 border-gray-700' : 'bg-white/50 border-gray-200'} border outline-none`} placeholder="Your Name" />
             <input name="user_email" required type="email" className={`w-full p-3 rounded-xl ${darkMode ? 'bg-black/30 border-gray-700' : 'bg-white/50 border-gray-200'} border outline-none`} placeholder="Email Address" />
             <textarea name="message" required rows="4" className={`w-full p-3 rounded-xl ${darkMode ? 'bg-black/30 border-gray-700' : 'bg-white/50 border-gray-200'} border outline-none`} placeholder="Message"></textarea>
             <button type="submit" className="w-full bg-[#E5735D] text-white font-bold py-4 rounded-xl shadow-lg hover:bg-[#d0604c] transition-colors">Send Message</button>
          </form>
       </div>
    </div>
  );
};

const WorkDetailModal = ({ workId, onClose, darkMode }) => {
  const work = WORKS_DATA.find(w => w.id === workId);
  if (!work) return null;

  // --- DEVELOPER THEME LOGIC ---
  // Checks if the project is Web Development related
  const isDevProject = work.category === 'Web Development' || work.tools.includes('React') || work.tools.includes('Node.js');
  
  // Styles for standard design projects
  const standardStyles = {
    container: darkMode ? 'bg-[#121212] text-white' : 'bg-white text-gray-900',
    sidebar: darkMode ? 'bg-[#1E1E1E]' : 'bg-white',
    accent: 'text-[#E5735D]',
    toolBg: darkMode ? 'bg-black/30 text-gray-300' : 'bg-gray-100 text-gray-600',
    font: 'font-sans'
  };

  // Styles for Dev Projects (Terminal/IDE Look)
  const devStyles = {
    container: 'bg-[#0D1117] text-[#C9D1D9]', // GitHub Dark Dim
    sidebar: 'bg-[#161B22]',
    accent: 'text-[#58A6FF]', // Blue accent
    toolBg: 'bg-[#21262D] text-[#7EE787] border border-[#30363D]', // Green text
    font: 'font-mono'
  };

  const styles = isDevProject ? devStyles : standardStyles;

  // Function to determine grid span based on index and total items
  // This creates a "bento" style grid similar to the uploaded image reference
  const getGridClass = (index, total) => {
    if (total === 1) return "col-span-1 md:col-span-2 row-span-2 h-96";
    if (total === 2) return "col-span-1 h-64";
    if (total === 3 && index === 0) return "col-span-1 md:col-span-2 h-80";
    if (total === 3 && index > 0) return "col-span-1 h-64";
    // Default for more items
    if (index % 3 === 0) return "col-span-1 md:col-span-2 h-80";
    return "col-span-1 h-64";
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" onClick={onClose}>
       <div className={`relative w-full max-w-6xl h-[90vh] md:h-[85vh] ${styles.container} ${styles.font} rounded-[2rem] md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row animate-scale-in`} onClick={e => e.stopPropagation()}>
          <button onClick={onClose} className="absolute top-6 right-6 z-50 bg-black/40 hover:bg-black/60 text-white p-2 rounded-full backdrop-blur-sm transition-colors"><X size={24} /></button>
          
          {/* LEFT SIDE: SMART GRID GALLERY - MODIFIED FOR MOBILE VISIBILITY */}
          <div className="w-full md:w-2/3 flex-1 md:h-full bg-black/10 overflow-y-auto custom-scrollbar">
             {/* On mobile (default), use simple stack with auto height. On md+, use grid. */}
             <div className="flex flex-col md:grid md:grid-cols-2 gap-4 p-4">
                {work.gallery && work.gallery.length > 0 ? (
                  work.gallery.map((media, index) => (
                    // Mobile: w-full h-auto (natural height), Desktop: apply grid classes
                    <div key={index} className={`relative w-full rounded-xl overflow-hidden md:${getGridClass(index, work.gallery.length)}`}>
                      {media.type === 'video' ? (
                         <video controls className="w-full h-full object-cover" poster={work.thumbnail}>
                           <source src={media.url} type="video/mp4" />
                           Your browser does not support the video tag.
                         </video>
                      ) : (
                         <img src={media.url} alt={`${work.title} shot ${index + 1}`} className="w-full h-auto md:h-full object-cover hover:scale-105 transition-transform duration-500" />
                      )}
                    </div>
                  ))
                ) : (
                  <img src={work.thumbnail} alt={work.title} className="w-full h-auto md:h-full object-cover" />
                )}
             </div>
             
             {work.client && (
               <div className="absolute bottom-8 left-8 bg-black/40 backdrop-blur-md border border-white/20 px-6 py-3 rounded-2xl text-white flex items-center space-x-2 shadow-lg pointer-events-none">
                  <User size={18} />
                  <span className="font-bold text-sm tracking-wide">Client Work</span>
               </div>
             )}
          </div>

          {/* RIGHT SIDE: DETAILS */}
          <div className={`w-full md:w-1/3 h-auto md:h-full p-8 md:p-12 overflow-y-auto ${styles.sidebar}`}>
             <span className={`text-xs font-bold uppercase tracking-wider ${styles.accent}`}>
               {isDevProject ? '>_ ' + work.category : work.category}
             </span>
             <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-8 leading-tight">{work.title}</h2>
             <div className="space-y-8">
               <div>
                 <h4 className={`font-bold mb-3 flex items-center ${isDevProject ? 'text-[#FFA657]' : ''}`}>
                   {isDevProject ? <Terminal size={18} className="mr-2"/> : <Cpu size={18} className="mr-2 text-[#2D7A76]" />} 
                   Tools Used
                 </h4>
                 <div className="flex flex-wrap gap-2">
                   {work.tools.map(tool => (
                     <span key={tool} className={`px-3 py-1 ${styles.toolBg} rounded-lg text-xs font-bold`}>{tool}</span>
                   ))}
                 </div>
               </div>
               <div>
                 <h4 className={`font-bold mb-3 flex items-center ${isDevProject ? 'text-[#D2A8FF]' : ''}`}>
                   {isDevProject ? <Code size={18} className="mr-2"/> : <Layers size={18} className="mr-2 text-[#E5735D]" />} 
                   Process
                 </h4>
                 <p className={`${darkMode || isDevProject ? 'text-gray-400' : 'text-gray-500'} text-sm leading-relaxed`}>{work.process}</p>
               </div>
               <div>
                 <h4 className={`font-bold mb-3 flex items-center ${isDevProject ? 'text-[#79C0FF]' : ''}`}>
                   <ImageIcon size={18} className={`mr-2 ${isDevProject ? '' : 'text-[#FCCB5E]'}`} /> 
                   Project Details
                 </h4>
                 <p className={`${darkMode || isDevProject ? 'text-gray-400' : 'text-gray-500'} text-sm leading-relaxed`}>
                   Here you can describe the project in depth. This area expands as needed for more text.
                 </p>
               </div>
             </div>
          </div>
       </div>
    </div>
  );
};

const SocialButton = ({ icon, color, href }) => (
  <a href={href} className={`w-10 h-10 rounded-full flex items-center justify-center transition-all transform hover:scale-110 hover:shadow-md ${color}`}>{icon}</a>
);

const ExperienceItem = ({ role, company, date, desc, theme }) => (
  <div className="relative">
    <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full border-4 border-white bg-[#FCCB5E] shadow-sm"></div>
    <h3 className="text-xl font-bold">{role}</h3>
    <div className="text-sm font-bold text-[#2D7A76] mb-2">{company} • {date}</div>
    <p className={theme.textMuted}>{desc}</p>
  </div>
);

const ToolBadge = ({ name, level, icon, theme }) => (
  <div className={`flex flex-col items-center p-4 ${theme.cardBg} rounded-2xl border ${theme.borderColor} shadow-sm text-center hover:-translate-y-1 transition-transform`}>
    <div className="mb-2 text-[#2D7A76]">{icon}</div>
    <div className="font-bold mb-1">{name}</div>
    <div className="text-xs text-gray-400 uppercase tracking-wide">{level}</div>
  </div>
);

const PortfolioCard = ({ category, title, color, img, thumbnail, dark, theme, darkMode, onClick }) => (
  <div onClick={onClick} className={`rounded-3xl overflow-hidden shadow-sm group hover:shadow-xl transition-all duration-300 cursor-pointer ${darkMode ? 'bg-[#1E1E1E] border border-gray-800' : color} min-h-[300px] relative transform hover:-translate-y-2`}>
     <div className="p-8 relative z-10">
       <span className={`text-xs font-bold uppercase tracking-wider ${dark || darkMode ? 'text-white/60' : 'text-black/40'}`}>{category}</span>
       <h3 className={`text-2xl font-bold mt-2 ${dark || darkMode ? 'text-white' : 'text-white'}`}>{title}</h3>
     </div>
     <div className="absolute bottom-0 right-0 w-4/5 h-3/5 transform group-hover:scale-105 transition-transform duration-500">
        
     </div>
     <div className="absolute bottom-0 right-0 w-4/5 h-3/5 transform group-hover:scale-105 transition-transform duration-500">
        <img src={thumbnail || img} alt={title} className="w-full h-full object-cover rounded-tl-2xl shadow-lg" />
     </div>
     <div className="absolute bottom-0 right-0 w-4/5 h-3/5 transform group-hover:scale-105 transition-transform duration-500">
        <img src={img} alt={title} className="w-full h-full object-cover rounded-tl-2xl shadow-lg" />
     </div>
     
     {/* RESTORED BOUNCY ARROW BUTTON */}
     <div className="absolute bottom-6 left-6 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
        <ArrowUpRight size={18} className="text-black" />
     </div>
  </div>
);

const TestimonialCard = ({ name, role, image, text, theme }) => (
  <div className={`flex-1 ${theme.bg} p-8 rounded-2xl relative border ${theme.borderColor} shadow-sm w-[350px] flex-shrink-0 transform transition-transform duration-300 hover:scale-105 hover:z-10`}>
     <div className="flex items-center mb-6">
        <img src={image} alt={name} className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-white shadow-sm" />
        <div>
          <h4 className={`font-bold ${theme.text}`}>{name}</h4>
          <p className="text-xs text-gray-400 uppercase tracking-wide">{role}</p>
        </div>
     </div>
     <p className={`${theme.textMuted} text-sm italic`}>
       "{text}"
     </p>
  </div>
);

export default App;