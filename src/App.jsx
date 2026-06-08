import { useState, useEffect, useCallback } from "react";
import { Calligraph } from "calligraph";

const MODULES = [
  {
    id: 1, code: "M01", title: "Concept Development", tag: "Foundation",
    duration: "~3 hrs", difficulty: "Beginner",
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
    id: 2, code: "M02", title: "3D Model Generation", tag: "AI Pipeline",
    duration: "~4 hrs", difficulty: "Beginner",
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
    id: 3, code: "M03", title: "Sculpting", tag: "Blender",
    duration: "~6 hrs", difficulty: "Intermediate",
    description: "Clean up the generated geometry and reshape the character into a stronger final form. Correct major artifacts, improve silhouette and anatomy, align the model into a proper pose, and prepare separate parts for assembly.",
    highlight: "This is where the AI result starts becoming an intentional character instead of just a generated mesh.",
    tools: [{ name: "Blender Sculpt Mode", url: "https://www.blender.org", desc: "Dyntopo, Remesh, Multiresolution" }],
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
    id: 4, code: "M04", title: "Retopology & Optimization", tag: "Blender",
    duration: "~8 hrs", difficulty: "Intermediate",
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
    id: 5, code: "M05", title: "UV Unwrapping", tag: "Blender",
    duration: "~4 hrs", difficulty: "Intermediate",
    description: "Prepare the low-poly model for texturing by creating clean UVs. Learn what UVs are, when automatic unwrapping works, how to detect mistakes, and how to manually fix seams, islands, and material organization inside Blender.",
    highlight: "This module makes the model technically ready for baking and texture painting.",
    tools: [{ name: "Blender UV Editor", url: "https://www.blender.org", desc: "Built-in UV tools, Smart UV, manual seams" }],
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
    id: 6, code: "M06", title: "Texture Baking", tag: "Baking",
    duration: "~5 hrs", difficulty: "Intermediate",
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
    ],
    outcome: "A baked low-poly model with essential texture maps ready for texturing.",
    assignments: [
      "Bake a normal map, AO map, and curvature map from your high-poly to low-poly in Blender",
      "Identify and fix one baking artifact (seam line, dark splotch, or waviness) and document the fix",
      "Compare a Blender bake vs Marmoset bake of the same mesh — screenshot both",
    ],
  },
  {
    id: 7, code: "M07", title: "Painting + Texturing", tag: "PBR",
    duration: "~8 hrs", difficulty: "Intermediate",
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
      { title: "How to Use PBR Textures in Blender", url: "https://www.cgbookcase.com" },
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
    id: 8, code: "M08", title: "Rigging + Animation", tag: "Animation",
    duration: "~6 hrs", difficulty: "Intermediate",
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
    ],
    outcome: "A rigged and animation-ready character with clean deformations.",
    assignments: [
      "Rig your character using Rigify OR Mixamo auto-rig, and attach the skeleton with automatic weights",
      "Paint weights on at least 3 problem areas (shoulders, knees, wrists) to eliminate deformation artifacts",
      "Apply a Mixamo animation (walk or idle) to your character and record a 5-second preview",
    ],
  },
  {
    id: 9, code: "M09", title: "Export to Game Engine", tag: "Game-Ready",
    duration: "~3 hrs", difficulty: "Beginner",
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

// ─── Theme tokens ─────────────────────────────────────────────────────────────
function makeTheme(dark) {
  return dark ? {
    bg:           "#07080f",
    bgAlt:        "rgba(255,255,255,0.022)",
    glass:        "rgba(255,255,255,0.055)",
    glassHover:   "rgba(255,255,255,0.08)",
    border:       "rgba(255,255,255,0.09)",
    borderHover:  "rgba(255,255,255,0.16)",
    text1:        "rgba(255,255,255,0.92)",
    text2:        "rgba(255,255,255,0.52)",
    text3:        "rgba(255,255,255,0.28)",
    accent:       "#F5A623",
    accentBg:     "rgba(245,166,35,0.12)",
    accentBorder: "rgba(245,166,35,0.28)",
    green:        "#30D158",
    greenBg:      "rgba(48,209,88,0.12)",
    greenBorder:  "rgba(48,209,88,0.24)",
    orb1: "rgba(245,166,35,0.06)",
    orb2: "rgba(255,255,255,0.025)",
    blur: "blur(28px) saturate(180%)",
    shadow: "0 1px 24px rgba(0,0,0,0.4)",
    isDark: true,
  } : {
    bg:           "#f2f2f7",
    bgAlt:        "rgba(255,255,255,0.7)",
    glass:        "rgba(255,255,255,0.72)",
    glassHover:   "rgba(255,255,255,0.88)",
    border:       "rgba(0,0,0,0.08)",
    borderHover:  "rgba(0,0,0,0.15)",
    text1:        "rgba(0,0,0,0.88)",
    text2:        "rgba(0,0,0,0.52)",
    text3:        "rgba(0,0,0,0.32)",
    accent:       "#D4820A",
    accentBg:     "rgba(212,130,10,0.10)",
    accentBorder: "rgba(212,130,10,0.25)",
    green:        "#1A9E3F",
    greenBg:      "rgba(26,158,63,0.10)",
    greenBorder:  "rgba(26,158,63,0.22)",
    orb1: "rgba(245,166,35,0.08)",
    orb2: "rgba(0,0,0,0.03)",
    blur: "blur(28px) saturate(200%)",
    shadow: "0 1px 20px rgba(0,0,0,0.10)",
    isDark: false,
  };
}

// ─── Sub-components ───────────────────────────────────────────────────────────
function ProgressRing({ percent, size = 44, stroke = 2.5, t }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  const color = percent === 100 ? t.green : t.accent;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)", flexShrink: 0 }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={t.border} strokeWidth={stroke} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={stroke}
        strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
        style={{ transition: "stroke-dashoffset 0.7s cubic-bezier(0.34,1.56,0.64,1), stroke 0.3s" }} />
    </svg>
  );
}

