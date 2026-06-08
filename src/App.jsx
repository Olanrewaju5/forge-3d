import { useState, useEffect, useCallback } from "react";
import { Calligraph } from "calligraph";

const MODULES = [
  {
    id: 1,
    code: "M01",
    title: "Concept Development",
    tag: "Foundation",
    tagColor: "#F5A623",
    duration: "~3 hrs",
    difficulty: "Beginner",
    description: "Create strong 2D references for the entire character pipeline. Learn to generate core ideas, refine into a clean production-ready concept, split the character into parts, and prepare additional views for accurate 3D generation.",
    highlight: "This stage saves time on every step that follows and gives a clear visual foundation for the full workflow.",
    tools: [
      { name: "ChatGPT / GPT-4o", url: "https://chat.openai.com", desc: "AI image generation for concept art" },
      { name: "Nano Banana Pro", url: "https://nano-banana.com", desc: "Character consistency across views" },
      { name: "3D AI Studio", url: "https://www.3daistudio.com/Tools/CharacterSheetGenerator", desc: "Character sheet generator" },
      { name: "Scenario.gg", url: "https://www.scenario.gg", desc: "ControlNet pose-consistent turnarounds" },
    ],
    videos: [
      { title: "AI Character Turnaround Sheet Guide", channel: "Apatero Blog", url: "https://apatero.com/blog/ai-character-turnaround-sheet-generation-guide-2026" },
      { title: "Generate Character Turnarounds with AI", channel: "Scenario.gg", url: "https://www.scenario.gg" },
      { title: "AI Concept Art for 3D Artists", channel: "Various", url: "https://www.youtube.com/results?search_query=AI+concept+art+character+turnaround+sheet" },
    ],
    docs: [
      { title: "Kalon AI — Character Sheet Prompts", url: "https://kalon.ai" },
      { title: "Awesome Nano Banana Pro Prompts", url: "https://github.com/ZeroLu/awesome-nanobanana-pro" },
    ],
    outcome: "A complete set of clean 2D references ready for 3D generation.",
    assignments: [
      "Generate a front, side, and back view of an original character using an AI image tool",
      "Write 3 different prompt variations and document which produced the cleanest orthographic result",
      "Split your character into at least 3 labeled parts (body, clothing, accessories) and save as separate reference images",
    ],
  },
  {
    id: 2,
    code: "M02",
    title: "3D Model Generation",
    tag: "AI Pipeline",
    tagColor: "#EF6C6C",
    duration: "~4 hrs",
    difficulty: "Beginner",
    description: "Turn your 2D references into initial 3D meshes using AI generation tools. Learn to choose the right generator, evaluate results, regenerate weak outputs, and bring selected meshes into Blender for further work.",
    highlight: "The goal is to get a usable base model and separate generated parts that are ready for cleanup and sculpting.",
    tools: [
      { name: "Tripo AI", url: "https://www.tripo3d.ai", desc: "300 free credits/mo, fastest output, Blender plugin" },
      { name: "Meshy", url: "https://www.meshy.ai", desc: "100 free credits/mo, full PBR maps, 500+ styles" },
      { name: "Hunyuan3D", url: "https://hy-3d.net", desc: "Free open-source, self-hosted, production PBR" },
      { name: "TripoSR", url: "https://github.com/VAST-AI-Research/TripoSR", desc: "MIT license, sub-second, local GPU" },
      { name: "Blender", url: "https://www.blender.org", desc: "Free, full 3D pipeline" },
    ],
    videos: [
      { title: "Tripo AI + Blender Plugin Tutorial", channel: "Tripo Official", url: "https://www.tripo3d.ai" },
      { title: "Easiest 3D Asset Workflow with Meshy-5 AI", channel: "Meshy", url: "https://www.meshy.ai" },
      { title: "Clean Up AI 3D Models in Blender 2025", channel: "YouTube", url: "https://www.youtube.com/results?search_query=clean+up+AI+3D+models+blender+2025" },
    ],
    docs: [
      { title: "Meshy Blender Plugin Docs", url: "https://docs.meshy.ai/en/blender-plugin/introduction" },
      { title: "Tripo AI — Practical Blender Import Guide", url: "https://www.tripo3d.ai" },
      { title: "AI 3D Tool Comparison 2025", url: "https://skywork.ai/blog/tripo-ai-review-2025-2/" },
    ],
    outcome: "A raw 3D base model and generated character parts ready for refinement.",
    assignments: [
      "Generate 3 versions of your character using at least 2 different AI tools and compare the topology quality",
      "Import your best result into Blender and document any immediate mesh issues (holes, inverted normals, chaotic topology)",
      "Write a 1-paragraph evaluation of each AI tool used: speed, quality, free tier limits",
    ],
  },
  {
    id: 3,
    code: "M03",
    title: "Sculpting",
    tag: "Blender",
    tagColor: "#FF8C42",
    duration: "~6 hrs",
    difficulty: "Intermediate",
    description: "Clean up the generated geometry and reshape the character into a stronger final form. Correct major artifacts, improve silhouette and anatomy, align the model into a proper pose, and prepare separate parts for assembly.",
    highlight: "This is where the AI result starts becoming an intentional character instead of just a generated mesh.",
    tools: [
      { name: "Blender Sculpt Mode", url: "https://www.blender.org", desc: "Dyntopo, Remesh, Multiresolution" },
    ],
    videos: [
      { title: "Sculpting for Complete Beginners", channel: "Grant Abbitt", url: "https://www.youtube.com/@grabbitt" },
      { title: "Easy Character Sculpting in Blender", channel: "Grant Abbitt", url: "https://www.youtube.com/@grabbitt" },
      { title: "Full Blender Sculpting Course", channel: "CG Boost (Zach Reinhardt)", url: "https://www.youtube.com/results?search_query=blender+sculpting+beginners+full+course" },
    ],
    docs: [
      { title: "Blender Sculpt Mode Manual", url: "https://docs.blender.org/manual/en/latest/sculpt_paint/sculpting/introduction.html" },
      { title: "How to Create Clean Meshes — Tripo AI", url: "https://www.tripo3d.ai" },
    ],
    outcome: "A cleaned and sculpted high-poly character with improved anatomy and readable silhouette.",
    assignments: [
      "Correct at least 5 major mesh artifacts from your AI-generated base (inverted normals, disconnected geometry, rough edges)",
      "Improve the silhouette of the character so it reads clearly from 4 cardinal angles — screenshot each",
      "Pose the character in an A-pose or T-pose suitable for rigging",
    ],
  },
  {
    id: 4,
    code: "M04",
    title: "Retopology & Optimization",
    tag: "Blender",
    tagColor: "#FF8C42",
    duration: "~8 hrs",
    difficulty: "Intermediate",
    description: "Convert the sculpted high-poly result into a cleaner, lighter low-poly mesh suitable for games and animation. Learn AI-assisted retopology, optimize mesh density, align low and high versions, and manually fix important topology issues.",
    highlight: "Special attention is given to silhouette preservation, deformation areas, and production-friendly geometry.",
    tools: [
      { name: "Blender — Poly Build / F2", url: "https://www.blender.org", desc: "Manual retopology tools" },
      { name: "RetopoFlow v3 (free)", url: "https://github.com/CGCookie/retopoflow", desc: "Sketch-based retopo — GPL-3.0" },
      { name: "Instant Meshes", url: "https://github.com/wjakob/instant-meshes", desc: "Free open-source auto-retopo" },
    ],
    videos: [
      { title: "Retopology for Beginners in Blender", channel: "FlippedNormals", url: "https://www.youtube.com/@FlippedNormals" },
      { title: "Blender Retopology Techniques", channel: "Jayanam", url: "https://www.youtube.com/@jayanam" },
      { title: "RetopoFlow Workflow Guide", channel: "CG Cookie", url: "https://cgcookie.com" },
    ],
    docs: [
      { title: "RebusFarm — Retopology Guide", url: "https://rebusfarm.net/blog/how-to-use-mixamo-with-blender-full-beginner-guide" },
      { title: "Polycount Retopology Wiki", url: "https://polycount.com/wiki/Retopology" },
    ],
    outcome: "An optimized low-poly mesh that matches the sculpt and is ready for UVs, baking, texturing, and rigging.",
    assignments: [
      "Retopologize the head/face of your character with clean edge loops around the eyes and mouth",
      "Achieve a game-ready polygon budget: under 15,000 tris for the full character",
      "Overlay your low-poly onto the high-poly and screenshot — they should match silhouette within 5%",
    ],
  },
  {
    id: 5,
    code: "M05",
    title: "UV Unwrapping",
    tag: "Blender",
    tagColor: "#FF8C42",
    duration: "~4 hrs",
    difficulty: "Intermediate",
    description: "Prepare the low-poly model for texturing by creating clean UVs. Learn what UVs are, when automatic unwrapping works, how to detect mistakes, and how to manually fix seams, islands, and material organization inside Blender.",
    highlight: "This module makes the model technically ready for baking and texture painting.",
    tools: [
      { name: "Blender UV Editor", url: "https://www.blender.org", desc: "Built-in UV tools, Smart UV, manual seams" },
    ],
    videos: [
      { title: "Ultimate UV Unwrapping Guide", channel: "CG Cookie", url: "https://cgcookie.com" },
      { title: "UV Unwrapping for Beginners", channel: "Grant Abbitt", url: "https://www.youtube.com/@grabbitt" },
      { title: "Blender UV Mapping Tutorial", channel: "Various", url: "https://www.youtube.com/results?search_query=blender+uv+unwrapping+character+tutorial" },
    ],
    docs: [
      { title: "Blender Manual — Seams", url: "https://docs.blender.org/manual/en/latest/modeling/meshes/editing/mesh/uv/seams.html" },
      { title: "Blender Studio UV Unwrapping Guide", url: "https://studio.blender.org" },
      { title: "Artisticrender — Definitive UV Tutorial", url: "https://artisticrender.com/the-complete-guide-to-blender-uvs" },
    ],
    outcome: "A properly unwrapped model with usable UVs and organized materials.",
    assignments: [
      "Unwrap your full character model with no overlapping UVs (check with the Overlap Add-on)",
      "Demonstrate the difference between Smart UV Project and manual seam-based unwrapping on the same mesh",
      "Apply a UV grid test texture and screenshot — no visible stretching on major surfaces",
    ],
  },
  {
    id: 6,
    code: "M06",
    title: "Texture Baking",
    tag: "Baking",
    tagColor: "#A78BFA",
    duration: "~5 hrs",
    difficulty: "Intermediate",
    description: "Transfer high-poly detail onto the optimized low-poly mesh. Learn the logic of baking, how normal maps and other texture maps are generated, and how to use both automated and manual baking workflows in Blender and Marmoset.",
    highlight: "Covers normal, AO, curvature, and ID map baking for production-ready results.",
    tools: [
      { name: "Blender — Cycles Bake", url: "https://www.blender.org", desc: "Free built-in baking pipeline" },
      { name: "Marmoset Toolbag (trial)", url: "https://marmoset.co/toolbag/", desc: "Industry-standard bake tool, free trial" },
    ],
    videos: [
      { title: "Texture Baking for Beginners", channel: "Various", url: "https://www.youtube.com/results?search_query=blender+texture+baking+normal+map+beginners" },
      { title: "Marmoset Toolbag Baking Guide", channel: "Marmoset", url: "https://marmoset.co/toolbag/" },
      { title: "Normal Map Baking — All You Need to Know", channel: "FlippedNormals", url: "https://www.youtube.com/@FlippedNormals" },
    ],
    docs: [
      { title: "Marmoset — Toolbag Baking Tutorial", url: "https://docs.marmoset.co/toolbag/baking-tutorial/" },
      { title: "Polycount — Baking Troubleshooting", url: "https://polycount.com/discussion/107196/understanding-averaged-normals-and-ray-projection" },
      { title: "Tarmunds — How to Get a Clean Bake", url: "https://tarmunds.com" },
    ],
    outcome: "A baked low-poly model with essential texture maps ready for texturing.",
    assignments: [
      "Bake a normal map, AO map, and curvature map from your high-poly to low-poly in Blender",
      "Identify and fix one baking artifact (seam line, dark splotch, or waviness) and document the fix",
      "Compare a Blender bake vs Marmoset bake of the same mesh — screenshot both",
    ],
  },
  {
    id: 7,
    code: "M07",
    title: "Painting + Texturing",
    tag: "PBR",
    tagColor: "#34C759",
    duration: "~8 hrs",
    difficulty: "Intermediate",
    description: "Build the final surface look of the character using AI-assisted and manual texturing workflows. Create and refine base color, adjust materials, paint corrections by hand, and build core PBR maps including roughness, metallic, and emission.",
    highlight: "This is where the model gets its final visual identity and starts looking portfolio-ready.",
    tools: [
      { name: "Blender Texture Paint", url: "https://www.blender.org", desc: "Built-in PBR texture painting" },
      { name: "Quixel Mixer (free)", url: "https://quixel.com/mixer", desc: "Free, Megascans library" },
      { name: "ArmorPaint (open-source)", url: "https://armorpaint.org", desc: "Free Substance Painter alternative" },
      { name: "Krita (free)", url: "https://krita.org", desc: "Free hand-painting and corrections" },
      { name: "Meshy Retexture", url: "https://www.meshy.ai", desc: "AI-assisted texture generation" },
    ],
    videos: [
      { title: "Fundamentals of Texturing in Blender", channel: "CG Cookie", url: "https://cgcookie.com" },
      { title: "Blender PBR Texture Painting", channel: "Jayanam", url: "https://www.youtube.com/@jayanam" },
      { title: "Quixel Mixer Full Tutorial", channel: "Gamefromscratch", url: "https://www.youtube.com/@gamefromscratch" },
    ],
    docs: [
      { title: "How to Use PBR Textures in Blender", channel: "cgbookcase.com", url: "https://www.cgbookcase.com" },
      { title: "BlenderNation — PBR Roughness Painting", url: "https://www.blendernation.com/2021/07/18/blender-pbr-texture-painting-roughness/" },
      { title: "TextureCan — Free PBR Textures", url: "https://www.texturecan.com" },
    ],
    outcome: "A fully textured character with production-ready PBR materials.",
    assignments: [
      "Create a complete PBR material set for one major part of your character (base color, roughness, metallic, normal)",
      "Paint at least one area of hand-painted detail (worn edges, dirt, stylized shading)",
      "Render a final beauty shot in Blender Cycles or EEVEE showing all texture maps active",
    ],
  },
  {
    id: 8,
    code: "M08",
    title: "Rigging + Animation",
    tag: "Animation",
    tagColor: "#5E9FFF",
    duration: "~6 hrs",
    difficulty: "Intermediate",
    description: "Prepare the character for movement by building or importing a skeleton and fixing deformation weights. Compare auto-rig solutions, correct the most important weight-painting areas, and do a simple animation pass to test the character in motion.",
    highlight: "Includes a simple walk cycle or pose test to confirm the rig works for game and cinematic use.",
    tools: [
      { name: "Blender Rigify", url: "https://www.blender.org", desc: "Free built-in auto-rig system" },
      { name: "Mixamo (free)", url: "https://www.mixamo.com", desc: "Free auto-rig + motion capture library" },
      { name: "Unreal Engine 5", url: "https://www.unrealengine.com", desc: "Advanced retargeting" },
    ],
    videos: [
      { title: "Rigging for Beginners — Blender Tutorial", channel: "Joey Carlino", url: "https://www.youtube.com/@JoeyCarlino" },
      { title: "Blender Rigify Basics (Blender 4.0+)", channel: "CGDive", url: "https://www.youtube.com/@CGDive" },
      { title: "Blender + Mixamo Complete Workflow", channel: "CGDive", url: "https://www.classcentral.com/course/youtube-blender-mixamo-513884" },
    ],
    docs: [
      { title: "CGDive — Complete Rigging Learning Path", url: "https://cgdive.com/cgdive-learn-rigging-in-blender-path/" },
      { title: "RebusFarm — Mixamo Blender Guide", url: "https://rebusfarm.net/blog/how-to-use-mixamo-with-blender-full-beginner-guide" },
      { title: "3D Blendered — Best Rigging Resources", url: "https://www.3dblendered.com/learning-blender/best-rigging-resources-for-blender/" },
    ],
    outcome: "A rigged and animation-ready character with clean deformations.",
    assignments: [
      "Rig your character using Rigify OR Mixamo auto-rig, and attach the skeleton with automatic weights",
      "Paint weights on at least 3 problem areas (shoulders, knees, wrists) to eliminate deformation artifacts",
      "Apply a Mixamo animation (walk or idle) to your character and record a 5-second preview",
    ],
  },
  {
    id: 9,
    code: "M09",
    title: "Export to Game Engine",
    tag: "Game-Ready",
    tagColor: "#FF6EB4",
    duration: "~3 hrs",
    difficulty: "Beginner",
    description: "Finalize the character for real-time use and presentation. Learn how to export properly, prepare textures and maps for engines, and bring the character into Unity and Unreal Engine 5. The final result is a game-ready asset previewed in a real engine environment.",
    highlight: "The full pipeline culminates here — a character that exists in a real game engine, ready to play.",
    tools: [
      { name: "Unity (free)", url: "https://unity.com", desc: "Free tier, Universal Render Pipeline" },
      { name: "Unreal Engine 5 (free)", url: "https://www.unrealengine.com", desc: "Free, Lumen + Nanite ready" },
      { name: "Blender FBX/glTF Export", url: "https://www.blender.org", desc: "Built-in export pipeline" },
    ],
    videos: [
      { title: "Export from Blender to Unreal Engine 5", channel: "Immersive Limit", url: "https://www.youtube.com/results?search_query=blender+to+unreal+engine+5+character+export" },
      { title: "Import Models from Blender to Unity", channel: "GameDev Academy", url: "https://www.youtube.com/results?search_query=blender+to+unity+character+import+tutorial" },
      { title: "How to Import FBX in Unreal Engine 5", channel: "Epic Games", url: "https://www.unrealengine.com" },
    ],
    docs: [
      { title: "Blender to UE5 — Definitive Settings", url: "https://www.youtube.com/results?search_query=blender+export+unreal+engine+5+settings" },
      { title: "Unity Import Guide (GameDev Academy)", url: "https://gamedevacademy.org" },
      { title: "Ready Player Me — Mixamo/UE Fix", url: "https://docs.readyplayer.me" },
    ],
    outcome: "A game-ready character successfully imported into Unity and Unreal Engine 5.",
    assignments: [
      "Export your character as FBX from Blender with correct scale (0.01) and all transforms applied",
      "Import the character into BOTH Unity and Unreal Engine 5, screenshot the result in each viewport",
      "Final deliverable: a 30-second screen capture of your completed character in a game engine environment",
    ],
  },
];

