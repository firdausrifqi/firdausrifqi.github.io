/**
 * Portfolio Data — Muhamad Rifqi Firdaus
 * ------------------------------------------------------------
 * Edit any game title, Roblox link, visit count, thumbnail path,
 * or description right here. No build step required.
 *
 * Thumbnail images live in: ./assets/games/
 * CV PDF lives in:          ./assets/Muhamad-Rifqi-Firdaus-CV.pdf
 */
window.PORTFOLIO_DATA = {
  profile: {
    name: "Muhamad Rifqi Firdaus",
    role: "Roblox Game Developer & Lead Programmer",
    location: "Indonesia (Remote, UTC+7)",
    email: "firdausrifqi123@gmail.com",
    phone: "+62 822-1453-6095",
    discord: "xkius",
    linkedin: "https://linkedin.com/in/firdausrifqi",
    cvPdf: "./assets/Muhamad-Rifqi-Firdaus-CV.pdf",
    headline: "Building scalable Roblox games and gameplay systems at 65M+ visits.",
    summary:
      "Computer Engineering graduate with 4+ years of full-time experience in Lua/Luau, Roblox Studio, and Rojo. I architect gameplay frameworks, backend player databases, progression loops, and server-side anti-cheat across live commercial titles.",
    stats: [
      { value: "65M+", label: "Total Roblox visits" },
      { value: "10+", label: "Commercial & beta titles" },
      { value: "4+ yrs", label: "Full-time Luau & Rojo" },
      { value: "80%+", label: "Exploit reduction" }
    ]
  },

  // Primary flagship highlighted in the Hero stage
  flagship: {
    title: "Incorails | Alpha",
    studio: "IndoConnect Transport",
    role: "Lead Programmer",
    period: "Feb 2025 - Present",
    visits: "61.8M+ Visits",
    category: "Simulation",
    url: "https://www.roblox.com/games/15216188831",
    thumbnail: "./assets/games/incorails-alpha.png",
    verified: true,
    built:
      "Architected core technical game frameworks, spearheaded Lua/Luau train and railway simulation mechanics, delegated engineering tasks, and ran 100% of team code reviews.",
    tags: ["Lua/Luau", "Technical Framework", "Code Reviews", "Railway Simulation"]
  },

  // Shipped Roblox titles ordered by studio (newest to oldest)
  studioOrder: [
    { id: "Losi Studio", label: "Losi Studio", period: "Apr 2026 - Present", role: "Roblox Game Developer" },
    { id: "DumbWays ID", label: "DumbWays ID", period: "Jan 2024 - Feb 2026", role: "Roblox Game Developer" },
    { id: "HH Games Studio", label: "HH Games Studio", period: "May 2022 - Oct 2023", role: "Roblox & Mobile Game Developer" }
  ],

  games: [
    // 1. Losi Studio (newest)
    {
      title: "HOTEL ANOMALY",
      studioGroup: "Losi Studio",
      studio: "Losi Studio",
      role: "Roblox Game Developer",
      period: "Apr 2026 - Present",
      visits: "376K+ Visits",
      category: "Horror & Mystery",
      url: "https://www.roblox.com/games/70575351571626",
      thumbnail: "./assets/games/the-jail-hotel-anomaly.png",
      verified: true,
      built:
        "Implemented core gameplay loops, backend player data schemas using Rojo, and server-side validation checks for live updates.",
      tags: ["Luau & Rojo", "Server Security", "Live Updates"]
    },
    {
      title: "Fish And Monsters!",
      studioGroup: "Losi Studio",
      studio: "Losi Studio",
      role: "Roblox Game Developer",
      period: "Apr 2026 - Present",
      visits: "2.3M+ Visits",
      category: "Adventure",
      url: "https://www.roblox.com/games/111385005478215",
      thumbnail: "./assets/games/fish-and-monsters.png",
      verified: true,
      built:
        "Engineered core gameplay mechanics, persistent backend player database schemas in Luau/Rojo, and server-side anti-cheat validation reducing exploiting by 80%+.",
      tags: ["Luau & Rojo", "Player Database", "Anti-Cheat"]
    },
    {
      title: "Ride Brainrot For Brainrots!",
      studioGroup: "Losi Studio",
      studio: "Losi Studio",
      role: "Roblox Game Developer",
      period: "Apr 2026 - Present",
      visits: "1.5M+ Visits",
      category: "Adventure",
      url: "https://www.roblox.com/games/78762878926445/Ride-Brainrot-For-Brainrots",
      thumbnail: "./assets/games/ride-brainrot-for-brainrots.jpg",
      verified: true,
      built:
        "Engineered core gameplay systems, backend player database schemas, and server-side anti-cheat validation in Lua/Luau and Rojo.",
      tags: ["Luau & Rojo", "Backend DB", "Anti-Cheat"]
    },

    // 2. DumbWays ID
    {
      title: "Hunt Party Sword Simulator",
      studioGroup: "DumbWays ID",
      studio: "DumbWays ID (Ntap Studio)",
      role: "Roblox Game Developer",
      period: "Jan 2024 - Feb 2026",
      visits: "101.8K+ Visits",
      category: "Action & Simulator",
      url: "https://www.roblox.com/games/136098547138128",
      thumbnail: "./assets/games/hunt-party-sword-simulator.png",
      verified: true,
      built:
        "Programmed player progression modules (pet, gacha, and inventory systems) and responsive in-game UI in Roblox Studio.",
      tags: ["Pet & Gacha", "Inventory System", "UI Design"]
    },
    {
      title: "Blox Dungeon MMORPG",
      studioGroup: "DumbWays ID",
      studio: "DumbWays ID (Ntap Studio)",
      role: "Roblox Game Developer",
      period: "Jan 2024 - Feb 2026",
      visits: "4.8K+ Visits",
      category: "Action & RPG",
      url: "https://www.roblox.com/games/15964256383",
      thumbnail: "./assets/games/blox-dungeon-mmorpg.png",
      verified: true,
      built:
        "Built progression features, inventory architecture, and responsive HUD/menu interfaces in Lua/Luau.",
      tags: ["RPG Systems", "Inventory", "Responsive UI"]
    },
    {
      title: "[BETA] KTA : Kill The Anomaly",
      studioGroup: "DumbWays ID",
      studio: "DumbWays ID (Ntap Studio)",
      role: "Roblox Game Developer",
      period: "Jan 2024 - Feb 2026",
      visits: "1.1K+ Visits",
      category: "Horror & Mystery",
      url: "https://www.roblox.com/games/72578345436405/KTA-Kill-The-Anomaly",
      thumbnail: "./assets/games/beta-kta-kill-the-anomaly.png",
      verified: true,
      built:
        "Designed responsive in-game UI and gameplay progression modules in Roblox Studio using Lua/Luau.",
      tags: ["UI Design", "Lua/Luau", "Beta Release"]
    },

    // 3. HH Games Studio (oldest)
    {
      title: "BETA | Big Boss World",
      studioGroup: "HH Games Studio",
      studio: "HH Games Studio",
      role: "Roblox & Mobile Game Developer",
      period: "May 2022 - Oct 2023",
      visits: "1.8M+ Visits",
      category: "Roleplay & Tycoon",
      url: "https://www.roblox.com/games/6464597511",
      thumbnail: "./assets/games/beta-big-boss-world.png",
      verified: true,
      built:
        "Built commercial gameplay systems in Lua/Luau and created reusable code libraries that cut development time by 30% across studio projects.",
      tags: ["Lua/Luau", "Reusable Libraries", "Tycoon Systems"]
    },
    {
      title: "Hafiz GO : Skyland Tower",
      studioGroup: "HH Games Studio",
      studio: "HH Games Studio / Al Qolam Pictures",
      role: "Roblox Game Developer",
      period: "May 2022 - Oct 2023",
      visits: "810K+ Visits",
      category: "Obby & Platformer",
      url: "https://www.roblox.com/games/5911641962",
      thumbnail: "./assets/games/hafiz-go-skyland-tower.png",
      verified: true,
      built:
        "Developed gameplay logic and obstacle-course mechanics in Lua/Luau for a commercial branded Roblox experience.",
      tags: ["Lua/Luau", "Gameplay Scripting", "Branded Title"]
    }
  ],

  systems: [
    {
      title: "Server-side security & anti-cheat",
      metric: "80%+ exploit reduction",
      description:
        "Hardened client-server boundaries with authoritative validation checks across commercial Roblox titles at Losi Studio and exploit filters on multiplayer FiveM Lua servers."
    },
    {
      title: "Technical frameworks & code reviews",
      metric: "100% code review coverage",
      description:
        "Architected scalable Lua/Luau frameworks and delegated programming tasks as Lead Programmer on Incorails | Alpha (61.8M+ visits). Built reusable code libraries cutting studio dev time by 30%."
    },
    {
      title: "Backend player data & progression loops",
      metric: "Pet, gacha & inventory modules",
      description:
        "Designed persistent player database schemas, economy and job modules backed by SQL/MySQL, and responsive in-game interfaces across commercial RPG and simulator releases."
    },
    {
      title: "Web APIs, servers & Unity AI breadth",
      metric: "25% latency cut · 100% payment automation",
      description:
        "Integrated Midtrans Payment Gateway REST API (PHP, JavaScript, MySQL), managed file servers, built Android Studio companion apps, and implemented FSM & MCTS enemy AI in Unity (C#)."
    }
  ],

  otherProjects: [
    {
      title: "Unknown Space Cave",
      stack: "Unity · C# · Finite State Machine (FSM)",
      period: "Oct 2021 - Jan 2022",
      url: "https://firdausrifqi.itch.io/unknown-space-cave",
      linkLabel: "Play on itch.io",
      description:
        "2D side-scroller game in Unity (C#) applying a Finite State Machine algorithm to control 5+ distinct NPC enemy combat states."
    },
    {
      title: "Fighting Rumble",
      stack: "Unity · C# · Monte Carlo Tree Search (MCTS)",
      period: "Oct 2020 - Jun 2021",
      url: "https://firdausrifqi.itch.io/fightingrumble",
      linkLabel: "Play on itch.io",
      description:
        "2D fighting platformer in Unity (C#) featuring dynamic NPC movement AI powered by Monte Carlo Tree Search."
    },
    {
      title: "Hafiz Library & Hafiz Education",
      stack: "Android Studio · File Server Management",
      period: "May 2022 - Oct 2023",
      description:
        "Two companion Android applications developed at HH Games Studio alongside file server administration and 20+ Unity C# bug fixes."
    },
    {
      title: "Midtrans Payment Web Integration",
      stack: "PHP · JavaScript · MySQL · REST API",
      period: "May 2019 - Jul 2020",
      description:
        "Automated 100% of online payment verification by integrating the Midtrans Payment Gateway API into a production web platform."
    }
  ],

  experience: [
    {
      company: "Losi Studio",
      role: "Roblox Game Developer (Full-Time)",
      period: "Apr 2026 - Present",
      location: "Indonesia (Remote)",
      highlights: [
        "Engineered core gameplay mechanics and backend player database schemas using Lua/Luau and Rojo across 3 commercial titles.",
        "Implemented server-side security and anti-cheat validation checks, reducing in-game exploiting incidents by 80%+."
      ]
    },
    {
      company: "IndoConnect",
      role: "Lead Programmer (Full-Time)",
      period: "Feb 2025 - Present",
      location: "Indonesia (Remote)",
      highlights: [
        "Architected technical game frameworks, delegated tasks across the programming team, and conducted 100% of code reviews.",
        "Spearheaded core train and railway simulation mechanics in Lua/Luau for Incorails | Alpha (61.8M+ visits)."
      ]
    },
    {
      company: "DumbWays ID",
      role: "Roblox Game Developer (Full-Time)",
      period: "Jan 2024 - Feb 2026",
      location: "Indonesia",
      highlights: [
        "Programmed player progression features in Roblox Studio using Lua/Luau, including pet, gacha, and inventory modules.",
        "Designed responsive in-game UI for Hunt Party Sword Simulator, Blox Dungeon, and [BETA] KTA: Kill The Anomaly."
      ]
    },
    {
      company: "HH Games Studio",
      role: "Roblox & Mobile Game Developer (Full-Time)",
      period: "May 2022 - Oct 2023",
      location: "Indonesia",
      highlights: [
        "Delivered 3 commercial Roblox titles (BETA | Big Boss World, Obby Duck, Hafiz Go) plus reusable libraries cutting dev time by 30%.",
        "Built 2 companion Android apps in Android Studio, managed file servers, and resolved 20+ C# bugs in Unity."
      ]
    },
    {
      company: "Bhineka Roleplay & Gamer Indonesia Roleplay (FiveM)",
      role: "Game Server Developer (Full-Time)",
      period: "Jan 2018 - May 2021",
      location: "Indonesia",
      highlights: [
        "Scripted custom multiplayer Lua modules (economy, jobs, vehicles, SQL storage) for 100+ daily players.",
        "Optimized server scripts to cut latency by 25% and deployed security filters to prevent player exploits."
      ]
    },
    {
      company: "PT Anugrah Usaha Mita Mandiri",
      role: "Web Developer (Full-Time)",
      period: "May 2019 - Jul 2020",
      location: "Indonesia",
      highlights: [
        "Integrated Midtrans Payment Gateway API using PHP, JavaScript, and MySQL, automating 100% of online payment checks."
      ]
    }
  ],

  education: {
    degree: "Bachelor of Engineering in Computer Engineering",
    school: "Telkom University",
    location: "Bandung, Indonesia",
    period: "Aug 2017 - Aug 2021",
    gpa: "GPA 3.19 / 4.00"
  },

  skills: [
    { group: "Roblox & Game Dev", items: ["Lua / Luau", "Roblox Studio", "Rojo", "Unity Engine", "C#", "Gameplay Architecture", "Anti-Cheat & Security", "UI Design", "Game AI (FSM, MCTS)", "FiveM Scripting"] },
    { group: "Backend, Web & Tools", items: ["SQL & MySQL", "PHP", "JavaScript", "Python", "REST API", "Midtrans API", "Git", "Android Studio", "File Server Management", "C / C++ / Kotlin"] },
    { group: "Languages", items: ["Indonesian (Native)", "English (Reading & Listening, Basic Spoken)"] }
  ]
};