function Pill({ children, t, active }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center",
      padding: "3px 9px", borderRadius: 20,
      fontSize: 10.5, fontWeight: 500, letterSpacing: 0.2,
      background: active ? t.accentBg : t.glass,
      color: active ? t.accent : t.text2,
      border: `1px solid ${active ? t.accentBorder : t.border}`,
    }}>
      {children}
    </span>
  );
}

function Label({ children, t, accent, style }) {
  return (
    <span style={{
      fontSize: 10, fontWeight: 600, letterSpacing: 1.1, textTransform: "uppercase",
      color: accent ? t.accent : t.text3, ...style,
    }}>
      {children}
    </span>
  );
}

function GlassCard({ children, t, onClick, style, as: Tag = "div" }) {
  const [hov, setHov] = useState(false);
  return (
    <Tag
      onClick={onClick}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: hov ? t.glassHover : t.glass,
        backdropFilter: t.blur, WebkitBackdropFilter: t.blur,
        borderRadius: 14,
        boxShadow: `${t.shadow}, inset 0 0 0 1px ${hov ? t.borderHover : t.border}`,
        transform: hov && onClick ? "translateY(-2px)" : "none",
        transition: "background 0.18s, box-shadow 0.18s, transform 0.18s",
        cursor: onClick ? "pointer" : "default",
        textDecoration: "none", color: "inherit",
        ...style,
      }}
    >
      {children}
    </Tag>
  );
}

