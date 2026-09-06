export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  date: string;
  description: string;
  story: string; // The narrative behind the project
  problem: string; // What problem were you solving?
  solution: string; // How did you approach it?
  achievements: string[];
  impact: string;
  learnings: string; // What did you learn?
  skills: string[];
  category: string[];
  image?: string;
  imageFit?: "cover" | "contain"; // contain = logo/icon on a tinted tile
  links?: { label: string; url: string }[];
}

export const projects: Project[] = [
  {
    id: "agentic-styling",
    image: "/projects/agentic-styling.jpg",
    title: "Agentic AI Styling Engine",
    subtitle: "One prompt in, a shoppable outfit out in seconds",
    tags: ["ai/ml", "develop"],
    date: "apr 2026",
    description:
      "A GPT-4o agent pipeline that collapses a six-app shopping workflow into a single prompt. Built at Phia's invite-only hackathon as 1 of 32 selected from 1,300+ applicants.",
    story:
      "Putting together an outfit online means bouncing between search, social, reviews, try-on, and checkout across half a dozen apps. I wanted to see how far an agent could go if you gave it the whole loop and just asked for a look.",
    problem:
      "Each step of the shopping workflow lives in a different tool, and stitching them together by hand is slow. A naive agent that calls every tool in sequence and asks the LLM to synthesize the result is slow and expensive too.",
    solution:
      "I built a GPT-4o pipeline in LangGraph that fans out product search, social scraping, and image analysis in parallel, then replaced LLM synthesis with deterministic ranking so the final step is fast and predictable.",
    achievements: [
      "Parallelized 5 of 7 tool calls with dependency-aware dispatch using asyncio.gather",
      "Cut token cost by 35% and pipeline latency by swapping LLM synthesis for deterministic ranking",
      "Integrated 7 APIs covering virtual try-on, OAuth, Supabase, and LLM observability in a Next.js + FastAPI + LangGraph stack",
    ],
    impact:
      "A full outfit, with real products you can buy, comes back from one sentence in under 10 seconds.",
    learnings:
      "Agents get fast when you stop asking the model to do things a sort function can do. Mapping the dependency graph between tool calls mattered more than any prompt tweak.",
    skills: ["Python", "LangGraph", "GPT-4o", "FastAPI", "Next.js", "Supabase", "asyncio", "Langfuse"],
    category: ["ai", "develop"],
    links: [{ label: "github", url: "https://github.com/cynthia-song5/phia-hack" }],
  },
  {
    id: "pathotrace",
    image: "/projects/pathotrace.jpg",
    title: "PathoTrace",
    subtitle: "Real-time pathogen risk scores from a phone camera",
    tags: ["ai/ml", "develop"],
    date: "2025 – present",
    description:
      "Mobile app and computer vision pipeline that quantify surface contamination and return a risk score in under two seconds. Won 1st of 100+ teams at Best of Student Startups and secured $80K in accelerator funding.",
    story:
      "PathoTrace started as a question from scientists: could a regular phone tell you how contaminated a surface is? I joined as founding engineer to find out, and to turn the answer into something people would actually use.",
    problem:
      "Checking for contamination usually means lab equipment and waiting. The people who need the answer fastest, in kitchens, clinics, and labs, have a phone in their pocket and not much else.",
    solution:
      "A React Native app talks to a FastAPI backend running a Python/OpenCV pipeline. Adaptive white balance and CLAHE normalize lighting across phones and rooms before the model scores the image, so results stay consistent in the real world.",
    achievements: [
      "Shipped a React Native + TypeScript + FastAPI app that returns risk scores with <2s latency",
      "Built the OpenCV contamination-quantification pipeline with adaptive white balance and CLAHE",
      "Translated 200+ user interviews into product requirements and system design decisions",
      "Worked cross-functionally with scientists, engineers, and VCs on the product roadmap",
    ],
    impact:
      "1st place out of 100+ teams at Best of Student Startups and the President's Buckeye Accelerator, plus $80K in funding to keep building.",
    learnings:
      "Image quality in the wild is the whole problem. Most of the engineering that mattered happened before the model ever saw a pixel.",
    skills: ["React Native", "TypeScript", "FastAPI", "Python", "OpenCV", "Computer Vision", "Product"],
    category: ["ai", "develop", "leadership"],
    links: [{ label: "pathotrace.com", url: "https://pathotrace.com" }],
  },
  {
    id: "distress-detection",
    image: "/projects/distress-detection.jpg",
    title: "Universal Distress Signal Detection",
    subtitle: "Emergency alerts from a hand gesture and expression",
    tags: ["ai/ml", "develop"],
    date: "feb 2025",
    description:
      "Real-time YOLOv8 + PyTorch system that recognizes the universal distress hand signal, confirms it with facial expression, and triggers an emergency alert through Twilio. Won 1st place at HackAI 2025.",
    story:
      "This project started when I learned about the universal distress hand signal, a gesture created during the pandemic to silently signal for help. I wondered: what if technology could recognize this signal and automatically call for help when someone can't speak?",
    problem:
      "Victims of domestic violence, kidnapping, or other dangerous situations often can't verbally call for help. The universal distress signal exists, but it relies on someone seeing and recognizing it. What if no one's watching?",
    solution:
      "I built an AI system that watches. A YOLOv8 pipeline detects the gesture in real time, facial expression recognition confirms distress to cut false positives, and Twilio sends the alert automatically.",
    achievements: [
      "Reached 92% real-time accuracy on gesture and facial expression recognition",
      "Optimized GPU inference with mixed-precision training and advanced data augmentation across diverse scenarios",
      "Automated emergency notifications through the Twilio API in under 3 seconds",
    ],
    impact:
      "1st place at HackAI 2025. The same pipeline could run on smart home devices, security cameras, or a phone, always ready to call for help when someone can't.",
    learnings:
      "In a system that calls for help, false positives are as dangerous as misses. Confirming with a second signal taught me to design for the failure modes, not just the demo.",
    skills: ["Python", "YOLOv8", "PyTorch", "Computer Vision", "Twilio API"],
    category: ["ai", "develop"],
    links: [{ label: "github", url: "https://github.com/samiyasalman/HackAI2025" }],
  },
  {
    id: "business-builders",
    image: "/projects/business-builders.jpg",
    title: "Business Builders Website",
    subtitle: "Full-stack rebuild for OSU's entrepreneurship club",
    tags: ["develop", "design"],
    date: "2025 – 2026",
    description:
      "Redesigned and rebuilt the club site end to end, from Figma wireframes to a React front end with a Node.js and Supabase back end, containerized with Docker.",
    story:
      "Business Builders is where a lot of OSU students first try building something. The website was the front door, and it wasn't doing the club justice. I took on the redesign to make the site match the energy of the people in the room.",
    problem:
      "The old site made it hard for prospective members to understand what the club did or how to join, and the code was difficult to deploy consistently between environments.",
    solution:
      "I wireframed a new information architecture in Figma, built the responsive front end in React, moved data and auth onto Node.js and Supabase, and containerized everything with Docker so development and production matched.",
    achievements: [
      "Produced Figma wireframes and implemented them as responsive React pages",
      "Built back-end functionality on Node.js and Supabase",
      "Containerized the app with Docker for consistent deployment across environments",
    ],
    impact:
      "Recruitment interest grew from roughly 100 students to 250+ after the redesign.",
    learnings:
      "Design and engineering are the same job on a small team. The wireframes were the spec, and shipping them faithfully is what moved the numbers.",
    skills: ["React", "Node.js", "Supabase", "Figma", "Docker", "UI/UX Design"],
    category: ["develop"],
    links: [{ label: "joinbuilders.org", url: "https://www.joinbuilders.org/" }],
  },
  {
    id: "elevate",
    image: "/projects/elevate.png",
    title: "Elevate",
    subtitle: "Matching students with extracurricular opportunities",
    tags: ["develop"],
    date: "mar 2025",
    description:
      "Responsive web platform built from concept to launch with TypeScript, Node.js, and Postgres. Won Best Overall at the First Year IBE Pitch Competition and a $5,000 investor scholarship.",
    story:
      "As a high schooler, I spent hours every week searching for opportunities: research programs, competitions, internships. Information was scattered across dozens of websites. I thought: why isn't there one place for all of this?",
    problem:
      "Students, especially first-generation ones, often miss life-changing opportunities simply because they don't know they exist. Parents want to help but don't know where to look.",
    solution:
      "I built Elevate to connect parents and students with relevant extracurricular businesses. Google OAuth handles sign-in, and REST APIs support role-based access and search across a Postgres backend.",
    achievements: [
      "Developed the platform from Figma wireframes to launch with TypeScript, Node.js, and Postgres",
      "Integrated Google OAuth and designed REST APIs for role-based access and search",
      "Pitched to an investor panel and secured a $5,000 scholarship",
    ],
    impact:
      "Best Overall at the First Year IBE Pitch Competition, and a platform that makes opportunities discoverable without insider knowledge.",
    learnings:
      "Building for users taught me that my assumptions are usually wrong. The features I thought were important weren't; the ones I almost cut turned out to be essential. Talk to your users. Then talk to them again.",
    skills: ["TypeScript", "Node.js", "PostgreSQL", "Google OAuth", "REST APIs", "Figma"],
    category: ["develop"],
    links: [{ label: "github", url: "https://github.com/DanielChaeS/ELEVATE_WEBSITE" }],
  },
  {
    id: "nursing-home-exercise",
    image: "/projects/nursing-home-exercise.png",
    title: "Nursing Home Exercise App",
    subtitle: "Accessibility-first Android app for elderly patients",
    tags: ["develop", "mobile"],
    date: "mar 2025",
    description:
      "Kotlin Android app with guided low-impact exercise routines, large-text high-contrast UI, and caregiver progress views, designed for users with limited mobility or cognitive decline.",
    story:
      "I wanted to build something for people who are usually an afterthought in app design. Nursing home residents rarely get software made for them, so I made the accessibility constraints the starting point instead of a checklist at the end.",
    problem:
      "Most fitness apps assume sharp eyesight, steady hands, and the ability to read instructions quickly. None of that holds for many elderly patients, so the apps simply don't get used.",
    solution:
      "Large-text, high-contrast screens with simplified navigation, TalkBack support, adjustable font scaling, and oversized tap targets. Audio and visual cues guide each exercise so reading isn't required. Room and MVVM with LiveData track history and power caregiver summaries.",
    achievements: [
      "Followed WCAG and the Android Accessibility API: TalkBack, font scaling, and tap targets sized for reduced motor precision",
      "Tracked exercise history in a Room database with caregiver-facing summaries built on MVVM and LiveData",
      "Added audio and animation cues via MediaPlayer so routines work without reading",
    ],
    impact:
      "An exercise routine a resident can start and finish on their own, and a summary a caregiver can read at a glance.",
    learnings:
      "Accessibility isn't a feature you add. Starting from the hardest user made every other design decision simpler.",
    skills: ["Kotlin", "Android", "Room", "MVVM", "Accessibility", "WCAG"],
    category: ["develop"],
    links: [{ label: "github", url: "https://github.com/cynthia-song5/me50" }],
  },
  {
    id: "loop",
    image: "/projects/loop.png",
    title: "Loop",
    subtitle: "A lending platform for borrowing from your neighbors",
    tags: ["develop", "design"],
    date: "nov 2025",
    description:
      "Community lending app where neighbors list what they own, borrow what they need, and build trust through a credit and rating system. I built the front end in React with Firebase for auth and real-time data.",
    story:
      "Everyone on a street owns a ladder, and nobody needs one more than twice a year. Loop started from that observation: most of what we buy sits idle, and the people who could use it live next door.",
    problem:
      "There's no easy, trusted way to lend things locally. Group chats don't scale, nobody tracks who has what, and there's no reason to return things on time.",
    solution:
      "I built the React front end with Material-UI: browsing and listing items, requesting and approving loans, and notifications. Firebase handles auth, storage, and real-time updates, and a credit system with ratings gives people a reason to lend and to return.",
    achievements: [
      "Built the responsive UI in React and Material-UI for browsing, listing, and managing loans",
      "Integrated Firebase for authentication, database, and real-time updates",
      "Implemented the credit system, loan tracking, and rating workflows",
      "Added location-based search and meetup verification",
    ],
    impact:
      "A working loop of list, borrow, return, and rate that turns a neighborhood into a shared inventory.",
    learnings:
      "Real-time data makes an app feel alive but also makes every state transition visible. Designing the loan flow so it could never get stuck taught me more than any single feature.",
    skills: ["React", "Material-UI", "Firebase", "Real-time Data", "UI/UX Design"],
    category: ["develop"],
  },
  {
    id: "ev-charging",
    image: "/projects/ev-charging.jpg",
    title: "EV Charging Station Data Analysis",
    subtitle: "Cleaning and mapping EV infrastructure data",
    tags: ["research", "data"],
    date: "mar 2024",
    description:
      "Geospatial analysis of large EV charging datasets, cleaning station, charger-level, and network fields and visualizing where infrastructure is and isn't.",
    story:
      "EV adoption depends on whether there's a charger where you need one. I wanted to see what the public data actually says about that, and it turned out the data needed as much work as the question.",
    problem:
      "Station records came from many sources with inconsistent coordinates, charger levels, and network labels, which made any map or comparison misleading until the data was normalized.",
    solution:
      "I cleaned and normalized the dataset in Python, reconciling lat/long, station types, and charger levels, then built geospatial visualizations to explore coverage and gaps.",
    achievements: [
      "Cleaned and normalized station, charger-level, and network fields across the dataset",
      "Reconciled inconsistent geospatial records so locations could be mapped reliably",
      "Produced visualizations that surface coverage gaps to support infrastructure decisions",
    ],
    impact:
      "A dataset you can trust and maps that show where the next charger should go.",
    learnings:
      "Most of data analysis is data cleaning. The visualizations were the easy part once every row meant what it claimed to.",
    skills: ["Python", "Pandas", "Geospatial Data", "Data Cleaning", "Data Visualization"],
    category: ["research"],
  },
  {
    id: "the-vision",
    title: "The Vision",
    subtitle: "AI fashion discovery: upload a fit, find the look",
    tags: ["ai/ml", "develop"],
    image: "/projects/the-vision.png",
    date: "mar 2026",
    description:
      "Fashion discovery app where you upload an outfit, get item-level analysis from GPT-4o, find similar looks, and browse a feed and communities. A new channel for organic, user-generated style.",
    story:
      "Most outfit inspiration online is an ad in disguise. I wanted a place where real people share what they actually wore, and where the app can tell you what's in the photo and where to find something like it.",
    problem:
      "Finding a specific piece from a photo means guessing at brands and scrolling through search results. Feeds are optimized for influencers, not for the person who just wants to know what that jacket is.",
    solution:
      "A Next.js 15 app with a Three.js starfield landing. Uploading a photo hits a GPT-4o vision route that returns structured items (type, brand, colors, vibe, size) validated with Zod, then a find route scores curated matches. A feed and community pages round out the discovery loop.",
    achievements: [
      "Built structured outfit analysis with GPT-4o via the Vercel AI SDK and Zod-validated output",
      "Shipped four flows: share, find, feed, and communities, on the Next.js App Router",
      "Designed the starfield landing in Three.js and a clean DM Sans interface",
    ],
    impact:
      "A working prototype of a UGC-first fashion platform, from upload to matched looks in one flow.",
    learnings:
      "Structured output turned a flaky vision demo into something you can build product on. Getting the model to return a schema, not prose, was the unlock.",
    skills: ["Next.js", "TypeScript", "GPT-4o", "Vercel AI SDK", "Zod", "Three.js", "Tailwind"],
    category: ["ai", "develop"],
    links: [{ label: "github", url: "https://github.com/cynthia-song5/the_vision" }],
  },
];
