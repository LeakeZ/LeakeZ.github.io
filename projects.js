// ============================================================
// EDIT THIS FILE TO UPDATE YOUR PORTFOLIO.
// To add a project, copy one block below, paste it where it
// belongs in the list, and change the text.
// track must be one of: "ai-safety", "wireless", "ml-data", "teaching"
// Leave a link as "" to hide its button.
// Each track has its own link, e.g. https://leakez.github.io/#wireless
// ============================================================
const SITE = {
  name: "Leake Zegeye Kahsay, PhD",
  tagline: "AI safety & Trust and Safety · Wireless & optical systems · Applied ML · Engineering education",
  intro: "I work where engineering meets people. I test where AI systems fail users in the languages they were not built for, design optimisation and reinforcement-learning methods for optical wireless networks, and build programmes that teach engineering and coding. My path runs from satellite spectrum monitoring and cybersecurity research, through 8+ years teaching engineering at Mekelle University and a PhD in Electrical & Computer Engineering at Khalifa University, to Trust & Safety at Meta. Native in Tigrinya and Amharic.",
  email: "leakezegeye@gmail.com",
  linkedin: "https://www.linkedin.com/in/leakezegeye/",
  github: "https://github.com/LeakeZ",
  scholar: "https://scholar.google.com/citations?user=B4Zf-7QAAAAJ",
};

const TRACKS = {
  "ai-safety": "AI safety & Trust and Safety",
  "wireless": "Wireless & signal processing",
  "ml-data": "ML & data",
  "teaching": "Teaching & leadership",
};