const COMMUNITY = [
  { name: "Blender Artists Forum", url: "https://blenderartists.org", desc: "Largest Blender community — WIP threads & critique", icon: "🎨" },
  { name: "Polycount Forum + Discord", url: "https://discord.com/invite/polycount-92126158891552768", desc: "Premier game-art forum since 1998, ~6,800 Discord members", icon: "⚔️" },
  { name: "ArtStation", url: "https://www.artstation.com", desc: "Portfolio platform — showcase finished work, network with pros", icon: "🖼️" },
  { name: "r/blender", url: "https://www.reddit.com/r/blender", desc: "Active Reddit community for quick feedback and discovery", icon: "🟠" },
  { name: "r/3Dmodeling", url: "https://www.reddit.com/r/3Dmodeling", desc: "General 3D modeling community, WIP sharing welcome", icon: "🔺" },
  { name: "Blender Discord", url: "https://discord.gg/blender", desc: "Real-time help, critique, and collaboration", icon: "💬" },
];

const LEARNING_PATHS = [
  { name: "Blender Guru (Andrew Price)", url: "https://www.blenderguru.com", level: "Beginner", desc: "The Donut series — best first tutorial for absolute beginners" },
  { name: "Grant Abbitt", url: "https://www.youtube.com/@grabbitt", level: "Beginner+", desc: "'Get Good at Blender' series — game-art oriented, character focused" },
  { name: "Joey Carlino", url: "https://www.youtube.com/@JoeyCarlino", level: "Beginner+", desc: "Modern, approachable character modeling + rigging from scratch" },
  { name: "CGDive", url: "https://www.youtube.com/@CGDive", level: "Intermediate", desc: "Rigging specialist — Rigify, Mixamo, weight painting deep dives" },
  { name: "CG Cookie (free tier)", url: "https://cgcookie.com", level: "All levels", desc: "Structured Blender Basics course + Learning Flow path (Blender 4.5 LTS)" },
  { name: "FlippedNormals", url: "https://www.youtube.com/@FlippedNormals", level: "Intermediate", desc: "Game-art and VFX focused — retopo, baking, texturing" },
];

