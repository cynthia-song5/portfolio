export interface Project {
  id: string;
  title: string;
  subtitle: string;
  tags: string[];
  date: string;
  body: string[];
  built: string[];
  result?: string;
  award?: string; // short line shown under the card
  skills: string[];
  category: string[];
  image?: string;
  links?: { label: string; url: string }[];
}

// Display order.
export const projects: Project[] = [
  {
    id: "pathotrace",
    image: "/projects/pathotrace.jpg",
    title: "PathoTrace",
    subtitle: "an app + biotech strip to detect indoor contamination",
    award: "best of student startups 2x + president's buckeye accelerator, $80k raised",
    tags: ["ai/ml", "develop"],
    date: "2025 – present",
    body: [
      "pathotrace started when we noticed classmates on campus started getting sick because of mold growing in dorm rooms. the problem is large though–almost everyone we’ve talked to knows someone impacted by mold or other invisible contaminants.",
    ],
    built: [
      "react native app with a fastapi backend. a score comes back in under 2 seconds",
      "opencv pipeline that corrects white balance and contrast before scoring, because lighting varies a lot between phones and rooms",
      "200+ user interviews, which decided most of what we built",
    ],
    result:
      "1st out of 100+ teams at best of student startups x2, ⅙ of ventures chosen for the president's buckeye accelerator, & $80K in funding",
    skills: ["React Native", "TypeScript", "FastAPI", "Python", "OpenCV", "Computer Vision", "Product"],
    category: ["ai", "develop", "leadership"],
    links: [{ label: "pathotrace.org", url: "https://pathotrace.org" }],
  },
  {
    id: "distress-detection",
    image: "/projects/distress-detection.jpg",
    title: "Universal Distress Signal Detection",
    subtitle: "spots the distress hand signal & facial expressions to send an alert",
    award: "1st place @ hackai 2025",
    tags: ["ai/ml", "develop"],
    date: "feb 2025",
    body: [
      "the universal distress hand signal is a way people can silently ask for help. in cases like domestic violence, this could be greatly impactful if other people are able to recognize it. so, i built a system that watches for facial expressions in combo with this signal to call 911 upon detection",
    ],
    built: [
      "yolov8 detects the gesture in real time",
      "facial expression recognition is a second check, to cut false positives",
      "twilio sends the alert in under 3 seconds",
    ],
    result:
      "92% accuracy in real time & 1st place at hackai 2025",
    skills: ["Python", "YOLOv8", "PyTorch", "Computer Vision", "Twilio API"],
    category: ["ai", "develop"],
    links: [{ label: "github", url: "https://github.com/samiyasalman/HackAI2025" }],
  },
  {
    id: "elevate",
    image: "/projects/elevate.png",
    title: "Elevate",
    subtitle: "one place to find programs, competitions, and internships",
    award: "best overall @ ibe pitch competition + $1,000 scholarship",
    tags: ["develop"],
    date: "mar 2025",
    body: [
      "growing up in the midwest with parents who knew nothing about education in america, i spent hours every week looking for research programs, competitions, and internships across dozens of websites. elevate alleviates this tedious search by putting them in one place for students and parents.",
    ],
    built: [
      "typescript, node.js, and postgres, built from my figma wireframes",
      "google oauth sign-in, and rest apis for role-based access and search",
    ],
    result:
      "best overall at the first year ibe pitch competition & $5,000 in scholarships ($1,000 per person) from an investor panel",
    skills: ["TypeScript", "Node.js", "PostgreSQL", "Google OAuth", "REST APIs", "Figma"],
    category: ["develop"],
    links: [{ label: "github", url: "https://github.com/DanielChaeS/ELEVATE_WEBSITE" }],
  },
  {
    id: "agentic-styling",
    image: "/projects/agentic-styling.jpg",
    title: "Agentic AI Styling Engine",
    subtitle: "an agent that builds an outfit you can buy from one sentence",
    tags: ["ai/ml", "develop"],
    date: "apr 2026",
    body: [
      "putting an outfit together online often means scrolling between search, social, reviews, try-on, and checkout. this is time consuming and draining, so we built an agent to pull from that data for you, crafting personalized outfits for a specific occasion.",
    ],
    built: [
      "gpt-4o pipeline in langgraph, with next.js and fastapi around it",
      "5 of the 7 tool calls run in parallel",
      "the last step is a plain ranking function. it could be an llm call, but we swapped it to cut token costs by 35%",
    ],
    result:
      "one sentence → a full outfit of links to real products back",
    skills: ["Python", "LangGraph", "GPT-4o", "FastAPI", "Next.js", "Supabase", "asyncio", "Langfuse"],
    category: ["ai", "develop"],
    links: [{ label: "github", url: "https://github.com/cynthia-song5/phia-hack" }],
  },
  {
    id: "business-builders",
    image: "/projects/business-builders.jpg",
    title: "Business Builders Website",
    subtitle: "website for ohio state's entrepreneurship club",
    tags: ["develop", "design"],
    date: "2025 – 2026",
    body: [
      "business builders is ohio state's only entrepreneurship club. when we pivoted to a cohort based model, we also needed to update our website and features to adapt.",
    ],
    built: [
      "figma wireframes, then responsive react pages",
      "node.js and supabase for data and auth",
      "docker so development and production match",
    ],
    result:
      "recruitment interest went from ~100 students to 250+ and we are able to do things like track attendance, host applications on the website, and showcase the work of our members!",
    skills: ["React", "Node.js", "Supabase", "Figma", "Docker", "UI/UX Design"],
    category: ["develop"],
    links: [{ label: "joinbuilders.org", url: "https://www.joinbuilders.org/" }],
  },
  {
    id: "loop",
    image: "/projects/loop.png",
    title: "Loop",
    subtitle: "borrow things from people nearby",
    tags: ["develop", "design"],
    date: "nov 2025",
    body: [
      "we’ve all asked our friends to borrow a shirt or a graphing calculator. it’s more convenient and cheaper than buying everything new, so we decided to extend this idea by building a platform to let neighbors lend things to each other.",
    ],
    built: [
      "react and material-ui front end for browsing, listing, and requesting and approving loans",
      "firebase for auth, storage, and real-time updates",
      "credits and ratings, so people have a reason to lend and to return things on time",
      "location-based search and meetup verification",
    ],
    skills: ["React", "Material-UI", "Firebase", "Real-time Data", "UI/UX Design"],
    category: ["develop"],
  },
  {
    id: "nursing-home-exercise",
    image: "/projects/nursing-home-exercise.png",
    title: "Nursing Home Exercise App",
    subtitle: "an exercise app for nursing home residents",
    tags: ["develop", "mobile"],
    date: "mar 2025",
    body: [
      "as a physical therapist, my mom frequently has patients who struggle to adhere to the exercises she prescribes. in high school, i built this android app for these nursing home residents to incentivize them to stay consistent and share progress directly with their physical therapists",
    ],
    built: [
      "large text, high contrast, big tap targets, talkback, and adjustable font scaling",
      "audio and animation cues, so no reading is required",
      "exercise history in a room database, with summaries for caregivers",
    ],
    skills: ["Kotlin", "Android", "Room", "MVVM", "Accessibility", "WCAG"],
    category: ["develop"],
    links: [{ label: "github", url: "https://github.com/cynthia-song5/me50" }],
  },
  {
    id: "the-vision",
    title: "The Vision",
    subtitle: "post what you wore & find out shoppable items from photos",
    tags: ["ai/ml", "develop"],
    image: "/projects/the-vision.png",
    date: "mar 2026",
    body: [
      "most outfit inspiration online comes from polished ads and models. the vision is a project i pitched at techstar’s women’s weekend. the idea is that real people–friends, classmates, even strangers–can post what they actually wore, and the app tells you what items are in the photo and where to find something like it. the hope was that this could be a new form of ugc and way to connect with real people.",
    ],
    built: [
      "gpt-4o vision returns structured items (type, brand, colors, vibe, size), validated with zod",
      "four flows on next.js 15: share, find, feed, and communities",
      "three.js starfield landing page",
    ],
    skills: ["Next.js", "TypeScript", "GPT-4o", "Vercel AI SDK", "Zod", "Three.js", "Tailwind"],
    category: ["ai", "develop"],
    links: [{ label: "github", url: "https://github.com/cynthia-song5/the_vision" }],
  },
  {
    id: "ev-charging",
    image: "/projects/ev-charging.jpg",
    title: "EV Charging Station Data Analysis",
    subtitle: "cleaning and mapping ev charger data",
    tags: ["research", "data"],
    date: "mar 2024",
    body: [
      "i wanted to explore what public data says about ev chargers. this was my first hackathon/time working with data analysis and station records came from many sources with inconsistent coordinates, charger levels, and network labels.",
    ],
    built: [
      "cleaned and normalized the dataset in python with pandas",
      "mapped coverage and gaps",
    ],
    skills: ["Python", "Pandas", "Geospatial Data", "Data Cleaning", "Data Visualization"],
    category: ["research"],
  },
];