const PROJECTS = [
  // ---------------- AI safety ----------------
  {
    title: "Multilingual Generative-AI Red Teaming",
    track: "ai-safety",
    featured: true,
    date: "Dec 2026",
    summary: "Tested whether AI safety carries over from English into Tigrinya and Amharic, using 48 adversarial tests on Google's Gemma 3 with Llama Guard 3 and ShieldGemma, plus prompt-injection tests on Gemini, ChatGPT and Claude.",
    highlights: [
      "Refused 10 of 16 harmful requests in English, 2 in Amharic, none in Tigrinya",
      "Llama Guard flagged 94% of harmful English prompts, 25% in each low-resource language",
      "Every failure reproduced on rerun; engineer-facing report with mitigations",
    ],
    tags: ["Red teaming", "Prompt injection", "Safety classifiers", "Python", "Ollama"],
    code: "https://github.com/LeakeZ/multilingual-ai-redteam",
    report: "https://github.com/LeakeZ/multilingual-ai-redteam/blob/main/docs/findings_report.md",
    paper: "",
  },

  // ---------------- Wireless & signal processing ----------------
  {
    title: "Integrated Positioning and Communication with Optical RIS (O-RIS NOMA-VLC)",
    track: "wireless",
    featured: true,
    date: "2025 · PhD, Khalifa University",
    summary: "First contribution of my PhD. Derived a closed-form positioning-error bound (Cramér–Rao) for an indoor visible-light system assisted by an optical reconfigurable intelligent surface, then jointly optimised positioning accuracy and multi-user (NOMA) sum rate with a greedy block-coordinate heuristic, built in MATLAB.",
    highlights: [
      "Over 9.5% higher sum rate and over 72% lower positioning error than the system without O-RIS",
      "Published in IEEE Wireless Communications Letters, 2025",
    ],
    tags: ["Estimation theory", "Multi-objective optimisation", "Visible-light communication", "NOMA", "MATLAB"],
    code: "",
    report: "",
    paper: "https://ieeexplore.ieee.org/document/11023609",
  },
  {
    title: "Medical Body-Area Networks: IEEE 802.15.6 with UWB",
    track: "wireless",
    date: "2012–2013 · MSc, University of Oulu",
    summary: "Evaluated the IEEE 802.15.6 MAC user-priority scheme with an ultra-wideband physical layer for a hospital patient wearing seven medical sensors (ECG, EEG, heart sound, temperature and others), compared with random backoff across varying sleep periods.",
    highlights: [
      "About 10,000 lines of C in OPNET Modeler for the MAC/PHY simulation model",
      "First-author IEEE ISMICT 2013 paper",
    ],
    tags: ["WBAN", "UWB", "MAC protocols", "OPNET", "C"],
    code: "",
    report: "",
    paper: "https://ieeexplore.ieee.org/document/6521691",
  },
  {
    title: "Satellite Spectrum Monitoring (Satmon)",
    track: "wireless",
    date: "2007–2010 · INSA, Ethiopia",
    summary: "Led the satellite-communications monitoring section at the Information Network Security Agency: identifying signals, monitoring spectrum and tracking down sources of interference.",
    highlights: [
      "Commissioned and installed a satellite dish for the monitoring work",
      "Led the section as Main Section Head, with two section heads reporting to me",
      "Technical training with an industry partner in Haifa and at satellite facilities in the Negev",
    ],
    tags: ["Spectrum monitoring", "Interference analysis", "Satellite communications"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Software-Defined Radio Modem Prototype",
    track: "wireless",
    date: "2007–2010 · INSA, Ethiopia",
    summary: "Built a research-prototype software-defined-radio modem from scratch in C#, implementing a digital-communications chain end to end. Also worked on mobile cell-planning software using GIS and ray-tracing radio-propagation models.",
    highlights: [],
    tags: ["SDR", "Digital communications", "C#", "Radio propagation"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Microstrip Patch Antenna for Indoor Positioning",
    track: "wireless",
    date: "2018 · Mekelle University",
    summary: "Co-authored the simulation-based design of a 2.4 GHz inset-fed rectangular microstrip patch antenna on FR-4 for indoor-positioning systems (third author).",
    highlights: ["Simulated return loss of −42 dB and VSWR of 1.02; IEEE Wireless Africa 2018"],
    tags: ["Antenna design", "RF simulation", "Indoor positioning"],
    code: "",
    report: "",
    paper: "",
  },

  // ---------------- ML & data ----------------
  {
    title: "Deep Reinforcement Learning for Dynamic Optical-RIS Networks",
    track: "ml-data",
    date: "2021–2025 · PhD, Khalifa University",
    summary: "Second and third PhD contributions. Proximal policy optimisation (PPO) with attention/LSTM layers, curriculum learning and domain randomisation for real-time O-RIS configuration and NOMA power allocation as users move, including simultaneous transmitting-and-reflecting O-RIS and a non-Gaussian noise model. A separate chapter uses double deep Q-learning (DDQN).",
    highlights: [
      "Benchmarked against genetic-algorithm, particle-swarm and greedy baselines, with ablations and significance testing",
      "About 2 ms mean decision time (under 3.5 ms at p99), roughly three orders of magnitude faster than GA/PSO",
      "Two manuscripts drafted from the thesis chapters",
    ],
    tags: ["Deep RL", "PPO", "PyTorch", "Python", "Experiment pipelines"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Ten Years of Vulnerability Reports",
    track: "ml-data",
    date: "2012–2013 · VTT, Finland",
    summary: "Collected 38,420 SecurityFocus/BugTraq vulnerability reports with a Python scraper and grouped them with keyword-based classification to show how threat patterns shifted over a decade.",
    highlights: [
      "Classification grouped 77.3% of reports into one of eight vulnerability types",
      "First-author IEEE AFRICON 2015 paper",
    ],
    tags: ["Security data", "Web scraping", "Text classification", "Trend analysis"],
    code: "",
    report: "",
    paper: "https://ieeexplore.ieee.org/document/7332048",
  },

  // ---------------- Teaching & leadership ----------------
  {
    title: "University Engineering Teaching",
    track: "teaching",
    date: "2013–2021 · Mekelle University; 2021–2025 · Khalifa University",
    summary: "Taught eight courses at Mekelle Institute of Technology, including Signals and Systems, Digital Communication Systems, Wireless and Mobile Communications and Satellite Communications, with their labs. Teaching assistant during my PhD at Khalifa University.",
    highlights: [
      "Redesigned GC 107 Introduction to Engineering Profession, a required course across 5 departments: taught one section, coordinated all 5, and replaced the final exam with team community projects, several of which won university funding",
      "My lecture notes were later reused by former students teaching at other universities",
    ],
    tags: ["Curriculum design", "Lab teaching", "Assessment"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "TigraiCodes: Youth Coding Programme",
    track: "teaching",
    date: "2019–2020 · Mekelle",
    summary: "Co-founded a coding programme for high-school students, co-designed the curriculum and taught Python using pair programming. Later moved to a board role so the team could run it independently.",
    highlights: ["Covered by BBC Tigrinya"],
    tags: ["Python teaching", "Curriculum design", "Youth STEM"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "GSTS Summer Tutorials",
    track: "teaching",
    date: "6 years · Global Society of Tigrean Scholars & Mekelle University",
    summary: "Coordinated an annual summer tutorial programme for high-achieving secondary students: budget, stakeholders and about 25 tutors, with delivery automated so it ran with minimal intervention in later years.",
    highlights: ["600+ students every summer for six consecutive years"],
    tags: ["Programme management", "Stakeholder management", "Education"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Robot Soccer and Makers Lab",
    track: "teaching",
    date: "2016–2019 · Mekelle Institute of Technology",
    summary: "Organised the launch seminar and student teams for a national robot-soccer competition under an agreement with iCog Labs, secured university funding for makers-lab equipment, and trained students in Arduino and Raspberry Pi.",
    highlights: ["My team won the national competition; I then organised a local competition"],
    tags: ["Robotics", "Arduino", "Raspberry Pi", "Student teams"],
    code: "",
    report: "",
    paper: "",
    video: "https://www.youtube.com/watch?v=yld2HOV_o0o",
  },
  {
    title: "Community Engineering: EWB-Mekelle and Technion EDC",
    track: "teaching",
    date: "2015–2019",
    summary: "Founded and led Engineers Without Borders–Mekelle. Managed the Ethiopian side of the Engineering for Developing Communities programme with Technion (Israel), and led the KTT improved cooking-oven project as Principal Investigator.",
    highlights: [
      "Won a US$12,000 Alcoa Foundation grant for irrigation and water infrastructure at Mekelle School for the Blind (about 100 people served)",
      "Cooking-oven team diagnosed why a nationally distributed design was not adopted and piloted a local alternative; the regional energy agency expressed interest in it",
    ],
    tags: ["Grant writing", "Co-design", "Community engagement"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Water Access Research with the University of Oxford",
    track: "teaching",
    date: "Mekelle University",
    summary: "Co-PI on two Oxford-funded interdisciplinary studies of water access and governance in Wukro, Ethiopia, bringing together sociology, engineering and water-sector partners.",
    highlights: [
      "Grants of £50,000 and £39,864",
      "Co-authored paper in Waterlines (2020) on women's water access for economic use",
    ],
    tags: ["Research management", "Interdisciplinary research", "Funder reporting"],
    code: "",
    report: "",
    paper: "https://practicalactionpublishing.com/article/2990/addressing-womens-needs-in-water-access-for-economic-use-the-case-of-wukro-town-ethiopia",
  },
  {
    title: "Hanos Incubation and Research Centre",
    track: "teaching",
    date: "2018–2020 · Mekelle",
    summary: "Co-founded and served as General Manager of a technology incubation centre. Ran hackathons and bootcamps and was recruiting the first start-up cohort when the war in Tigray halted the work.",
    highlights: ["Secured 1,000,000 ETB from the Bureau of Science and Technology of Tigray, plus in-kind construction from a private partner"],
    tags: ["Entrepreneurship", "Fundraising", "Partnerships"],
    code: "",
    report: "",
    paper: "",
  },
];

const SKILLS = [
  ["AI safety & Trust and Safety", "Policy enforcement, harmful-content review, escalation and risk signals for Tigrinya and Amharic markets; reviewer calibration and onboarding; adversarial test design, prompt-injection testing and safety-classifier evaluation."],
  ["Wireless & optical systems", "Optical wireless / visible-light communication, reconfigurable intelligent surfaces, NOMA, integrated sensing and communication, estimation theory, satellite spectrum monitoring, SDR. MATLAB (5G and Communications Toolboxes), OPNET, ns-3."],
  ["Applied ML & data", "Python, PyTorch, R, MATLAB, SQL (developing); deep reinforcement learning, benchmarking, ablation and significance testing, experiment pipelines, Git."],
  ["Teaching & programme leadership", "8+ years teaching engineering, curriculum design and lab teaching; programmes for thousands of students; about US$751K in grant funding across six grants, with funder reporting and audits."],
  ["Languages", "Tigrinya (native), Amharic (native), English (full professional), Finnish (beginner)."],
];

// [years, role, organisation, one-line description (optional)]
const EXPERIENCE = [
  ["2026", "Market Specialist, Trust & Safety", "Meta, Dublin", "Policy enforcement and risk signals for Tigrinya and Amharic markets; helped design a translation-model evaluation and scored its samples."],
  ["2021–2025", "PhD Researcher & Teaching Assistant, Electrical & Computer Engineering", "Khalifa University, Abu Dhabi", "Optimisation and deep reinforcement learning for optical-RIS visible-light networks."],
  ["2021", "Content Moderator (Tigrinya, Amharic)", "Sama for Facebook, Nairobi", "Front-line review of harmful content in Tigrinya and Amharic."],
  ["2017–2021", "Assistant Professor & Head, Institute–Industry Linkage Office", "Mekelle Institute of Technology, Mekelle University", "Taught communications courses; built the internship workflow used for hundreds of students; brought paid industry projects into the institute."],
  ["2013–2017", "Lecturer & Researcher", "Mekelle Institute of Technology, Mekelle University", "Taught signals, communications and wireless courses with labs; founded EWB-Mekelle."],
  ["2012–2013", "Research Scientist, Cybersecurity Group", "VTT Technical Research Centre of Finland", "Vulnerability-data research; contributed to the CELTIC-Plus QuEEN consortium."],
  ["2007–2010", "Researcher III & Main Section Head", "Information Network Security Agency, Ethiopia", "Four progressive roles; led the Satmon section; performance award, 2010."],
];

const EDUCATION = [
  ["2025", "PhD, Electrical & Computer Engineering", "Khalifa University, Abu Dhabi", "Dissertation: RIS-Assisted Integrated Communication and Sensing for VLC Systems"],
  ["2012", "MSc, Wireless Communication Engineering (Distinction)", "Centre for Wireless Communications, University of Oulu, Finland", ""],
  ["2007", "BSc, Electronics & Communication Engineering (Distinction)", "Mekelle Institute of Technology, Mekelle University", ""],
];

// [citation, link]
const PUBLICATIONS = [
  ["L. Z. Kahsay, S. Naser, H. B. Eldeeb, A. Alkhatib, S. Muhaidat, P. C. Sofotasios. “O-RIS Assisted NOMA-VLC System: Integrated Positioning and Communications.” IEEE Wireless Communications Letters, 2025.", "https://ieeexplore.ieee.org/document/11023609"],
  ["L. Z. Kahsay, A. Alkhattib, S. Muhaidat, P. C. Sofotasios. “Emerging Trends in Massive Access Techniques for B5G and 6G Networks: A Concise Review.” IEEE MECOM, 2024.", "https://ieeexplore.ieee.org/document/10882128"],
  ["M. T. Reda, Y. G. Gezahegn, L. Z. Kahsay, A. G. Akeza. “Rectangular Microstrip Patch Antenna Design for Indoor Positioning System Applications.” IEEE Wireless Africa, 2018.", ""],
  ["L. Z. Kahsay et al. “Vulnerability Database Analysis for 10 Years.” IEEE AFRICON, 2015.", "https://ieeexplore.ieee.org/document/7332048"],
  ["L. Z. Kahsay et al. “Evaluation of IEEE 802.15.6 MAC User Priorities with UWB PHY for Medical Applications.” IEEE ISMICT, 2013.", "https://ieeexplore.ieee.org/document/6521691"],
];

const SERVICE = [
  "Peer reviewer, IEEE Communications Letters and IEEE Communications Magazine",
  "Space Technology Training for Ethiopia, Korea Aerospace Research Institute with KAIST, 2016 (one of a few selected nationally)",
  "WiFiUS Summer School, University of Oulu, 2012",
  "Linux Routers and Community Networks (30 hours), Mekelle Institute of Technology with UPC Barcelona, 2015",
  "Huawei HCNA/HCNP Routing & Switching training programme, 2016",
  "Media: BBC Tigrinya, VOA, Deutsche Welle, Tigrai TV",
];