// ─── Design tokens ────────────────────────────────────────────────────────────
const G = {
  bg: "#06070d",
  glass1: "rgba(255,255,255,0.03)",
  glass2: "rgba(255,255,255,0.055)",
  glass3: "rgba(255,255,255,0.09)",
  glassHover: "rgba(255,255,255,0.075)",
  border: "rgba(255,255,255,0.09)",
  borderBright: "rgba(255,255,255,0.16)",
  borderAccent: "rgba(245,166,35,0.35)",
  text1: "rgba(255,255,255,0.92)",
  text2: "rgba(255,255,255,0.55)",
  text3: "rgba(255,255,255,0.30)",
  accent: "#F5A623",
  accentDim: "rgba(245,166,35,0.18)",
  accentBorder: "rgba(245,166,35,0.30)",
  green: "#30D158",
  greenDim: "rgba(48,209,88,0.14)",
  greenBorder: "rgba(48,209,88,0.25)",
  blue: "#5E9FFF",
  blur: "blur(28px) saturate(180%)",
  blurLight: "blur(16px) saturate(160%)",
  radius: "16px",
  radiusSm: "10px",
  radiusXs: "7px",
  shadow: "0 2px 32px rgba(0,0,0,0.45), 0 1px 0 rgba(255,255,255,0.04) inset",
  shadowCard: "0 1px 24px rgba(0,0,0,0.35)",
};

