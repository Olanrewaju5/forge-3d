import { useState, useEffect, useCallback } from "react";

const MODULES = [
  {
    id: 1,
    code: "M01",
    title: "Concept Development",
    tag: "Foundation",
    tagColor: "#F59E0B",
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
    tagColor: "#EF4444",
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
    tagColor: "#F97316",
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
    tagColor: "#F97316",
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
    tagColor: "#F97316",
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
    tagColor: "#8B5CF6",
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
    tagColor: "#10B981",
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
    tagColor: "#3B82F6",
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
    tagColor: "#EC4899",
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

function ProgressRing({ percent, size = 44, stroke = 3 }) {
  const r = (size - stroke * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (percent / 100) * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke={percent === 100 ? "#22c55e" : "#F59E0B"}
        strokeWidth={stroke} strokeDasharray={circ} strokeDashoffset={offset}
        strokeLinecap="round" style={{ transition: "stroke-dashoffset 0.6s cubic-bezier(0.34,1.56,0.64,1)" }}
      />
    </svg>
  );
}

function GrainOverlay() {
  return (
    <svg style={{ position: "fixed", inset: 0, width: "100vw", height: "100vh", pointerEvents: "none", zIndex: 0, opacity: 0.035 }} xmlns="http://www.w3.org/2000/svg">
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  );
}

export default function LMS() {
  const [activeSection, setActiveSection] = useState("dashboard");
  const [activeModule, setActiveModule] = useState(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [progress, setProgress] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lms_progress_v2");
      if (saved) setProgress(JSON.parse(saved));
    } catch {}
  }, []);

  const saveProgress = useCallback((newProgress) => {
    setProgress(newProgress);
    try { localStorage.setItem("lms_progress_v2", JSON.stringify(newProgress)); } catch {}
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

  const totalProgress = Math.round(MODULES.reduce((sum, m) => sum + getModuleProgress(m.id), 0) / MODULES.length);
  const completedModules = MODULES.filter(m => getModuleProgress(m.id) === 100).length;

  const openModule = (mod) => { setActiveModule(mod); setActiveSection("module"); setActiveTab("overview"); };

  return (
    <div style={{ display: "flex", height: "100vh", background: "#0a0a0a", fontFamily: "'Bebas Neue', 'Impact', sans-serif", color: "#e5e5e5", overflow: "hidden", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #111; } ::-webkit-scrollbar-thumb { background: #333; border-radius: 2px; }
        .lms-btn { cursor: pointer; border: none; background: none; color: inherit; font-family: inherit; }
        .mod-card:hover { border-color: rgba(245,158,11,0.4) !important; transform: translateY(-2px); }
        .mod-card { transition: all 0.2s ease; }
        .nav-item:hover { background: rgba(255,255,255,0.06) !important; }
        .nav-item.active { background: rgba(245,158,11,0.12) !important; border-left: 2px solid #F59E0B !important; }
        .tab-btn:hover { background: rgba(255,255,255,0.05) !important; }
        .tab-btn.active { background: rgba(245,158,11,0.15) !important; color: #F59E0B !important; }
        .resource-link:hover { background: rgba(255,255,255,0.06) !important; }
        .assign-item { transition: background 0.15s; }
        .assign-item:hover { background: rgba(255,255,255,0.04) !important; }
        .comm-card:hover { border-color: rgba(245,158,11,0.3) !important; background: rgba(245,158,11,0.04) !important; }
        .path-card:hover { border-color: rgba(59,130,246,0.4) !important; }
        .pill { display: inline-block; padding: 2px 10px; border-radius: 20px; font-size: 11px; font-family: 'Space Mono', monospace; font-weight: 700; letter-spacing: 0.5px; }
      `}</style>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap" />

      <GrainOverlay />

      {/* Sidebar */}
      <aside style={{
        width: sidebarOpen ? 260 : 60, minWidth: sidebarOpen ? 260 : 60,
        background: "#0f0f0f", borderRight: "1px solid rgba(255,255,255,0.07)",
        display: "flex", flexDirection: "column", zIndex: 10, transition: "width 0.3s ease, min-width 0.3s ease", overflow: "hidden",
      }}>
        {/* Logo */}
        <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.07)", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 32, height: 32, minWidth: 32, background: "linear-gradient(135deg,#F59E0B,#dc2626)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 900 }}>⚡</div>
          {sidebarOpen && (
            <div>
              <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 15, letterSpacing: 2, color: "#fff", lineHeight: 1 }}>FORGE 3D</div>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#666", letterSpacing: 1 }}>AI CHARACTER PIPELINE</div>
            </div>
          )}
        </div>

        {/* Toggle */}
        <button className="lms-btn" onClick={() => setSidebarOpen(v => !v)} style={{ padding: "10px 16px", display: "flex", alignItems: "center", justifyContent: sidebarOpen ? "flex-end" : "center", color: "#555", fontSize: 18 }}>
          {sidebarOpen ? "◀" : "▶"}
        </button>

        {/* Nav */}
        <nav style={{ flex: 1, padding: "8px 8px", overflowY: "auto" }}>
          {[
            { id: "dashboard", label: "Dashboard", icon: "⊞" },
            { id: "modules", label: "All Modules", icon: "◈" },
            { id: "community", label: "Community", icon: "◉" },
            { id: "resources", label: "Learning Paths", icon: "◎" },
          ].map(item => (
            <button key={item.id} className={`lms-btn nav-item ${activeSection === item.id ? "active" : ""}`}
              onClick={() => { setActiveSection(item.id); setActiveModule(null); }}
              style={{ width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "10px 12px", borderRadius: 6, borderLeft: "2px solid transparent", marginBottom: 2, cursor: "pointer", textAlign: "left" }}>
              <span style={{ fontSize: 16, minWidth: 20, textAlign: "center" }}>{item.icon}</span>
              {sidebarOpen && <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, color: "#ccc", whiteSpace: "nowrap" }}>{item.label}</span>}
            </button>
          ))}

          {sidebarOpen && <div style={{ margin: "16px 0 8px", padding: "0 12px", fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555", letterSpacing: 1.5 }}>MODULES</div>}

          {MODULES.map(mod => {
            const pct = getModuleProgress(mod.id);
            const isActive = activeModule?.id === mod.id;
            return (
              <button key={mod.id} className={`lms-btn nav-item ${isActive ? "active" : ""}`}
                onClick={() => openModule(mod)}
                style={{ width: "100%", display: "flex", alignItems: "center", gap: sidebarOpen ? 10 : 0, justifyContent: sidebarOpen ? "flex-start" : "center", padding: "8px 12px", borderRadius: 6, borderLeft: "2px solid transparent", marginBottom: 2, cursor: "pointer" }}>
                <div style={{ position: "relative", minWidth: 28, width: 28, height: 28 }}>
                  <ProgressRing percent={pct} size={28} stroke={2} />
                  <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Mono',monospace", fontSize: 7, color: pct === 100 ? "#22c55e" : "#888" }}>{String(mod.id).padStart(2,"0")}</span>
                </div>
                {sidebarOpen && <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: pct === 100 ? "#22c55e" : "#aaa", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 150 }}>{mod.title}</span>}
              </button>
            );
          })}
        </nav>

        {/* Progress footer */}
        {sidebarOpen && (
          <div style={{ padding: 16, borderTop: "1px solid rgba(255,255,255,0.07)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#666", letterSpacing: 1 }}>OVERALL PROGRESS</span>
              <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#F59E0B" }}>{totalProgress}%</span>
            </div>
            <div style={{ height: 3, background: "rgba(255,255,255,0.08)", borderRadius: 2 }}>
              <div style={{ height: "100%", width: `${totalProgress}%`, background: "linear-gradient(90deg,#F59E0B,#dc2626)", borderRadius: 2, transition: "width 0.5s ease" }} />
            </div>
          </div>
        )}
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, overflowY: "auto", position: "relative" }}>
        {/* Ambient bg effect */}
        <div style={{ position: "fixed", top: 0, right: 0, width: 600, height: 600, background: "radial-gradient(ellipse at 80% 20%, rgba(245,158,11,0.04) 0%, transparent 60%)", pointerEvents: "none", zIndex: 0 }} />

        <div style={{ position: "relative", zIndex: 1 }}>
          {/* DASHBOARD */}
          {activeSection === "dashboard" && (
            <div style={{ padding: "40px 48px" }}>
              <div style={{ marginBottom: 40 }}>
                <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#F59E0B", letterSpacing: 3, marginBottom: 8 }}>WELCOME BACK</div>
                <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 52, color: "#fff", letterSpacing: 3, lineHeight: 1, marginBottom: 12 }}>FORGE 3D ACADEMY</h1>
                <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 15, color: "#888", maxWidth: 560, lineHeight: 1.6 }}>
                  The complete AI-assisted character pipeline — from concept to game engine. 9 modules, 100% free resources, real production skills.
                </p>
              </div>

              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 48 }}>
                {[
                  { label: "MODULES", value: "09", sub: "total", color: "#F59E0B" },
                  { label: "COMPLETED", value: String(completedModules).padStart(2,"0"), sub: "modules", color: "#22c55e" },
                  { label: "PROGRESS", value: `${totalProgress}%`, sub: "overall", color: "#3b82f6" },
                  { label: "FREE", value: "100%", sub: "all resources", color: "#ec4899" },
                ].map(stat => (
                  <div key={stat.label} style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: "20px 24px" }}>
                    <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555", letterSpacing: 2, marginBottom: 8 }}>{stat.label}</div>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 40, color: stat.color, lineHeight: 1 }}>{stat.value}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#666", marginTop: 4 }}>{stat.sub}</div>
                  </div>
                ))}
              </div>

              {/* Module Grid */}
              <div style={{ marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h2 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#fff", letterSpacing: 2 }}>COURSE MODULES</h2>
                <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#555" }}>CLICK TO ENTER MODULE</span>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 16 }}>
                {MODULES.map(mod => {
                  const pct = getModuleProgress(mod.id);
                  return (
                    <div key={mod.id} className="mod-card" onClick={() => openModule(mod)}
                      style={{ background: "#111", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 24, cursor: "pointer", position: "relative", overflow: "hidden" }}>
                      {pct === 100 && <div style={{ position: "absolute", top: 12, right: 12, fontFamily: "'Space Mono',monospace", fontSize: 9, background: "rgba(34,197,94,0.15)", color: "#22c55e", padding: "3px 8px", borderRadius: 20, letterSpacing: 1 }}>COMPLETE</div>}
                      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
                        <div>
                          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555", letterSpacing: 2, marginBottom: 6 }}>{mod.code}</div>
                          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#fff", letterSpacing: 1.5, lineHeight: 1 }}>{mod.title.toUpperCase()}</div>
                        </div>
                        <ProgressRing percent={pct} size={44} stroke={3} />
                      </div>
                      <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.5, marginBottom: 16, minHeight: 52 }}>
                        {mod.description.slice(0, 100)}...
                      </p>
                      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                        <span className="pill" style={{ background: `${mod.tagColor}18`, color: mod.tagColor, border: `1px solid ${mod.tagColor}40` }}>{mod.tag}</span>
                        <span className="pill" style={{ background: "rgba(255,255,255,0.04)", color: "#666", border: "1px solid rgba(255,255,255,0.08)" }}>{mod.duration}</span>
                        <span className="pill" style={{ background: "rgba(255,255,255,0.04)", color: "#666", border: "1px solid rgba(255,255,255,0.08)" }}>{mod.difficulty}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ALL MODULES */}
          {activeSection === "modules" && (
            <div style={{ padding: "40px 48px" }}>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#F59E0B", letterSpacing: 3, marginBottom: 8 }}>CURRICULUM</div>
              <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 44, color: "#fff", letterSpacing: 3, marginBottom: 32 }}>ALL MODULES</h1>
              {MODULES.map((mod, i) => {
                const pct = getModuleProgress(mod.id);
                return (
                  <div key={mod.id} className="mod-card" onClick={() => openModule(mod)}
                    style={{ background: "#111", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, padding: "20px 24px", marginBottom: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 24 }}>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 32, color: "rgba(255,255,255,0.15)", minWidth: 48 }}>{String(i + 1).padStart(2, "0")}</div>
                    <ProgressRing percent={pct} size={40} stroke={2.5} />
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                        <span style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "#fff", letterSpacing: 1.5 }}>{mod.title.toUpperCase()}</span>
                        <span className="pill" style={{ background: `${mod.tagColor}18`, color: mod.tagColor, border: `1px solid ${mod.tagColor}40` }}>{mod.tag}</span>
                      </div>
                      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#666" }}>{mod.outcome}</div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: pct === 100 ? "#22c55e" : "#F59E0B" }}>{pct}%</div>
                      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#555", marginTop: 2 }}>{mod.duration}</div>
                    </div>
                  </div>
                );
              })}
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
              const allDone = mod.assignments.every((_, i) => updated[`a_${i}`]);
              if (allDone) updated.completed = true; else delete updated.completed;
              saveProgress({ ...progress, [mod.id]: updated });
            };

            const markComplete = () => {
              const updated = { ...(progress[mod.id] || {}) };
              updated.completed = true;
              mod.assignments.forEach((_, i) => { updated[`a_${i}`] = true; });
              saveProgress({ ...progress, [mod.id]: updated });
            };

            return (
              <div>
                {/* Module Header */}
                <div style={{ background: "#0e0e0e", borderBottom: "1px solid rgba(255,255,255,0.07)", padding: "32px 48px 0" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 24, marginBottom: 24 }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                        <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555", letterSpacing: 2 }}>{mod.code}</span>
                        <span className="pill" style={{ background: `${mod.tagColor}18`, color: mod.tagColor, border: `1px solid ${mod.tagColor}40` }}>{mod.tag}</span>
                        <span className="pill" style={{ background: "rgba(255,255,255,0.04)", color: "#666", border: "1px solid rgba(255,255,255,0.08)" }}>{mod.difficulty}</span>
                        <span className="pill" style={{ background: "rgba(255,255,255,0.04)", color: "#666", border: "1px solid rgba(255,255,255,0.08)" }}>{mod.duration}</span>
                      </div>
                      <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 48, color: "#fff", letterSpacing: 3, lineHeight: 1 }}>{mod.title.toUpperCase()}</h1>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
                      <ProgressRing percent={pct} size={64} stroke={4} />
                      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 10, color: pct === 100 ? "#22c55e" : "#F59E0B" }}>{pct}%</div>
                    </div>
                  </div>

                  {/* Tabs */}
                  <div style={{ display: "flex", gap: 4 }}>
                    {["overview","tools","resources","assignments"].map(tab => (
                      <button key={tab} className={`lms-btn tab-btn ${activeTab === tab ? "active" : ""}`}
                        onClick={() => setActiveTab(tab)}
                        style={{ padding: "10px 20px", borderRadius: "6px 6px 0 0", fontFamily: "'Space Mono',monospace", fontSize: 10, color: "#666", letterSpacing: 1, cursor: "pointer", textTransform: "uppercase" }}>
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <div style={{ padding: "36px 48px" }}>
                  {activeTab === "overview" && (
                    <div style={{ maxWidth: 680 }}>
                      <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 15, color: "#bbb", lineHeight: 1.7, marginBottom: 24 }}>{mod.description}</p>
                      <div style={{ background: `${mod.tagColor}0d`, border: `1px solid ${mod.tagColor}30`, borderLeft: `3px solid ${mod.tagColor}`, borderRadius: "0 8px 8px 0", padding: "16px 20px", marginBottom: 32 }}>
                        <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#ddd", lineHeight: 1.6, fontStyle: "italic" }}>{mod.highlight}</p>
                      </div>
                      <div style={{ background: "#141414", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 10, padding: 24, marginBottom: 32 }}>
                        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555", letterSpacing: 2, marginBottom: 12 }}>YOU WALK AWAY WITH</div>
                        <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#ddd", lineHeight: 1.6 }}>{mod.outcome}</div>
                      </div>
                      <div style={{ display: "flex", gap: 12 }}>
                        <button className="lms-btn" onClick={() => setActiveTab("assignments")}
                          style={{ background: `${mod.tagColor}`, color: "#000", padding: "12px 24px", borderRadius: 6, fontFamily: "'Space Mono',monospace", fontSize: 11, fontWeight: 700, letterSpacing: 1, cursor: "pointer" }}>
                          VIEW ASSIGNMENTS →
                        </button>
                        {pct < 100 && (
                          <button className="lms-btn" onClick={markComplete}
                            style={{ background: "rgba(255,255,255,0.05)", color: "#888", padding: "12px 24px", borderRadius: 6, fontFamily: "'Space Mono',monospace", fontSize: 11, letterSpacing: 1, cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)" }}>
                            MARK COMPLETE
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {activeTab === "tools" && (
                    <div style={{ maxWidth: 680 }}>
                      <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555", letterSpacing: 2, marginBottom: 20 }}>TOOLS USED IN THIS MODULE</div>
                      {mod.tools.map((tool, i) => (
                        <a key={i} href={tool.url} target="_blank" rel="noreferrer" className="resource-link"
                          style={{ display: "flex", alignItems: "center", gap: 16, padding: "16px 20px", background: "#111", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 8, marginBottom: 10, textDecoration: "none", cursor: "pointer" }}>
                          <div style={{ width: 36, height: 36, background: `${mod.tagColor}15`, border: `1px solid ${mod.tagColor}30`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Space Mono',monospace", fontSize: 9, color: mod.tagColor }}>
                            {String(i + 1).padStart(2, "0")}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 500, color: "#ddd", marginBottom: 3 }}>{tool.name}</div>
                            <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#666" }}>{tool.desc}</div>
                          </div>
                          <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: mod.tagColor, opacity: 0.7 }}>OPEN ↗</div>
                        </a>
                      ))}
                    </div>
                  )}

                  {activeTab === "resources" && (
                    <div style={{ maxWidth: 720 }}>
                      <div style={{ marginBottom: 32 }}>
                        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555", letterSpacing: 2, marginBottom: 16 }}>▶ VIDEO TUTORIALS</div>
                        {mod.videos.map((v, i) => (
                          <a key={i} href={v.url} target="_blank" rel="noreferrer" className="resource-link"
                            style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 18px", background: "#111", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 8, marginBottom: 8, textDecoration: "none" }}>
                            <div style={{ width: 32, height: 32, background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.2)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>▶</div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, color: "#ddd" }}>{v.title}</div>
                              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, color: "#666", marginTop: 2 }}>By {v.channel}</div>
                            </div>
                            <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555" }}>WATCH ↗</span>
                          </a>
                        ))}
                      </div>

                      <div>
                        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555", letterSpacing: 2, marginBottom: 16 }}>◈ DOCS & WRITTEN GUIDES</div>
                        {mod.docs.map((d, i) => (
                          <a key={i} href={d.url} target="_blank" rel="noreferrer" className="resource-link"
                            style={{ display: "flex", alignItems: "center", gap: 16, padding: "14px 18px", background: "#111", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 8, marginBottom: 8, textDecoration: "none" }}>
                            <div style={{ width: 32, height: 32, background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>📄</div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, fontWeight: 500, color: "#ddd" }}>{d.title}</div>
                            </div>
                            <span style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555" }}>READ ↗</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "assignments" && (
                    <div style={{ maxWidth: 680 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555", letterSpacing: 2 }}>ACTIVITIES & ASSIGNMENTS</div>
                        <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: pct === 100 ? "#22c55e" : "#F59E0B" }}>
                          {mod.assignments.filter((_, i) => (p[`a_${i}`])).length}/{mod.assignments.length} DONE
                        </div>
                      </div>
                      {mod.assignments.map((a, i) => {
                        const done = !!p[`a_${i}`];
                        return (
                          <div key={i} className="assign-item" onClick={() => toggleAssignment(i)}
                            style={{ display: "flex", alignItems: "flex-start", gap: 16, padding: "18px 20px", background: done ? "rgba(34,197,94,0.06)" : "#111", border: `1px solid ${done ? "rgba(34,197,94,0.2)" : "rgba(255,255,255,0.07)"}`, borderRadius: 8, marginBottom: 10, cursor: "pointer" }}>
                            <div style={{ width: 24, height: 24, minWidth: 24, borderRadius: 4, border: `2px solid ${done ? "#22c55e" : "rgba(255,255,255,0.2)"}`, background: done ? "#22c55e" : "transparent", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, marginTop: 1, transition: "all 0.2s" }}>
                              {done && "✓"}
                            </div>
                            <div>
                              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#555", marginBottom: 4, letterSpacing: 1 }}>TASK {String(i + 1).padStart(2, "0")}</div>
                              <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: done ? "#888" : "#ccc", lineHeight: 1.6, textDecoration: done ? "line-through" : "none" }}>{a}</div>
                            </div>
                          </div>
                        );
                      })}

                      {pct === 100 && (
                        <div style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.25)", borderRadius: 10, padding: 24, marginTop: 16, textAlign: "center" }}>
                          <div style={{ fontSize: 32, marginBottom: 8 }}>⚡</div>
                          <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 22, color: "#22c55e", letterSpacing: 2 }}>MODULE COMPLETE</div>
                          <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 13, color: "#666", marginTop: 4 }}>You've completed all assignments for {mod.title}</div>
                        </div>
                      )}

                      {mod.id < 9 && (
                        <button className="lms-btn" onClick={() => openModule(MODULES[mod.id])}
                          style={{ marginTop: 16, background: "rgba(255,255,255,0.04)", color: "#888", padding: "12px 20px", borderRadius: 6, border: "1px solid rgba(255,255,255,0.08)", fontFamily: "'Space Mono',monospace", fontSize: 10, letterSpacing: 1, cursor: "pointer", width: "100%" }}>
                          NEXT MODULE: {MODULES[mod.id].title.toUpperCase()} →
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
            <div style={{ padding: "40px 48px" }}>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#F59E0B", letterSpacing: 3, marginBottom: 8 }}>CONNECT</div>
              <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 44, color: "#fff", letterSpacing: 3, marginBottom: 8 }}>COMMUNITY</h1>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#666", marginBottom: 40, maxWidth: 500 }}>Share your progress, get feedback, find collaborators. The 3D art community is large, supportive, and always looking for serious learners.</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
                {COMMUNITY.map((c, i) => (
                  <a key={i} href={c.url} target="_blank" rel="noreferrer" className="comm-card"
                    style={{ display: "block", background: "#111", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 24, textDecoration: "none", transition: "all 0.2s" }}>
                    <div style={{ fontSize: 28, marginBottom: 12 }}>{c.icon}</div>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 18, color: "#fff", letterSpacing: 1.5, marginBottom: 8 }}>{c.name.toUpperCase()}</div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.5 }}>{c.desc}</div>
                    <div style={{ marginTop: 16, fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#F59E0B", letterSpacing: 1 }}>JOIN ↗</div>
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* LEARNING PATHS */}
          {activeSection === "resources" && (
            <div style={{ padding: "40px 48px" }}>
              <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 11, color: "#F59E0B", letterSpacing: 3, marginBottom: 8 }}>FOUNDATIONS</div>
              <h1 style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 44, color: "#fff", letterSpacing: 3, marginBottom: 8 }}>LEARNING PATHS</h1>
              <p style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, color: "#666", marginBottom: 40, maxWidth: 520 }}>
                These are the best free educators to build your Blender foundation before and alongside this course. Ordered beginner → advanced.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 16, marginBottom: 48 }}>
                {LEARNING_PATHS.map((lp, i) => (
                  <a key={i} href={lp.url} target="_blank" rel="noreferrer" className="path-card"
                    style={{ display: "block", background: "#111", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 24, textDecoration: "none", transition: "all 0.2s" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                      <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 17, color: "#fff", letterSpacing: 1 }}>{lp.name.toUpperCase()}</div>
                      <span className="pill" style={{ background: "rgba(59,130,246,0.12)", color: "#3b82f6", border: "1px solid rgba(59,130,246,0.25)", flexShrink: 0, marginLeft: 8 }}>{lp.level}</span>
                    </div>
                    <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#777", lineHeight: 1.5 }}>{lp.desc}</div>
                    <div style={{ marginTop: 16, fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#3b82f6", letterSpacing: 1 }}>VISIT ↗</div>
                  </a>
                ))}
              </div>

              {/* Recommended Path */}
              <div style={{ background: "#111", border: "1px solid rgba(245,158,11,0.2)", borderRadius: 12, padding: 32 }}>
                <div style={{ fontFamily: "'Space Mono',monospace", fontSize: 9, color: "#F59E0B", letterSpacing: 2, marginBottom: 16 }}>⚡ RECOMMENDED LEARNING ORDER</div>
                {[
                  { step: "01", action: "Blender Guru Donut Series", note: "Interface, core tools, absolute beginner start" },
                  { step: "02", action: "Grant Abbitt — Get Good at Blender", note: "Fundamentals reinforcement, game-art focus" },
                  { step: "03", action: "Start FORGE 3D Module 1–2", note: "AI concept + 3D generation while learning Blender basics" },
                  { step: "04", action: "Joey Carlino — Character from Scratch", note: "Character modeling foundation" },
                  { step: "05", action: "FORGE 3D Modules 3–6", note: "Sculpt, retopo, UV, bake with your own character" },
                  { step: "06", action: "CGDive — Rigging Learning Path", note: "Deep rigging before attempting Module 8" },
                  { step: "07", action: "FORGE 3D Modules 7–9", note: "Texture, rig, export — the full finish line" },
                ].map((s, i) => (
                  <div key={i} style={{ display: "flex", gap: 20, padding: "14px 0", borderBottom: i < 6 ? "1px solid rgba(255,255,255,0.05)" : "none" }}>
                    <div style={{ fontFamily: "'Bebas Neue',sans-serif", fontSize: 28, color: "rgba(245,158,11,0.3)", minWidth: 40 }}>{s.step}</div>
                    <div>
                      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 14, fontWeight: 500, color: "#ddd" }}>{s.action}</div>
                      <div style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 12, color: "#666", marginTop: 3 }}>{s.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
