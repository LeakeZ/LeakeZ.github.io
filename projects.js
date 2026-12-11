// ============================================================
// EDIT THIS FILE TO UPDATE YOUR PORTFOLIO.
// To add a project, copy one block below, paste it at the top
// of the list, and change the text. Nothing else needs editing.
// track must be one of: "ai-safety", "ml-data", "wireless"
// Leave a link as "" to hide its button.
// ============================================================
const SITE = {
  name: "Leake Zegeye Kahsay, PhD",
  tagline: "Trust & Safety · Generative-AI red teaming · Applied ML",
  intro: "I test where AI systems fail people, especially in the languages they were not built for. My background runs from cybersecurity research and a PhD in machine learning for wireless systems to front-line content moderation and Trust & Safety at Meta. Native in Tigrinya and Amharic.",
  email: "leakezegeye@gmail.com",
  linkedin: "https://www.linkedin.com/in/leakezegeye/",
  github: "https://github.com/LeakeZ",
};

const PROJECTS = [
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
  {
    title: "Reinforcement Learning for Optical Wireless Networks (O-RIS NOMA-VLC)",
    track: "wireless",
    date: "2021–2025 · PhD, Khalifa University",
    summary: "Deep reinforcement learning (PPO, curriculum learning) for joint optical-RIS assignment and NOMA power allocation in visible-light communication, benchmarked against genetic-algorithm, particle-swarm and greedy baselines.",
    highlights: ["9.5% throughput gain and 72% lower positioning error", "Published in IEEE Wireless Communications Letters, 2025"],
    tags: ["Deep RL", "PyTorch", "6G", "Visible-light communication"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Ten Years of Vulnerability Reports",
    track: "ml-data",
    date: "2013 · VTT, Finland",
    summary: "Automated extraction and keyword-based classification of 38,420+ SecurityFocus/BugTraq vulnerability reports spanning ten years, to show how threat patterns shift over time.",
    highlights: ["First-author IEEE conference paper: Vulnerability Database Analysis for 10 Years"],
    tags: ["Security data", "Text classification", "Trend analysis"],
    code: "",
    report: "",
    paper: "",
  },
];

const TRACKS = {
  "ai-safety": "AI safety & Trust and Safety",
  "ml-data": "ML & data",
  "wireless": "Wireless & signal processing",
};

const EXPERIENCE = [
  ["2026", "Market Specialist, Trust & Safety", "Meta, Dublin"],
  ["2021–2025", "PhD Researcher, Electrical & Computer Engineering", "Khalifa University, Abu Dhabi"],
  ["2021", "Content Moderator (Tigrinya, Amharic)", "Sama for Facebook, Nairobi"],
  ["2013–2021", "Assistant Professor & Head, Industry Linkage Office", "Mekelle Institute of Technology, Ethiopia"],
  ["2012–2013", "Research Scientist, Cybersecurity", "VTT Technical Research Centre of Finland"],
  ["2007–2010", "Researcher III & Main Section Head", "Information Network Security Agency, Ethiopia"],
];