// ─── Glass panel component ────────────────────────────────────────────────────
function Glass({ children, style, hover = false, ...rest }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      onMouseEnter={hover ? () => setHovered(true) : undefined}
      onMouseLeave={hover ? () => setHovered(false) : undefined}
      style={{
        background: hovered ? G.glassHover : G.glass2,
        backdropFilter: G.blur,
        WebkitBackdropFilter: G.blur,
        border: `1px solid ${hovered ? G.borderBright : G.border}`,
        borderRadius: G.radius,
        boxShadow: G.shadowCard,
        transition: "background 0.2s ease, border-color 0.2s ease, transform 0.2s ease",
        transform: hovered ? "translateY(-2px)" : "none",
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}

// ─── Progress ring ─────────────────────────────────────────────────────────────
function ProgressRing({ percent, size = 44, stroke = 2.5, color }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  const ringColor = color || (percent === 100 ? G.green : G.accent);
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={ringColor} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.7s cubic-bezier(0.34,1.56,0.64,1), stroke 0.4s ease" }}
      />
    </svg>
  );
}

// ─── Pill badge ───────────────────────────────────────────────────────────────
function Pill({ children, color = G.accent, style }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: "3px 10px", borderRadius: 20,
      fontSize: 11, fontWeight: 500, letterSpacing: 0.3,
      background: `${color}1a`,
      color: color,
      border: `1px solid ${color}30`,
      fontFamily: "inherit",
      ...style,
    }}>
      {children}
    </span>
  );
}

// ─── Nav label ────────────────────────────────────────────────────────────────
function Label({ children, style }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 600, letterSpacing: 1.2, textTransform: "uppercase",
      color: G.text3, fontFamily: "inherit", ...style,
    }}>
      {children}
    </span>
  );
}

// ─── Background orbs ──────────────────────────────────────────────────────────
function BackgroundOrbs() {
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
      <div style={{
        position: "absolute", top: "-20%", right: "5%",
        width: 600, height: 600,
        background: "radial-gradient(ellipse, rgba(245,166,35,0.055) 0%, transparent 65%)",
        filter: "blur(1px)",
      }} />
      <div style={{
        position: "absolute", bottom: "10%", left: "-10%",
        width: 500, height: 500,
        background: "radial-gradient(ellipse, rgba(94,159,255,0.04) 0%, transparent 65%)",
      }} />
      <div style={{
        position: "absolute", top: "40%", right: "30%",
        width: 300, height: 300,
        background: "radial-gradient(ellipse, rgba(167,139,250,0.035) 0%, transparent 65%)",
      }} />
    </div>
  );
}

