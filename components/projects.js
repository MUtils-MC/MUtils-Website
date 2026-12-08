const img = (id, file) => `/images/projects/${id}/${file}`

const projects = [
    {
        id: "challenge", name: "Challenges", href: "/ch/info", group: "gameplay",
        line: "Challenges, Randomizer and more, from fun to brutal.",
        description: "60+ Minecraft challenges for Paper servers: Randomizer, MLG, Chunk Decay, Force challenges and more, all common ones free to use.",
        platforms: ["Paper", "Purpur"], modrinth: "challenge", github: "https://github.com/MUtils-MC/MChallenge",
        icon: img("challenge", "icon.webp"), bare: true, shot: img("challenge", "banner.webp"),
    },
    {
        id: "timer", name: "Timer", href: "/timer", group: "gameplay",
        line: "Fully customizable timer with designs, goals and rules.",
        description: "Fully customizable Minecraft timer plugin for Paper: count up or down, custom designs, goals and rules, plus personal timers for every player.",
        platforms: ["Paper", "Purpur"], modrinth: "timer", github: "https://github.com/MUtils-MC/MTimer",
        icon: img("timer", "icon.webp"), bare: true, shot: img("timer", "menu.png"),
    },
    {
        id: "veinminer", name: "Veinminer", href: "/veinminer", group: "gameplay",
        line: "Mine a single ore and the whole vein follows.",
        description: "Veinminer for Minecraft: mine one ore and the whole vein follows. Highly configurable mod, plugin and datapack for Fabric, Paper and NeoForge.",
        platforms: ["Fabric", "Paper", "NeoForge", "Datapack"], modrinth: "veinminer", github: "https://github.com/MiraculixxT/Veinminer",
        icon: img("veinminer", "icon.png"), shot: img("veinminer", "banner.png"), pixel: true,
    },
    {
        id: "show-my-world", name: "Show My World", href: "/show-my-world", group: "world",
        line: "Your worlds as the title screen panorama.",
        description: "Show My World turns your Minecraft worlds and servers into the title screen panorama. Client side mod for Fabric, NeoForge and Quilt.",
        platforms: ["Fabric", "NeoForge", "Quilt"], modrinth: "show-my-world", github: "https://github.com/MiraculixxT/Worlds",
        icon: img("show-my-world", "icon.webp"), shot: img("show-my-world", "preview.webp"),
    },
    {
        id: "chunk-editor", name: "Chunk Editor", href: "/chunk-editor", group: "world",
        line: "An MCA-Selector like chunk map, right in game.",
        description: "In-game Minecraft chunk editor like MCA Selector: view, select, delete, export and import chunks with heatmaps. Mod for Fabric, NeoForge and Quilt.",
        platforms: ["Fabric", "NeoForge", "Quilt"], modrinth: "mca-selector", github: "https://github.com/MiraculixxT/Worlds/tree/main/worlds-editor",
        icon: img("chunk-editor", "icon.webp"), shot: img("chunk-editor", "edit.webp"),
    },
]

export const modrinthUrl = (p) => `https://modrinth.com/project/${p.modrinth}`
export const byId = (id) => projects.find(p => p.id === id)
export default projects