function ResourceRow({ href, icon, title, sub, actionLabel, t }) {
  const [hov, setHov] = useState(false);
  return (
    <a href={href} target="_blank" rel="noreferrer"
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        display: "flex", alignItems: "center", gap: 14,
        padding: "13px 16px",
        background: hov ? t.glassHover : t.glass,
        backdropFilter: t.blur, WebkitBackdropFilter: t.blur,
        border: `1px solid ${hov ? t.borderHover : t.border}`,
        borderRadius: 10, marginBottom: 8, textDecoration: "none",
        transition: "background 0.15s, border-color 0.15s",
      }}>
      <div style={{
        width: 34, height: 34, flexShrink: 0, borderRadius: 8,
        background: t.accentBg, border: `1px solid ${t.accentBorder}`,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15,
      }}>{icon}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: t.text1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{title}</div>
        {sub && <div style={{ fontSize: 11.5, color: t.text2, marginTop: 2 }}>{sub}</div>}
      </div>
      <span style={{ fontSize: 10, fontWeight: 600, color: t.accent, flexShrink: 0 }}>{actionLabel} ↗</span>
    </a>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function LMS() {
  const [dark, setDark] = useState(true);
  const [activeSection, setActiveSection] = useState("dashboard");
  const [activeModule, setActiveModule] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [progress, setProgress] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  const t = makeTheme(dark);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("forge3d_progress_v3");
      if (saved) setProgress(JSON.parse(saved));
      const savedTheme = localStorage.getItem("forge3d_theme");
      if (savedTheme) setDark(savedTheme === "dark");
    } catch {}
  }, []);

  const toggleDark = () => {
    const next = !dark;
    setDark(next);
    try { localStorage.setItem("forge3d_theme", next ? "dark" : "light"); } catch {}
  };

  const saveProgress = useCallback((p) => {
    setProgress(p);
    try { localStorage.setItem("forge3d_progress_v3", JSON.stringify(p)); } catch {}
  }, []);

  const getModuleProgress = (id) => {
    const p = progress[id] || {};
    const mod = MODULES.find(m => m.id === id);
    if (!mod) return 0;
    if (p.completed) return 100;
    const done = mod.assignments.filter((_, i) => p[`a_${i}`]).length;
    return mod.assignments.length > 0 ? Math.round((done / mod.assignments.length) * 85) : 0;
  };

  const totalProgress = Math.round(MODULES.reduce((s, m) => s + getModuleProgress(m.id), 0) / MODULES.length);
  const completedCount = MODULES.filter(m => getModuleProgress(m.id) === 100).length;

  const openModule = (mod) => {
    setActiveModule(mod);
    setActiveSection("module");
    setActiveTab("overview");
    setMobileMenuOpen(false);
  };

  const navTo = (id) => {
    setActiveSection(id);
    setActiveModule(null);
    setMobileMenuOpen(false);
  };

  const NAV_ITEMS = [
    { id: "dashboard", label: "Dashboard", icon: "⊞" },
    { id: "modules",   label: "All Modules", icon: "◈" },
    { id: "community", label: "Community", icon: "◉" },
    { id: "resources", label: "Learning Paths", icon: "◎" },
  ];

  const SIDEBAR_W = sidebarOpen ? 252 : 60;
  const activeNavId = activeModule ? "module" : activeSection;

  const isNavActive = (id) => {
    if (id === "module") return !!activeModule;
    return activeSection === id && !activeModule;
  };

  // ── Global styles ───────────────────────────────────────────────────────────
  const globalCss = `
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: ${t.bg}; transition: background 0.3s; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: ${t.border}; border-radius: 2px; }
    a { text-decoration: none; color: inherit; }
    button { cursor: pointer; border: none; background: none; color: inherit; font-family: inherit; }
    @keyframes fadeUp { from { opacity:0; transform:translateY(10px); } to { opacity:1; transform:none; } }
    .page { animation: fadeUp 0.35s cubic-bezier(0.16,1,0.3,1) both; }
  `;

  // ── Sidebar nav button ──────────────────────────────────────────────────────
  const NavBtn = ({ id, label, icon, onClick }) => {
    const active = isNavActive(id);
    return (
      <button onClick={onClick || (() => navTo(id))} style={{
        width: "100%", display: "flex", alignItems: "center",
        gap: sidebarOpen ? 10 : 0, justifyContent: sidebarOpen ? "flex-start" : "center",
        padding: sidebarOpen ? "8px 12px" : "8px",
        borderRadius: 9, border: `1px solid ${active ? t.accentBorder : "transparent"}`,
        marginBottom: 2, textAlign: "left",
        background: active ? t.accentBg : "transparent",
        transition: "background 0.15s, border-color 0.15s",
      }}>
        <span style={{ fontSize: 15, minWidth: 20, textAlign: "center", color: active ? t.accent : t.text2 }}>{icon}</span>
        {sidebarOpen && (
          <span style={{ fontSize: 13, fontWeight: 500, color: active ? t.accent : t.text2, whiteSpace: "nowrap" }}>
            {label}
          </span>
        )}
      </button>
    );
  };

  // ── Bottom mobile nav ───────────────────────────────────────────────────────
  const MobileNav = () => (
    <nav style={{
      position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 100,
      background: t.glass, backdropFilter: t.blur, WebkitBackdropFilter: t.blur,
      borderTop: `1px solid ${t.border}`,
      display: "flex", alignItems: "stretch",
      paddingBottom: "env(safe-area-inset-bottom)",
    }}>
      {NAV_ITEMS.map(item => {
        const active = isNavActive(item.id);
        return (
          <button key={item.id} onClick={() => navTo(item.id)} style={{
            flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
            gap: 3, padding: "10px 4px 8px",
            color: active ? t.accent : t.text3,
            transition: "color 0.15s",
          }}>
            <span style={{ fontSize: 18 }}>{item.icon}</span>
            <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: 0.5 }}>{item.label.split(" ")[0]}</span>
          </button>
        );
      })}
      <button onClick={toggleDark} style={{
        flex: 1, display: "flex", flexDirection: "column", alignItems: "center",
        gap: 3, padding: "10px 4px 8px", color: t.text3,
      }}>
        <span style={{ fontSize: 18 }}>{dark ? "☀️" : "🌙"}</span>
        <span style={{ fontSize: 9, fontWeight: 600, letterSpacing: 0.5 }}>{dark ? "Light" : "Dark"}</span>
      </button>
    </nav>
  );

  // ── Module list item (shared between dashboard grid + all modules list) ─────
  const ModuleCard = ({ mod, layout = "grid" }) => {
    const pct = getModuleProgress(mod.id);
    if (layout === "list") {
      return (
        <GlassCard t={t} onClick={() => openModule(mod)} style={{ padding: "16px 20px", marginBottom: 10, display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ fontSize: 24, fontWeight: 800, color: t.border, minWidth: 36, letterSpacing: -1 }}>{String(mod.id).padStart(2,"0")}</div>
          <div style={{ position: "relative", flexShrink: 0 }}>
            <ProgressRing percent={pct} size={38} stroke={2.5} t={t} />
            <span style={{ position: "absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:8, fontWeight:700, color: pct===100 ? t.green : t.text3 }}>{pct}%</span>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:4, flexWrap:"wrap" }}>
              <span style={{ fontSize: 14, fontWeight: 700, color: t.text1 }}>{mod.title}</span>
              <Pill t={t}>{mod.tag}</Pill>
            </div>
            <div style={{ fontSize: 12, color: t.text2, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{mod.outcome}</div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <div style={{ fontSize: 13, fontWeight: 700, color: pct===100 ? t.green : t.accent }}>
              <Calligraph variant="number">{String(pct)}</Calligraph>%
            </div>
            <div style={{ fontSize: 10, color: t.text3, marginTop: 2 }}>{mod.duration}</div>
          </div>
        </GlassCard>
      );
    }
    return (
      <GlassCard t={t} onClick={() => openModule(mod)} style={{ padding: 22, position: "relative", overflow: "hidden" }}>
        {pct === 100 && (
          <div style={{
            position: "absolute", top: 14, right: 14,
            fontSize: 10, fontWeight: 600, color: t.green,
            background: t.greenBg, border: `1px solid ${t.greenBorder}`,
            padding: "2px 8px", borderRadius: 20,
          }}>Complete</div>
        )}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
          <div>
            <Label t={t} style={{ display: "block", marginBottom: 5 }}>{mod.code}</Label>
            <div style={{ fontSize: 16, fontWeight: 700, color: t.text1, lineHeight: 1.2 }}>{mod.title}</div>
          </div>
          <div style={{ position: "relative" }}>
            <ProgressRing percent={pct} size={44} stroke={2.5} t={t} />
            <span style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9, fontWeight:700, color: pct===100 ? t.green : t.text3 }}>{pct}%</span>
          </div>
        </div>
        <p style={{ fontSize: 12.5, color: t.text2, lineHeight: 1.55, marginBottom: 16, minHeight: 48 }}>
          {mod.description.slice(0, 95)}…
        </p>
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <Pill t={t}>{mod.tag}</Pill>
          <Pill t={t}>{mod.duration}</Pill>
          <Pill t={t}>{mod.difficulty}</Pill>
        </div>
      </GlassCard>
    );
  };

  // ─────────────────────────────────────────────────────────────────────────────
  return (
    <div style={{
      display: "flex", height: "100vh",
      background: t.bg,
      fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Helvetica Neue', system-ui, sans-serif",
      color: t.text1,
      overflow: "hidden",
      position: "relative",
      transition: "background 0.3s",
    }}>
      <style>{globalCss}</style>

      {/* Background orbs */}
      <div style={{ position:"fixed", inset:0, pointerEvents:"none", zIndex:0, overflow:"hidden" }}>
        <div style={{ position:"absolute", top:"-15%", right:"5%", width:500, height:500, background:`radial-gradient(ellipse, ${t.orb1} 0%, transparent 65%)` }} />
        <div style={{ position:"absolute", bottom:"5%", left:"-10%", width:400, height:400, background:`radial-gradient(ellipse, ${t.orb2} 0%, transparent 65%)` }} />
      </div>

      {/* ── Desktop Sidebar ──────────────────────────────────────────────────── */}
      {!isMobile && (
        <aside style={{
          width: SIDEBAR_W, minWidth: SIDEBAR_W,
          background: t.bgAlt, backdropFilter: t.blur, WebkitBackdropFilter: t.blur,
          borderRight: `1px solid ${t.border}`,
          display: "flex", flexDirection: "column",
          zIndex: 10, overflow: "hidden",
          transition: "width 0.3s cubic-bezier(0.16,1,0.3,1), min-width 0.3s cubic-bezier(0.16,1,0.3,1)",
        }}>
          {/* Logo + theme toggle */}
          <div style={{
            padding: sidebarOpen ? "20px 16px 16px" : "20px 12px 16px",
            borderBottom: `1px solid ${t.border}`,
            display: "flex", alignItems: "center",
            justifyContent: sidebarOpen ? "space-between" : "center",
            gap: 8,
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: sidebarOpen ? 10 : 0 }}>
              <div style={{
                width: 32, height: 32, minWidth: 32, borderRadius: 9, flexShrink: 0,
                background: `linear-gradient(135deg, ${t.accent}, rgba(255,100,60,0.8))`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16,
                boxShadow: `0 3px 14px ${t.accentBg}`,
              }}>⚡</div>
              {sidebarOpen && (
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1.4, color: t.text1, lineHeight: 1 }}>FORGE 3D</div>
                  <div style={{ fontSize: 9, fontWeight: 500, letterSpacing: 1, color: t.text3, marginTop: 2 }}>AI CHARACTER PIPELINE</div>
                </div>
              )}
            </div>
            {sidebarOpen && (
              <button onClick={toggleDark} title="Toggle theme" style={{
                width: 30, height: 30, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
                background: t.glass, border: `1px solid ${t.border}`, fontSize: 14, flexShrink: 0,
                transition: "background 0.15s",
              }}>
                {dark ? "☀️" : "🌙"}
              </button>
            )}
          </div>

          {/* Collapse toggle */}
          <button onClick={() => setSidebarOpen(v => !v)} style={{
            padding: "8px", display:"flex", alignItems:"center", justifyContent:"center",
            color: t.text3, fontSize: 12, borderBottom: `1px solid ${t.border}`,
            transition: "color 0.15s",
          }}>
            {sidebarOpen ? "←" : "→"}
          </button>

          {/* Nav */}
          <nav style={{ flex:1, padding:"10px 8px", overflowY:"auto" }}>
            {NAV_ITEMS.map(item => <NavBtn key={item.id} {...item} />)}

            {sidebarOpen && (
              <div style={{ margin: "16px 0 8px 12px" }}>
                <Label t={t}>Modules</Label>
              </div>
            )}

            {MODULES.map(mod => {
              const pct = getModuleProgress(mod.id);
              const active = activeModule?.id === mod.id;
              return (
                <button key={mod.id} onClick={() => openModule(mod)} style={{
                  width:"100%", display:"flex", alignItems:"center",
                  gap: sidebarOpen ? 10 : 0,
                  justifyContent: sidebarOpen ? "flex-start" : "center",
                  padding: sidebarOpen ? "6px 12px" : "6px",
                  borderRadius: 9, border: `1px solid ${active ? t.accentBorder : "transparent"}`,
                  marginBottom: 1,
                  background: active ? t.accentBg : "transparent",
                  transition: "background 0.15s, border-color 0.15s",
                }}>
                  <div style={{ position:"relative", width:26, height:26, minWidth:26 }}>
                    <ProgressRing percent={pct} size={26} stroke={2} t={t} />
                    <span style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:7, fontWeight:700, color: pct===100 ? t.green : t.text3 }}>
                      {String(mod.id).padStart(2,"0")}
                    </span>
                  </div>
                  {sidebarOpen && (
                    <span style={{ fontSize:12, fontWeight:500, color: pct===100 ? t.green : active ? t.accent : t.text2, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis", maxWidth:148 }}>
                      {mod.title}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Progress footer */}
          {sidebarOpen && (
            <div style={{ padding:"14px 18px", borderTop:`1px solid ${t.border}` }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                <Label t={t}>Overall Progress</Label>
                <span style={{ fontSize:11, fontWeight:700, color:t.accent }}>
                  <Calligraph variant="number">{String(totalProgress)}</Calligraph>%
                </span>
              </div>
              <div style={{ height:3, background:t.border, borderRadius:2 }}>
                <div style={{ height:"100%", width:`${totalProgress}%`, background:`linear-gradient(90deg, ${t.accent}, rgba(255,100,60,0.8))`, borderRadius:2, transition:"width 0.6s ease" }} />
              </div>
            </div>
          )}
        </aside>
      )}

      {/* ── Main content ─────────────────────────────────────────────────────── */}
      <main style={{
        flex:1, overflowY:"auto", position:"relative", zIndex:1,
        paddingBottom: isMobile ? 72 : 0,
      }}>
        {/* Mobile header */}
        {isMobile && (
          <div style={{
            position:"sticky", top:0, zIndex:20,
            background: t.glass, backdropFilter: t.blur, WebkitBackdropFilter: t.blur,
            borderBottom: `1px solid ${t.border}`,
            display:"flex", alignItems:"center", justifyContent:"space-between",
            padding:"12px 18px",
          }}>
            <div style={{ display:"flex", alignItems:"center", gap:10 }}>
              <div style={{ width:28, height:28, borderRadius:8, background:`linear-gradient(135deg, ${t.accent}, rgba(255,100,60,0.8))`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:14 }}>⚡</div>
              <span style={{ fontSize:13, fontWeight:700, letterSpacing:1.2, color:t.text1 }}>FORGE 3D</span>
            </div>
            {activeModule && (
              <button onClick={() => { setActiveModule(null); setActiveSection("dashboard"); }} style={{ fontSize:12, color:t.accent, fontWeight:600 }}>← Back</button>
            )}
          </div>
        )}

        {/* DASHBOARD */}
        {activeSection === "dashboard" && !activeModule && (
          <div className="page" style={{ padding: isMobile ? "24px 18px" : "44px 48px" }}>
            <Label t={t} accent style={{ display:"block", marginBottom:10 }}>Welcome Back</Label>
            <h1 style={{ fontSize: isMobile ? 36 : 50, fontWeight:800, letterSpacing:-1.5, color:t.text1, lineHeight:1.05, marginBottom:12 }}>
              <Calligraph>Forge 3D Academy</Calligraph>
            </h1>
            <p style={{ fontSize:14, color:t.text2, maxWidth:500, lineHeight:1.65, marginBottom: isMobile ? 28 : 40 }}>
              The complete AI-assisted character pipeline — from concept to game engine. 9 modules, 100% free resources.
            </p>

            {/* Stats */}
            <div style={{ display:"grid", gridTemplateColumns: isMobile ? "repeat(2,1fr)" : "repeat(4,1fr)", gap:12, marginBottom: isMobile ? 32 : 48 }}>
              {[
                { label:"Modules",   value:"9",                  sub:"total" },
                { label:"Completed", value:String(completedCount), sub:"modules", green: true },
                { label:"Progress",  value:`${totalProgress}`,   suffix:"%", sub:"overall" },
                { label:"Free",      value:"100",                suffix:"%", sub:"all resources" },
              ].map(s => (
                <GlassCard key={s.label} t={t} style={{ padding:"20px 20px" }}>
                  <Label t={t} style={{ display:"block", marginBottom:8 }}>{s.label}</Label>
                  <div style={{ fontSize:38, fontWeight:800, letterSpacing:-1, lineHeight:1, color: s.green ? t.green : t.accent }}>
                    <Calligraph variant="number">{s.value}</Calligraph>
                    {s.suffix && <span style={{ fontSize:26 }}>{s.suffix}</span>}
                  </div>
                  <div style={{ fontSize:11.5, color:t.text3, marginTop:5 }}>{s.sub}</div>
                </GlassCard>
              ))}
            </div>

            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:16 }}>
              <h2 style={{ fontSize:18, fontWeight:700, letterSpacing:-0.4, color:t.text1 }}>Course Modules</h2>
              <Label t={t}>tap to open</Label>
            </div>
            <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill,minmax(280px,1fr))", gap:12 }}>
              {MODULES.map(mod => <ModuleCard key={mod.id} mod={mod} />)}
            </div>
          </div>
        )}

        {/* ALL MODULES */}
        {activeSection === "modules" && !activeModule && (
          <div className="page" style={{ padding: isMobile ? "24px 18px" : "44px 48px" }}>
            <Label t={t} accent style={{ display:"block", marginBottom:10 }}>Curriculum</Label>
            <h1 style={{ fontSize: isMobile ? 32 : 40, fontWeight:800, letterSpacing:-1, color:t.text1, marginBottom:32 }}>All Modules</h1>
            {MODULES.map(mod => <ModuleCard key={mod.id} mod={mod} layout="list" />)}
          </div>
        )}

        {/* MODULE DETAIL */}
        {activeSection === "module" && activeModule && (() => {
          const mod = activeModule;
          const p = progress[mod.id] || {};
          const pct = getModuleProgress(mod.id);

          const toggleAssignment = (idx) => {
            const curr = progress[mod.id] || {};
            const updated = { ...curr, [`a_${idx}`]: !curr[`a_${idx}`] };
            const allDone = mod.assignments.every((_,i) => updated[`a_${i}`]);
            if (allDone) updated.completed = true; else delete updated.completed;
            saveProgress({ ...progress, [mod.id]: updated });
          };

          const markComplete = () => {
            const updated = { ...(progress[mod.id] || {}), completed: true };
            mod.assignments.forEach((_,i) => { updated[`a_${i}`] = true; });
            saveProgress({ ...progress, [mod.id]: updated });
          };

          return (
            <div className="page">
              {/* Module header */}
              <div style={{
                background: t.bgAlt, backdropFilter: t.blur, WebkitBackdropFilter: t.blur,
                borderBottom: `1px solid ${t.border}`,
                padding: isMobile ? "20px 18px 0" : "30px 48px 0",
              }}>
                {!isMobile && (
                  <button onClick={() => { setActiveModule(null); setActiveSection("dashboard"); }}
                    style={{ fontSize:12, color:t.accent, fontWeight:600, marginBottom:16, display:"flex", alignItems:"center", gap:4 }}>
                    ← Back to Dashboard
                  </button>
                )}
                <div style={{ display:"flex", alignItems:"flex-start", gap:20, marginBottom:20 }}>
                  <div style={{ flex:1 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:10, flexWrap:"wrap" }}>
                      <Label t={t}>{mod.code}</Label>
                      <Pill t={t}>{mod.tag}</Pill>
                      <Pill t={t}>{mod.difficulty}</Pill>
                      <Pill t={t}>{mod.duration}</Pill>
                    </div>
                    <h1 style={{ fontSize: isMobile ? 28 : 40, fontWeight:800, letterSpacing:-1, color:t.text1, lineHeight:1.05 }}>
                      <Calligraph>{mod.title}</Calligraph>
                    </h1>
                  </div>
                  <div style={{ position:"relative", flexShrink:0, paddingTop:4 }}>
                    <ProgressRing percent={pct} size={isMobile ? 52 : 62} stroke={3} t={t} />
                    <span style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:isMobile ? 10 : 12, fontWeight:700, color: pct===100 ? t.green : t.accent }}>
                      <Calligraph variant="number">{String(pct)}</Calligraph>%
                    </span>
                  </div>
                </div>

                {/* Tabs — horizontally scrollable on mobile */}
                <div style={{ display:"flex", gap:2, overflowX:"auto", paddingBottom:0, scrollbarWidth:"none" }}>
                  {["overview","tools","resources","assignments"].map(tab => (
                    <button key={tab} onClick={() => setActiveTab(tab)} style={{
                      padding: isMobile ? "8px 14px" : "9px 18px",
                      borderRadius:"8px 8px 0 0", whiteSpace:"nowrap",
                      fontSize:12, fontWeight:600, letterSpacing:0.3,
                      color: activeTab===tab ? t.accent : t.text2,
                      background: activeTab===tab ? t.accentBg : "transparent",
                      borderTop: `1px solid ${activeTab===tab ? t.accentBorder : "transparent"}`,
                      borderLeft: `1px solid ${activeTab===tab ? t.accentBorder : "transparent"}`,
                      borderRight: `1px solid ${activeTab===tab ? t.accentBorder : "transparent"}`,
                      borderBottom: "none",
                      transition:"background 0.15s, color 0.15s",
                      textTransform:"capitalize",
                    }}>{tab}</button>
                  ))}
                </div>
              </div>

              {/* Tab content */}
              <div style={{ padding: isMobile ? "24px 18px" : "36px 48px" }}>

                {activeTab === "overview" && (
                  <div style={{ maxWidth:660 }}>
                    <p style={{ fontSize:14.5, color:t.text2, lineHeight:1.72, marginBottom:22 }}>{mod.description}</p>
                    <div style={{
                      padding:"16px 20px", marginBottom:22, borderRadius:"0 12px 12px 0",
                      background: t.accentBg,
                      backdropFilter: t.blur, WebkitBackdropFilter: t.blur,
                      borderTop: `1px solid ${t.accentBorder}`,
                      borderRight: `1px solid ${t.accentBorder}`,
                      borderBottom: `1px solid ${t.accentBorder}`,
                      borderLeft: `3px solid ${t.accent}`,
                    }}>
                      <p style={{ fontSize:13.5, color:t.text1, lineHeight:1.65, fontStyle:"italic" }}>{mod.highlight}</p>
                    </div>
                    <GlassCard t={t} style={{ padding:22, marginBottom:26 }}>
                      <Label t={t} style={{ display:"block", marginBottom:8 }}>You walk away with</Label>
                      <div style={{ fontSize:13.5, color:t.text1, lineHeight:1.65 }}>{mod.outcome}</div>
                    </GlassCard>
                    <div style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
                      <button onClick={() => setActiveTab("assignments")} style={{
                        background: t.accent, color:"#000", padding:"10px 22px",
                        borderRadius:9, fontSize:12, fontWeight:700, letterSpacing:0.4,
                        boxShadow:`0 4px 18px ${t.accentBg}`,
                      }}>
                        View Assignments →
                      </button>
                      {pct < 100 && (
                        <button onClick={markComplete} style={{
                          background:t.glass, color:t.text2, padding:"10px 22px",
                          borderRadius:9, fontSize:12, fontWeight:600,
                          border:`1px solid ${t.border}`,
                          backdropFilter:t.blur, WebkitBackdropFilter:t.blur,
                        }}>
                          Mark Complete
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {activeTab === "tools" && (
                  <div style={{ maxWidth:660 }}>
                    <Label t={t} style={{ display:"block", marginBottom:18 }}>Tools used in this module</Label>
                    {mod.tools.map((tool, i) => (
                      <ResourceRow key={i} href={tool.url} icon={String(i+1).padStart(2,"0")} title={tool.name} sub={tool.desc} actionLabel="Open" t={t} />
                    ))}
                  </div>
                )}

                {activeTab === "resources" && (
                  <div style={{ maxWidth:700 }}>
                    <Label t={t} style={{ display:"block", marginBottom:14 }}>▶ Video Tutorials</Label>
                    {mod.videos.map((v, i) => (
                      <ResourceRow key={i} href={v.url} icon="▶" title={v.title} sub={`By ${v.channel}`} actionLabel="Watch" t={t} />
                    ))}
                    <Label t={t} style={{ display:"block", margin:"22px 0 14px" }}>◈ Docs & Written Guides</Label>
                    {mod.docs.map((d, i) => (
                      <ResourceRow key={i} href={d.url} icon="📄" title={d.title} actionLabel="Read" t={t} />
                    ))}
                  </div>
                )}

                {activeTab === "assignments" && (
                  <div style={{ maxWidth:660 }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
                      <Label t={t}>Activities & Assignments</Label>
                      <span style={{ fontSize:12, fontWeight:700, color: pct===100 ? t.green : t.accent }}>
                        <Calligraph variant="number">{String(mod.assignments.filter((_,i) => p[`a_${i}`]).length)}</Calligraph>/{mod.assignments.length} done
                      </span>
                    </div>
                    {mod.assignments.map((a, i) => {
                      const done = !!p[`a_${i}`];
                      return (
                        <GlassCard key={i} t={t} onClick={() => toggleAssignment(i)} style={{
                          display:"flex", alignItems:"flex-start", gap:14,
                          padding:"16px 18px", marginBottom:8,
                          background: done ? t.greenBg : t.glass,
                          boxShadow: `${t.shadow}, inset 0 0 0 1px ${done ? t.greenBorder : t.border}`,
                        }}>
                          <div style={{
                            width:20, height:20, minWidth:20, borderRadius:6, marginTop:1,
                            border:`1.5px solid ${done ? t.green : t.border}`,
                            background: done ? t.green : "transparent",
                            display:"flex", alignItems:"center", justifyContent:"center",
                            fontSize:11, color:"#000",
                            transition:"all 0.2s",
                          }}>{done && "✓"}</div>
                          <div>
                            <Label t={t} style={{ display:"block", marginBottom:4 }}>Task {String(i+1).padStart(2,"0")}</Label>
                            <div style={{ fontSize:13, color: done ? t.text3 : t.text1, lineHeight:1.6, textDecoration: done ? "line-through" : "none" }}>{a}</div>
                          </div>
                        </GlassCard>
                      );
                    })}

                    {pct === 100 && (
                      <GlassCard t={t} style={{ padding:24, marginTop:16, textAlign:"center", background:t.greenBg, boxShadow:`${t.shadow}, inset 0 0 0 1px ${t.greenBorder}` }}>
                        <div style={{ fontSize:28, marginBottom:8 }}>⚡</div>
                        <div style={{ fontSize:18, fontWeight:800, color:t.green, letterSpacing:-0.4, marginBottom:4 }}>Module Complete</div>
                        <div style={{ fontSize:12.5, color:t.text2 }}>All assignments done for {mod.title}</div>
                      </GlassCard>
                    )}

                    {mod.id < 9 && (
                      <button onClick={() => openModule(MODULES[mod.id])} style={{
                        marginTop:12, width:"100%",
                        background:t.glass, color:t.text2,
                        padding:"11px 18px", borderRadius:9,
                        border:`1px solid ${t.border}`, fontSize:12, fontWeight:600,
                        backdropFilter:t.blur, WebkitBackdropFilter:t.blur,
                        transition:"background 0.15s",
                      }}>
                        Next Module: {MODULES[mod.id].title} →
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })()}

        {/* COMMUNITY */}
        {activeSection === "community" && (
          <div className="page" style={{ padding: isMobile ? "24px 18px" : "44px 48px" }}>
            <Label t={t} accent style={{ display:"block", marginBottom:10 }}>Connect</Label>
            <h1 style={{ fontSize: isMobile ? 32 : 40, fontWeight:800, letterSpacing:-1, color:t.text1, marginBottom:10 }}>
              <Calligraph>Community</Calligraph>
            </h1>
            <p style={{ fontSize:14, color:t.text2, marginBottom:36, maxWidth:460, lineHeight:1.65 }}>
              Share your progress, get feedback, find collaborators. The 3D art community is large and supportive.
            </p>
            <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill,minmax(290px,1fr))", gap:12 }}>
              {COMMUNITY.map((c, i) => (
                <GlassCard key={i} t={t} as="a" href={c.url} target="_blank" rel="noreferrer" style={{ display:"block", padding:22 }}>
                  <div style={{ fontSize:26, marginBottom:10 }}>{c.icon}</div>
                  <div style={{ fontSize:15, fontWeight:700, color:t.text1, marginBottom:6 }}>{c.name}</div>
                  <div style={{ fontSize:12.5, color:t.text2, lineHeight:1.55, marginBottom:14 }}>{c.desc}</div>
                  <span style={{ fontSize:11, fontWeight:600, color:t.accent }}>Join ↗</span>
                </GlassCard>
              ))}
            </div>
          </div>
        )}

        {/* LEARNING PATHS */}
        {activeSection === "resources" && (
          <div className="page" style={{ padding: isMobile ? "24px 18px" : "44px 48px" }}>
            <Label t={t} accent style={{ display:"block", marginBottom:10 }}>Foundations</Label>
            <h1 style={{ fontSize: isMobile ? 32 : 40, fontWeight:800, letterSpacing:-1, color:t.text1, marginBottom:10 }}>
              <Calligraph>Learning Paths</Calligraph>
            </h1>
            <p style={{ fontSize:14, color:t.text2, marginBottom:36, maxWidth:500, lineHeight:1.65 }}>
              The best free educators for your Blender foundation. Ordered beginner → advanced.
            </p>
            <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fill,minmax(300px,1fr))", gap:12, marginBottom:40 }}>
              {LEARNING_PATHS.map((lp, i) => (
                <GlassCard key={i} t={t} as="a" href={lp.url} target="_blank" rel="noreferrer" style={{ display:"block", padding:22 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                    <div style={{ fontSize:14, fontWeight:700, color:t.text1 }}>{lp.name}</div>
                    <Pill t={t} style={{ marginLeft:8, flexShrink:0 }}>{lp.level}</Pill>
                  </div>
                  <div style={{ fontSize:12.5, color:t.text2, lineHeight:1.55, marginBottom:14 }}>{lp.desc}</div>
                  <span style={{ fontSize:11, fontWeight:600, color:t.accent }}>Visit ↗</span>
                </GlassCard>
              ))}
            </div>

            <GlassCard t={t} style={{ padding: isMobile ? 22 : 30 }}>
              <Label t={t} accent style={{ display:"block", marginBottom:18 }}>⚡ Recommended Learning Order</Label>
              {[
                { step:"01", action:"Blender Guru Donut Series", note:"Interface, core tools, absolute beginner start" },
                { step:"02", action:"Grant Abbitt — Get Good at Blender", note:"Fundamentals reinforcement, game-art focus" },
                { step:"03", action:"Start FORGE 3D Module 1–2", note:"AI concept + 3D generation while learning basics" },
                { step:"04", action:"Joey Carlino — Character from Scratch", note:"Character modeling foundation" },
                { step:"05", action:"FORGE 3D Modules 3–6", note:"Sculpt, retopo, UV, bake with your own character" },
                { step:"06", action:"CGDive — Rigging Learning Path", note:"Deep rigging before attempting Module 8" },
                { step:"07", action:"FORGE 3D Modules 7–9", note:"Texture, rig, export — the full finish line" },
              ].map((s, i) => (
                <div key={i} style={{ display:"flex", gap:18, padding:"12px 0", borderBottom: i<6 ? `1px solid ${t.border}` : "none" }}>
                  <div style={{ fontSize:22, fontWeight:800, color:t.accentBg, minWidth:32, letterSpacing:-1 }}>
                    <Calligraph variant="number">{s.step}</Calligraph>
                  </div>
                  <div>
                    <div style={{ fontSize:13.5, fontWeight:600, color:t.text1 }}>{s.action}</div>
                    <div style={{ fontSize:12, color:t.text2, marginTop:2 }}>{s.note}</div>
                  </div>
                </div>
              ))}
            </GlassCard>
          </div>
        )}
      </main>

      {/* Mobile bottom nav */}
      {isMobile && <MobileNav />}
    </div>
  );
}