// ─── Main LMS component ───────────────────────────────────────────────────────
export default function LMS() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [activeModule, setActiveModule] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [progress, setProgress] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("forge3d_progress_v3");
      if (saved) setProgress(JSON.parse(saved));
    } catch {}
  }, []);

  const saveProgress = useCallback((newProgress) => {
    setProgress(newProgress);
    try { localStorage.setItem("forge3d_progress_v3", JSON.stringify(newProgress)); } catch {}
  }, []);

  const getModuleProgress = (moduleId) => {
    const p = progress[moduleId] || {};
    const mod = MODULES.find(m => m.id === moduleId);
    if (!mod) return 0;
    const total = mod.assignments.length;
    const done = mod.assignments.filter((_, i) => p[`a_${i}`]).length;
    if (p.completed) return 100;
    return total > 0 ? Math.round((done / total) * 85) : 0;
  };

  const totalProgress = Math.round(
    MODULES.reduce((sum, m) => sum + getModuleProgress(m.id), 0) / MODULES.length
  );
  const completedModules = MODULES.filter(m => getModuleProgress(m.id) === 100).length;

  const openModule = (mod) => {
    setActiveModule(mod);
    setActiveSection("module");
    setActiveTab("overview");
  };

  const SIDEBAR_W = sidebarOpen ? 264 : 64;

  return (
    <div style={{
      display: "flex", height: "100vh",
      background: G.bg,
      fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif",
      color: G.text1,
      overflow: "hidden",
      position: "relative",
    }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.12); border-radius: 2px; }
        a { text-decoration: none; }
        button { cursor: pointer; border: none; background: none; color: inherit; font-family: inherit; }
        .glass-hover { transition: background 0.18s ease, border-color 0.18s ease, transform 0.18s ease; }
        .glass-hover:hover { background: rgba(255,255,255,0.075) !important; border-color: rgba(255,255,255,0.16) !important; transform: translateY(-1px); }
        .nav-active { background: rgba(245,166,35,0.10) !important; border-color: rgba(245,166,35,0.25) !important; }
        .tab-active { background: rgba(245,166,35,0.12) !important; color: #F5A623 !important; }
        .resource-row:hover { background: rgba(255,255,255,0.06) !important; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
        .fade-up { animation: fadeUp 0.4s cubic-bezier(0.16,1,0.3,1) both; }
      `}</style>

      <BackgroundOrbs />

      {/* ── Sidebar ──────────────────────────────────────────────────────────── */}
      <aside style={{
        width: SIDEBAR_W, minWidth: SIDEBAR_W,
        background: "rgba(255,255,255,0.025)",
        backdropFilter: G.blur,
        WebkitBackdropFilter: G.blur,
        borderRight: `1px solid ${G.border}`,
        display: "flex", flexDirection: "column",
        zIndex: 10,
        transition: "width 0.3s cubic-bezier(0.16,1,0.3,1), min-width 0.3s cubic-bezier(0.16,1,0.3,1)",
        overflow: "hidden",
        position: "relative",
      }}>
        {/* Logo */}
        <div style={{
          padding: sidebarOpen ? "22px 20px 18px" : "22px 16px 18px",
          borderBottom: `1px solid ${G.border}`,
          display: "flex", alignItems: "center",
          gap: sidebarOpen ? 12 : 0,
          justifyContent: sidebarOpen ? "flex-start" : "center",
        }}>
          <div style={{
            width: 34, height: 34, minWidth: 34,
            background: "linear-gradient(135deg, rgba(245,166,35,0.9), rgba(255,80,80,0.75))",
            backdropFilter: "blur(8px)",
            borderRadius: 10,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 17,
            boxShadow: "0 4px 16px rgba(245,166,35,0.25)",
            border: "1px solid rgba(245,166,35,0.3)",
          }}>⚡</div>
          {sidebarOpen && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1.5, color: G.text1, lineHeight: 1 }}>
                FORGE 3D
              </div>
              <div style={{ fontSize: 9.5, fontWeight: 500, letterSpacing: 1.2, color: G.text3, marginTop: 2 }}>
                AI CHARACTER PIPELINE
              </div>
            </div>
          )}
        </div>

        {/* Toggle */}
        <button
          onClick={() => setSidebarOpen(v => !v)}
          style={{
            padding: "10px", display: "flex", alignItems: "center",
            justifyContent: "center",
            color: G.text3, fontSize: 12,
            borderBottom: `1px solid ${G.border}`,
          }}
        >
          {sidebarOpen ? "←" : "→"}
        </button>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "10px 8px", overflowY: "auto" }}>
          {[
            { id: "dashboard", label: "Dashboard", icon: "⊞" },
            { id: "modules", label: "All Modules", icon: "◈" },
            { id: "community", label: "Community", icon: "◉" },
            { id: "resources", label: "Learning Paths", icon: "◎" },
          ].map(item => (
            <button
              key={item.id}
              className={`glass-hover ${activeSection === item.id && !activeModule ? "nav-active" : ""}`}
              onClick={() => { setActiveSection(item.id); setActiveModule(null); }}
              style={{
                width: "100%", display: "flex", alignItems: "center",
                gap: sidebarOpen ? 10 : 0, justifyContent: sidebarOpen ? "flex-start" : "center",
                padding: sidebarOpen ? "9px 12px" : "9px",
                borderRadius: G.radiusSm,
                border: "1px solid transparent",
                marginBottom: 2, textAlign: "left",
                background: activeSection === item.id && !activeModule ? "rgba(245,166,35,0.10)" : "transparent",
              }}
            >
              <span style={{ fontSize: 15, minWidth: 20, textAlign: "center", color: G.text2 }}>{item.icon}</span>
              {sidebarOpen && (
                <span style={{ fontSize: 13, fontWeight: 500, color: activeSection === item.id && !activeModule ? G.accent : G.text2, whiteSpace: "nowrap" }}>
                  {item.label}
                </span>
              )}
            </button>
          ))}

          {sidebarOpen && (
            <div style={{ margin: "18px 0 8px 12px" }}>
              <Label>Modules</Label>
            </div>
          )}

          {MODULES.map(mod => {
            const pct = getModuleProgress(mod.id);
            const isActive = activeModule?.id === mod.id;
            return (
              <button
                key={mod.id}
                className={`glass-hover ${isActive ? "nav-active" : ""}`}
                onClick={() => openModule(mod)}
                style={{
                  width: "100%", display: "flex", alignItems: "center",
                  gap: sidebarOpen ? 10 : 0,
                  justifyContent: sidebarOpen ? "flex-start" : "center",
                  padding: sidebarOpen ? "7px 12px" : "7px",
                  borderRadius: G.radiusSm,
                  border: "1px solid transparent",
                  marginBottom: 1,
                  background: isActive ? "rgba(245,166,35,0.10)" : "transparent",
                }}
              >
                <div style={{ position: "relative", minWidth: 28, width: 28, height: 28, flexShrink: 0 }}>
                  <ProgressRing percent={pct} size={28} stroke={2} />
                  <span style={{
                    position: "absolute", inset: 0,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 7, fontWeight: 700,
                    color: pct === 100 ? G.green : G.text3,
                  }}>{String(mod.id).padStart(2, "0")}</span>
                </div>
                {sidebarOpen && (
                  <span style={{
                    fontSize: 12, fontWeight: 500,
                    color: pct === 100 ? G.green : isActive ? G.accent : G.text2,
                    whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 150,
                  }}>
                    {mod.title}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Progress footer */}
        {sidebarOpen && (
          <div style={{ padding: "16px 20px", borderTop: `1px solid ${G.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <Label>Overall Progress</Label>
              <span style={{ fontSize: 11, fontWeight: 600, color: G.accent }}>
                <Calligraph variant="number">{String(totalProgress)}</Calligraph>%
              </span>
            </div>
            <div style={{ height: 3, background: "rgba(255,255,255,0.07)", borderRadius: 2 }}>
              <div style={{
                height: "100%", width: `${totalProgress}%`,
                background: `linear-gradient(90deg, ${G.accent}, rgba(255,80,80,0.8))`,
                borderRadius: 2, transition: "width 0.6s ease",
              }} />
            </div>
          </div>
        )}
      </aside>

      {/* ── Main ─────────────────────────────────────────────────────────────── */}
      <main style={{ flex: 1, overflowY: "auto", position: "relative", zIndex: 1 }}>

        {/* DASHBOARD ─────────────────────────────────────────────────────────── */}
        {activeSection === "dashboard" && !activeModule && (
          <div className="fade-up" style={{ padding: "44px 52px" }}>
            {/* Hero */}
            <div style={{ marginBottom: 44 }}>
              <Label style={{ color: G.accent, marginBottom: 10, display: "block" }}>Welcome Back</Label>
              <h1 style={{
                fontSize: 52, fontWeight: 800, letterSpacing: -1.5,
                color: G.text1, lineHeight: 1.05, marginBottom: 14,
              }}>
                <Calligraph as="span">Forge 3D Academy</Calligraph>
              </h1>
              <p style={{ fontSize: 15, color: G.text2, maxWidth: 520, lineHeight: 1.65 }}>
                The complete AI-assisted character pipeline — from concept to game engine.
                9 modules, 100% free resources, real production skills.
              </p>
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 14, marginBottom: 52 }}>
              {[
                { label: "Modules", value: "9", sub: "total", color: G.accent },
                { label: "Completed", value: String(completedModules), sub: "modules", color: G.green },
                { label: "Progress", value: `${totalProgress}`, suffix: "%", sub: "overall", color: G.blue },
                { label: "Free", value: "100", suffix: "%", sub: "all resources", color: "#FF6EB4" },
              ].map(stat => (
                <Glass key={stat.label} style={{ padding: "22px 24px" }}>
                  <Label style={{ display: "block", marginBottom: 10 }}>{stat.label}</Label>
                  <div style={{ fontSize: 42, fontWeight: 800, color: stat.color, lineHeight: 1, letterSpacing: -1 }}>
                    <Calligraph variant="number">{stat.value}</Calligraph>
                    {stat.suffix && <span style={{ fontSize: 28 }}>{stat.suffix}</span>}
                  </div>
                  <div style={{ fontSize: 12, color: G.text3, marginTop: 6 }}>{stat.sub}</div>
                </Glass>
              ))}
            </div>

            {/* Module grid */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: -0.5, color: G.text1 }}>Course Modules</h2>
              <Label>click to open</Label>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(290px,1fr))", gap: 14 }}>
              {MODULES.map(mod => {
                const pct = getModuleProgress(mod.id);
                return (
                  <Glass
                    key={mod.id} hover
                    onClick={() => openModule(mod)}
                    style={{ padding: 24, cursor: "pointer", position: "relative", overflow: "hidden" }}
                  >
                    {pct === 100 && (
                      <Pill color={G.green} style={{ position: "absolute", top: 16, right: 16, fontSize: 10 }}>
                        Complete
                      </Pill>
                    )}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
                      <div>
                        <Label style={{ display: "block", marginBottom: 6, color: G.text3 }}>{mod.code}</Label>
                        <div style={{ fontSize: 17, fontWeight: 700, color: G.text1, letterSpacing: -0.3, lineHeight: 1.2 }}>
                          {mod.title}
                        </div>
                      </div>
                      <div style={{ position: "relative" }}>
                        <ProgressRing percent={pct} size={46} stroke={2.5} />
                        <span style={{
                          position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 9, fontWeight: 700, color: pct === 100 ? G.green : G.text3,
                        }}>
                          {pct}%
                        </span>
                      </div>
                    </div>
                    <p style={{ fontSize: 12.5, color: G.text2, lineHeight: 1.55, marginBottom: 18, minHeight: 52 }}>
                      {mod.description.slice(0, 100)}…
                    </p>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      <Pill color={mod.tagColor}>{mod.tag}</Pill>
                      <Pill color={G.text3} style={{ background: G.glass1, borderColor: G.border, color: G.text3 }}>{mod.duration}</Pill>
                      <Pill color={G.text3} style={{ background: G.glass1, borderColor: G.border, color: G.text3 }}>{mod.difficulty}</Pill>
                    </div>
                  </Glass>
                );
              })}
            </div>
          </div>
        )}

        {/* ALL MODULES ──────────────────────────────────────────────────────── */}
        {activeSection === "modules" && !activeModule && (
          <div className="fade-up" style={{ padding: "44px 52px" }}>
            <Label style={{ color: G.accent, display: "block", marginBottom: 10 }}>Curriculum</Label>
            <h1 style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1, color: G.text1, marginBottom: 36 }}>
              All Modules
            </h1>
            {MODULES.map((mod, i) => {
              const pct = getModuleProgress(mod.id);
              return (
                <Glass
                  key={mod.id} hover
                  onClick={() => openModule(mod)}
                  style={{
                    padding: "18px 24px", marginBottom: 10, cursor: "pointer",
                    display: "flex", alignItems: "center", gap: 20,
                  }}
                >
                  <div style={{ fontSize: 28, fontWeight: 800, color: G.glass3, minWidth: 44, letterSpacing: -1 }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div style={{ position: "relative" }}>
                    <ProgressRing percent={pct} size={40} stroke={2.5} />
                    <span style={{
                      position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 8, fontWeight: 700, color: pct === 100 ? G.green : G.text3,
                    }}>{pct}%</span>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 5 }}>
                      <span style={{ fontSize: 15, fontWeight: 700, color: G.text1 }}>{mod.title}</span>
                      <Pill color={mod.tagColor}>{mod.tag}</Pill>
                    </div>
                    <div style={{ fontSize: 12, color: G.text2 }}>{mod.outcome}</div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: pct === 100 ? G.green : G.accent }}>
                      <Calligraph variant="number">{String(pct)}</Calligraph>%
                    </div>
                    <div style={{ fontSize: 11, color: G.text3, marginTop: 3 }}>{mod.duration}</div>
                  </div>
                </Glass>
              );
            })}
          </div>
        )}

        {/* MODULE DETAIL ────────────────────────────────────────────────────── */}
        {activeSection === "module" && activeModule && (() => {
          const mod = activeModule;
          const p = progress[mod.id] || {};
          const pct = getModuleProgress(mod.id);

          const toggleAssignment = (idx) => {
            const curr = progress[mod.id] || {};
            const updated = { ...curr, [`a_${idx}`]: !curr[`a_${idx}`] };
            const allDone = mod.assignments.every((_, i) => updated[`a_${i}`]);
            if (allDone) updated.completed = true; else delete updated.completed;
            saveProgress({ ...progress, [mod.id]: updated });
          };

          const markComplete = () => {
            const updated = { ...(progress[mod.id] || {}), completed: true };
            mod.assignments.forEach((_, i) => { updated[`a_${i}`] = true; });
            saveProgress({ ...progress, [mod.id]: updated });
          };

          return (
            <div className="fade-up">
              {/* Module header */}
              <div style={{
                background: "rgba(255,255,255,0.018)",
                backdropFilter: G.blurLight,
                WebkitBackdropFilter: G.blurLight,
                borderBottom: `1px solid ${G.border}`,
                padding: "32px 52px 0",
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 24, marginBottom: 24 }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                      <Label style={{ color: G.text3 }}>{mod.code}</Label>
                      <Pill color={mod.tagColor}>{mod.tag}</Pill>
                      <Pill color={G.text3} style={{ background: G.glass1, borderColor: G.border, color: G.text3 }}>{mod.difficulty}</Pill>
                      <Pill color={G.text3} style={{ background: G.glass1, borderColor: G.border, color: G.text3 }}>{mod.duration}</Pill>
                    </div>
                    <h1 style={{ fontSize: 42, fontWeight: 800, letterSpacing: -1.2, color: G.text1, lineHeight: 1.05 }}>
                      <Calligraph>{mod.title}</Calligraph>
                    </h1>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, paddingTop: 8 }}>
                    <div style={{ position: "relative" }}>
                      <ProgressRing percent={pct} size={64} stroke={3.5} />
                      <span style={{
                        position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 12, fontWeight: 700, color: pct === 100 ? G.green : G.accent,
                      }}>
                        <Calligraph variant="number">{String(pct)}</Calligraph>%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Tabs */}
                <div style={{ display: "flex", gap: 2 }}>
                  {["overview", "tools", "resources", "assignments"].map(tab => (
                    <button
                      key={tab}
                      className={`glass-hover ${activeTab === tab ? "tab-active" : ""}`}
                      onClick={() => setActiveTab(tab)}
                      style={{
                        padding: "10px 20px",
                        borderRadius: "8px 8px 0 0",
                        fontSize: 12, fontWeight: 600, letterSpacing: 0.4,
                        color: activeTab === tab ? G.accent : G.text2,
                        textTransform: "capitalize",
                        background: activeTab === tab ? "rgba(245,166,35,0.10)" : "transparent",
                        border: `1px solid ${activeTab === tab ? G.accentBorder : "transparent"}`,
                        borderBottom: "none",
                      }}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tab content */}
              <div style={{ padding: "38px 52px" }}>

                {activeTab === "overview" && (
                  <div style={{ maxWidth: 680 }}>
                    <p style={{ fontSize: 15, color: G.text2, lineHeight: 1.72, marginBottom: 26 }}>{mod.description}</p>

                    <Glass style={{
                      padding: "18px 22px", marginBottom: 28,
                      borderLeft: `3px solid ${mod.tagColor}`,
                      borderRadius: `0 ${G.radiusSm} ${G.radiusSm} 0`,
                      background: `${mod.tagColor}0a`,
                      borderColor: G.border,
                    }}>
                      <p style={{ fontSize: 13.5, color: G.text1, lineHeight: 1.65, fontStyle: "italic" }}>{mod.highlight}</p>
                    </Glass>

                    <Glass style={{ padding: 24, marginBottom: 30 }}>
                      <Label style={{ display: "block", marginBottom: 10 }}>You walk away with</Label>
                      <div style={{ fontSize: 14, color: G.text1, lineHeight: 1.65 }}>{mod.outcome}</div>
                    </Glass>

                    <div style={{ display: "flex", gap: 12 }}>
                      <button
                        onClick={() => setActiveTab("assignments")}
                        style={{
                          background: `linear-gradient(135deg, ${mod.tagColor}, ${mod.tagColor}bb)`,
                          color: "#000", padding: "11px 24px", borderRadius: G.radiusSm,
                          fontSize: 12, fontWeight: 700, letterSpacing: 0.5,
                          boxShadow: `0 4px 20px ${mod.tagColor}40`,
                          transition: "opacity 0.2s",
                        }}
                      >
                        View Assignments →
                      </button>
                      {pct < 100 && (
                        <button
                          onClick={markComplete}
                          style={{
                            background: G.glass2, color: G.text2,
                            padding: "11px 24px", borderRadius: G.radiusSm,
                            fontSize: 12, fontWeight: 600, letterSpacing: 0.3,
                            border: `1px solid ${G.border}`,
                            backdropFilter: G.blurLight,
                            WebkitBackdropFilter: G.blurLight,
                          }}
                        >
                          Mark Complete
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === "tools" && (
                  <div style={{ maxWidth: 680 }}>
                    <Label style={{ display: "block", marginBottom: 20 }}>Tools used in this module</Label>
                    {mod.tools.map((tool, i) => (
                      <a
                        key={i} href={tool.url} target="_blank" rel="noreferrer"
                        className="resource-row"
                        style={{
                          display: "flex", alignItems: "center", gap: 16,
                          padding: "15px 18px",
                          background: G.glass2, border: `1px solid ${G.border}`,
                          borderRadius: G.radiusSm, marginBottom: 10,
                          backdropFilter: G.blurLight, WebkitBackdropFilter: G.blurLight,
                          transition: "background 0.15s",
                        }}
                      >
                        <div style={{
                          width: 36, height: 36, flexShrink: 0,
                          background: `${mod.tagColor}15`,
                          border: `1px solid ${mod.tagColor}30`,
                          borderRadius: G.radiusXs,
                          display: "flex", alignItems: "center", justifyContent: "center",
                          fontSize: 10, fontWeight: 700, color: mod.tagColor,
                        }}>
                          {String(i + 1).padStart(2, "0")}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13.5, fontWeight: 600, color: G.text1, marginBottom: 3 }}>{tool.name}</div>
                          <div style={{ fontSize: 12, color: G.text2 }}>{tool.desc}</div>
                        </div>
                        <span style={{ fontSize: 10, color: mod.tagColor, fontWeight: 600, flexShrink: 0 }}>Open ↗</span>
                      </a>
                    ))}
                  </div>
                )}

                {activeTab === "resources" && (
                  <div style={{ maxWidth: 720 }}>
                    <div style={{ marginBottom: 34 }}>
                      <Label style={{ display: "block", marginBottom: 16 }}>▶ Video Tutorials</Label>
                      {mod.videos.map((v, i) => (
                        <a
                          key={i} href={v.url} target="_blank" rel="noreferrer"
                          className="resource-row"
                          style={{
                            display: "flex", alignItems: "center", gap: 14,
                            padding: "13px 18px",
                            background: G.glass2, border: `1px solid ${G.border}`,
                            borderRadius: G.radiusSm, marginBottom: 8,
                            backdropFilter: G.blurLight, WebkitBackdropFilter: G.blurLight,
                            transition: "background 0.15s",
                          }}
                        >
                          <div style={{
                            width: 34, height: 34, flexShrink: 0,
                            background: "rgba(239,68,68,0.10)",
                            border: "1px solid rgba(239,68,68,0.20)",
                            borderRadius: G.radiusXs,
                            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13,
                          }}>▶</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: G.text1 }}>{v.title}</div>
                            <div style={{ fontSize: 11.5, color: G.text2, marginTop: 2 }}>By {v.channel}</div>
                          </div>
                          <span style={{ fontSize: 10, color: G.text3, fontWeight: 600, flexShrink: 0 }}>Watch ↗</span>
                        </a>
                      ))}
                    </div>
                    <div>
                      <Label style={{ display: "block", marginBottom: 16 }}>◈ Docs & Written Guides</Label>
                      {mod.docs.map((d, i) => (
                        <a
                          key={i} href={d.url} target="_blank" rel="noreferrer"
                          className="resource-row"
                          style={{
                            display: "flex", alignItems: "center", gap: 14,
                            padding: "13px 18px",
                            background: G.glass2, border: `1px solid ${G.border}`,
                            borderRadius: G.radiusSm, marginBottom: 8,
                            backdropFilter: G.blurLight, WebkitBackdropFilter: G.blurLight,
                            transition: "background 0.15s",
                          }}
                        >
                          <div style={{
                            width: 34, height: 34, flexShrink: 0,
                            background: "rgba(94,159,255,0.10)",
                            border: "1px solid rgba(94,159,255,0.20)",
                            borderRadius: G.radiusXs,
                            display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13,
                          }}>📄</div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: G.text1 }}>{d.title}</div>
                          </div>
                          <span style={{ fontSize: 10, color: G.text3, fontWeight: 600, flexShrink: 0 }}>Read ↗</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === "assignments" && (
                  <div style={{ maxWidth: 680 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
                      <Label>Activities & Assignments</Label>
                      <span style={{ fontSize: 12, fontWeight: 600, color: pct === 100 ? G.green : G.accent }}>
                        <Calligraph variant="number">
                          {String(mod.assignments.filter((_, i) => p[`a_${i}`]).length)}
                        </Calligraph>
                        /{mod.assignments.length} done
                      </span>
                    </div>

                    {mod.assignments.map((a, i) => {
                      const done = !!p[`a_${i}`];
                      return (
                        <Glass
                          key={i}
                          onClick={() => toggleAssignment(i)}
                          style={{
                            display: "flex", alignItems: "flex-start", gap: 16,
                            padding: "18px 20px", marginBottom: 10, cursor: "pointer",
                            background: done ? G.greenDim : G.glass2,
                            borderColor: done ? G.greenBorder : G.border,
                          }}
                        >
                          <div style={{
                            width: 22, height: 22, minWidth: 22, borderRadius: 6,
                            border: `1.5px solid ${done ? G.green : G.border}`,
                            background: done ? G.green : "transparent",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 11, marginTop: 1,
                            transition: "all 0.2s ease",
                            color: "#000",
                          }}>
                            {done && "✓"}
                          </div>
                          <div>
                            <Label style={{ display: "block", marginBottom: 5, color: G.text3 }}>Task {String(i + 1).padStart(2, "0")}</Label>
                            <div style={{
                              fontSize: 13.5, color: done ? G.text3 : G.text1,
                              lineHeight: 1.6, textDecoration: done ? "line-through" : "none",
                            }}>{a}</div>
                          </div>
                        </Glass>
                      );
                    })}

                    {pct === 100 && (
                      <Glass style={{
                        padding: 28, marginTop: 18, textAlign: "center",
                        background: G.greenDim, borderColor: G.greenBorder,
                      }}>
                        <div style={{ fontSize: 32, marginBottom: 10 }}>⚡</div>
                        <div style={{ fontSize: 20, fontWeight: 800, color: G.green, letterSpacing: -0.5, marginBottom: 6 }}>
                          Module Complete
                        </div>
                        <div style={{ fontSize: 13, color: G.text2 }}>You've completed all assignments for {mod.title}</div>
                      </Glass>
                    )}

                    {mod.id < 9 && (
                      <button
                        onClick={() => openModule(MODULES[mod.id])}
                        style={{
                          marginTop: 14, width: "100%",
                          background: G.glass2, color: G.text2,
                          padding: "12px 20px", borderRadius: G.radiusSm,
                          border: `1px solid ${G.border}`, fontSize: 12, fontWeight: 600,
                          backdropFilter: G.blurLight, WebkitBackdropFilter: G.blurLight,
                          transition: "background 0.15s",
                        }}
                      >
                        Next Module: {MODULES[mod.id].title} →
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* COMMUNITY ──────────────────────────────────────────────────────── */}
        {activeSection === "community" && (
          <div className="fade-up" style={{ padding: "44px 52px" }}>
            <Label style={{ color: G.accent, display: "block", marginBottom: 10 }}>Connect</Label>
            <h1 style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1, color: G.text1, marginBottom: 10 }}>
              <Calligraph>Community</Calligraph>
            </h1>
            <p style={{ fontSize: 14, color: G.text2, marginBottom: 44, maxWidth: 480, lineHeight: 1.65 }}>
              Share your progress, get feedback, find collaborators. The 3D art community is large, supportive, and always looking for serious learners.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 14 }}>
              {COMMUNITY.map((c, i) => (
                <Glass key={i} hover as="a" href={c.url} target="_blank" rel="noreferrer" style={{ display: "block", padding: 24 }}>
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: G.text1, marginBottom: 8 }}>{c.name}</div>
                  <div style={{ fontSize: 12.5, color: G.text2, lineHeight: 1.55, marginBottom: 16 }}>{c.desc}</div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: G.accent }}>Join ↗</span>
                </Glass>
              ))}
            </div>
          </div>
        )}

        {/* LEARNING PATHS ─────────────────────────────────────────────────── */}
        {activeSection === "resources" && (
          <div className="fade-up" style={{ padding: "44px 52px" }}>
            <Label style={{ color: G.accent, display: "block", marginBottom: 10 }}>Foundations</Label>
            <h1 style={{ fontSize: 40, fontWeight: 800, letterSpacing: -1, color: G.text1, marginBottom: 10 }}>
              <Calligraph>Learning Paths</Calligraph>
            </h1>
            <p style={{ fontSize: 14, color: G.text2, marginBottom: 44, maxWidth: 520, lineHeight: 1.65 }}>
              The best free educators to build your Blender foundation before and alongside this course. Ordered beginner → advanced.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 14, marginBottom: 48 }}>
              {LEARNING_PATHS.map((lp, i) => (
                <Glass key={i} hover as="a" href={lp.url} target="_blank" rel="noreferrer" style={{ display: "block", padding: 24 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: G.text1 }}>{lp.name}</div>
                    <Pill color={G.blue} style={{ marginLeft: 8, flexShrink: 0 }}>{lp.level}</Pill>
                  </div>
                  <div style={{ fontSize: 12.5, color: G.text2, lineHeight: 1.55, marginBottom: 16 }}>{lp.desc}</div>
                  <span style={{ fontSize: 11, fontWeight: 600, color: G.blue }}>Visit ↗</span>
                </Glass>
              ))}
            </div>

            {/* Recommended order */}
            <Glass style={{ padding: 32 }}>
              <Label style={{ color: G.accent, display: "block", marginBottom: 20 }}>⚡ Recommended Learning Order</Label>
              {[
                { step: "01", action: "Blender Guru Donut Series", note: "Interface, core tools, absolute beginner start" },
                { step: "02", action: "Grant Abbitt — Get Good at Blender", note: "Fundamentals reinforcement, game-art focus" },
                { step: "03", action: "Start FORGE 3D Module 1–2", note: "AI concept + 3D generation while learning Blender basics" },
                { step: "04", action: "Joey Carlino — Character from Scratch", note: "Character modeling foundation" },
                { step: "05", action: "FORGE 3D Modules 3–6", note: "Sculpt, retopo, UV, bake with your own character" },
                { step: "06", action: "CGDive — Rigging Learning Path", note: "Deep rigging before attempting Module 8" },
                { step: "07", action: "FORGE 3D Modules 7–9", note: "Texture, rig, export — the full finish line" },
              ].map((s, i) => (
                <div key={i} style={{
                  display: "flex", gap: 22, padding: "14px 0",
                  borderBottom: i < 6 ? `1px solid ${G.border}` : "none",
                }}>
                  <div style={{ fontSize: 26, fontWeight: 800, color: G.accentDim, minWidth: 40, letterSpacing: -1 }}>
                    <Calligraph variant="number">{s.step}</Calligraph>
                  </div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: G.text1 }}>{s.action}</div>
                    <div style={{ fontSize: 12, color: G.text2, marginTop: 3 }}>{s.note}</div>
                  </div>
                </div>
              ))}
            </Glass>
          </div>
        )}
      </main>
    </div>
  );
}
