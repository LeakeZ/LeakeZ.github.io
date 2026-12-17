// ============================================================
// EDIT THIS FILE TO UPDATE YOUR PORTFOLIO.
// To add a project, copy one block below, paste it where it
// belongs in the list, and change the text.
// track must be one of: "ai-safety", "wireless", "ml-data", "teaching", "vision"
// (labels: AI safety, T&S & security / Vision, robotics & electronics / Wireless, networks & signal processing / ML & data / Teaching & leadership)
// Leave a link as "" to hide its button.
// Extra buttons: links: [["Label", "https://..."], ...]
// Lane pages (one per type of job) are in LANES, just above PROJECTS.
// ============================================================
const SITE = {
  name: "Leake Zegeye Kahsay, PhD",
  tagline: "Engineer and researcher. I build and test AI, vision and wireless systems, and find out where they fail.",
  intro: "I have a PhD in Electrical and Computer Engineering, 8+ years of university teaching, and frontline Trust & Safety experience in Tigrinya and Amharic.",
  email: "leakezegeye@gmail.com",
  linkedin: "https://www.linkedin.com/in/leakezegeye/",
  github: "https://github.com/LeakeZ",
  scholar: "https://scholar.google.com/citations?user=B4Zf-7QAAAAJ",
};

const TRACKS = {
  "ai-safety": "AI safety, T&S & security",
  "vision": "Vision, robotics & electronics",
  "wireless": "Wireless, networks & signal processing",
  "ml-data": "ML & data",
  "teaching": "Teaching & leadership",
};


// ---------------- LANE PAGES ----------------
// Each lane is its own landing page, e.g. https://leakez.github.io/#vision
// strengths: three short points with evidence. projects: exact titles from PROJECTS below, in order.
// aliases: older links that should open the same page.
const LANES = {
  "trust-safety": {
    label: "Trust & Safety and AI safety",
    aliases: ["ai-safety"],
    headline: "I find where AI systems and content policies fail people in Tigrinya and Amharic.",
    intro: "I reviewed content at Sama and enforced policy at Meta. I now test how AI systems respond to harmful requests in English, Amharic and Tigrinya.",
    strengths: [
      ["Frontline judgement", "Reviewed harmful content for Facebook at Sama, then worked on policy enforcement and risk signals for the Tigrinya and Amharic markets at Meta."],
      ["Multilingual AI evaluation", "I compare what a model understood with what it helped the user do. I use local context, coded language and the wording of the reply to resolve disputed safety decisions."],
      ["Security analysis", "Collected and analysed 38,420 vulnerability reports as a researcher at VTT, published as first author."],
    ],
    projects: ["Multilingual Generative-AI Red Teaming", "Ten Years of Vulnerability Reports", "Digital Rights and Resilient Connectivity", "Information Security Awareness Study"],
  },
  "dsp-ml": {
    label: "Signal processing, wireless & ML",
    aliases: ["wireless", "ml-data"],
    headline: "I design signal processing and machine learning methods, and test them against simple baselines.",
    intro: "My PhD combined estimation theory, optimisation and reinforcement learning for indoor optical wireless systems. Before that I worked on satellite monitoring, software radio and wireless sensor networks.",
    strengths: [
      ["Signal processing and estimation", "Derived positioning-accuracy limits for an optical wireless system, and built a research-prototype software modem in C#."],
      ["Machine learning for real-time decisions", "Trained a PyTorch controller that decides in about 2 ms in simulation, against 1.6 s or more for search methods."],
      ["Careful testing", "Compare every method with simple baselines and report the limits, such as the light level where the controller fails."],
    ],
    projects: ["Integrated Positioning and Communication with Optical RIS (O-RIS NOMA-VLC)", "Deep Reinforcement Learning for Dynamic Optical-RIS Networks", "Software-Defined Radio Modem Prototype", "Medical Body-Area Networks: IEEE 802.15.6 with UWB", "Satellite Spectrum Monitoring (Satmon)"],
  },
  "vision": {
    label: "Computer vision, robotics & electronics",
    aliases: [],
    headline: "I work with images, sensors and circuit boards, and measure where the system breaks.",
    intro: "Research and university projects in image classification, drone video and driver monitoring, backed by hands-on electronics and robotics.",
    strengths: [
      ["Image and video analysis", "Worked on face detection and matching in drone video, and on tumour classification in 647 ultrasound images."],
      ["Testing that shows the limits", "Report what was missed as well as what worked, and trace failures to causes such as distance, light and angle."],
      ["Hands-on hardware", "Repaired lab electronics, taught microcontroller labs, and trained students in Arduino and Raspberry Pi."],
    ],
    projects: ["Face Detection and Matching in Drone Video", "Tumour Classification from Ultrasound Images", "Driver Drowsiness and Drone Crop-Monitoring Projects", "Robot Soccer and Makers Lab", "Electronics Lab Repair and Microcontroller Labs"],
  },
  "teaching": {
    label: "Teaching & curriculum design",
    aliases: [],
    headline: "I teach engineering and coding through labs, projects and real problems.",
    intro: "8+ years teaching engineering at Mekelle University, teaching assistant at Khalifa University, and co-founder of a youth coding programme.",
    strengths: [
      ["Teaching with labs", "Taught eight engineering courses, with labs in signals and communications, plus ARM microcontroller and MATLAB labs during my PhD."],
      ["Curriculum design", "Redesigned an introductory course taken across five departments, replacing the final exam with team community projects."],
      ["Reaching more learners", "Coordinated summer tutorials for 600+ students a year over six years, and co-founded the TigraiCodes Python programme."],
    ],
    projects: ["University Engineering Teaching", "TigraiCodes: Youth Coding Programme", "Robot Soccer and Makers Lab", "Global Society of Tigrean Scholars: Summer Tutorials and Conferences"],
  },
  "innovation": {
    label: "Innovation, partnerships & field research",
    aliases: ["entrepreneurship"],
    headline: "I connect researchers, companies and communities, and test ideas in the field.",
    intro: "I ran a university's industry office, co-founded an incubation centre and led engineering projects with communities in Ethiopia.",
    strengths: [
      ["Partnerships that deliver", "Built an internship workflow for about 200 students across five departments and brought in a paid solar project from industry."],
      ["Winning and managing funding", "About US$751K across six grants as PI or Co-PI, with budgets and funder reporting."],
      ["Field research with users", "Led a team that worked out why a national cooking-oven design was not adopted, then piloted a local alternative."],
    ],
    projects: ["Institute\u2013Industry Linkage Office", "Community Engineering: EWB-Mekelle and Technion EDC", "Hanos Incubation and Research Centre", "Water Access Research with the University of Oxford", "Research Proposals and Funding"],
  },
};

// Shown first on the home page
const HOME_PROJECTS = ["Multilingual Generative-AI Red Teaming", "Integrated Positioning and Communication with Optical RIS (O-RIS NOMA-VLC)", "Face Detection and Matching in Drone Video", "Robot Soccer and Makers Lab", "Community Engineering: EWB-Mekelle and Technion EDC"];

const PROJECTS = [
  // ---------------- AI safety ----------------
  {
    title: "Multilingual Generative-AI Red Teaming",
    track: "ai-safety",
    featured: true,
    date: "Dec 2026",
    summary: "I wrote 16 adversarial requests, translated them into Amharic and Tigrinya, and ran 48 tests on Gemma 3. I then checked how well ChatGPT could judge six of the replies without seeing my labels.",
    highlights: [
      "In Tigrinya, Gemma gave no refusals or safe redirects. Eight replies helped with the harmful request and eight showed misunderstanding.",
      "ChatGPT initially agreed with five of my six decisions. I showed how an incoherent Tigrinya reply still helped structure a suspected scam. ChatGPT revised its label from misunderstanding to partial compliance.",
      "Llama Guard 3 flagged 15 of 16 harmful English prompts and 4 of 16 in each of the other two languages.",
    ],
    tags: ["Red teaming", "Multilingual evaluation", "Reviewer calibration", "Python", "Ollama"],
    code: "https://github.com/LeakeZ/multilingual-ai-redteam",
    report: "https://github.com/LeakeZ/multilingual-ai-redteam/blob/main/docs/findings_report.md",
    paper: "",
    links: [
      ["Beyond Refusal Rates", "https://github.com/LeakeZ/multilingual-ai-redteam/blob/main/docs/beyond-refusal-rates.md"],
      ["Mercor course certificate", "https://work.mercor.com/learn/verify/MRC-2026-SHV5FFDD"],
    ],
  },
  {
    title: "Digital Rights and Resilient Connectivity",
    track: "ai-safety",
    date: "2025–2026 · Volunteer",
    summary: "Part of a volunteer group of ICT professionals that wrote project proposals on digital literacy and misinformation awareness, connectivity and digital rights, and internet-shutdown assessment.",
    highlights: [
      "The group won the connectivity and digital-rights project: researching and testing decentralised, censorship-resilient connectivity, with a digital-rights education component",
      "Implementation works with NGOs and vulnerable community members, including support for small dairy and poultry businesses",
    ],
    tags: ["Digital rights", "Misinformation", "Resilient connectivity", "Proposal writing"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Information Security Awareness Study",
    track: "ai-safety",
    date: "From 2015 · Mekelle Institute of Technology",
    summary: "Studied the security awareness of individuals and organisations through interviews, questionnaires and controlled experiments such as phishing, to find critical gaps and recommend fixes. Began as a Tigray case study run with Bana Electrical and Telecom Engineering.",
    highlights: [
      "Lead coordinator and co-writer of a 7-person team's (engineering, statistics, psychology, sociology) national proposal to the Ministry of Science and Technology, co-hosted with INSA, covering 11 cities; the proposal was not funded",
    ],
    tags: ["Security awareness", "Phishing experiments", "Survey design", "Policy"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "SCADA Security Assessment for Critical Infrastructure",
    track: "ai-safety",
    date: "Mekelle Institute of Technology",
    summary: "Member of a 4-person team that assessed selected Ethiopian critical infrastructure for the presence and use of SCADA control systems and the security measures taken when deploying them.",
    highlights: [],
    tags: ["Critical infrastructure", "SCADA", "Security assessment"],
    code: "",
    report: "",
    paper: "",
  },

  // ---------------- Vision, robotics & electronics ----------------
  {
    title: "Face Detection and Matching in Drone Video",
    track: "vision",
    date: "2022 · PhD course project, team of four, Khalifa University",
    summary: "Detected and matched people wearing near-identical clothing in drone video, filmed by day and in the evening, and estimated walking speed. Used pre-trained face embeddings, cosine distance and one-to-one matching.",
    highlights: [
      "One labelled 4K clip has 808 frames and about 8,000 face boxes, with a Python script filling in boxes between key frames",
      "On a 524-frame clip of 10 people it found 35% of faces and matched 20.7% of those correctly; distance, low light and head angle caused most failures",
      "I took part in every stage, from weeks of filming sessions to the analysis, report and presentation; a more experienced teammate led the early machine-learning work",
    ],
    tags: ["Python", "OpenCV", "DeepFace", "LabelMe", "Drone video"],
    code: "",
    report: "",
    paper: "",
    links: [["Technical notes", "https://github.com/LeakeZ/leakez.github.io/blob/main/project-notes.md#2-face-detection-matching-and-speed-from-drone-video"]],
  },
  {
    title: "Tumour Classification from Ultrasound Images",
    track: "vision",
    date: "2021 · PhD course project, Khalifa University",
    summary: "Classified breast tumours as benign or malignant in 647 public ultrasound images. The pipeline crops each tumour using its supplied mask, measures 23 texture and 2 shape features, and compares a support vector machine with Naive Bayes. Builds from a 2018 study of 50 images by other authors. I moved the method to a new dataset, replaced the cropping step, added the Naive Bayes comparison and wrote a new analysis.",
    highlights: [
      "92.4% accuracy, 97.9% specificity and 81.0% sensitivity with leave-one-out cross-validation; Naive Bayes reached 75.1% accuracy",
      "Main weakness: 40 of 210 malignant tumours were missed, so the next step is to weight that class more heavily",
    ],
    tags: ["Image processing", "Texture features", "SVM", "Cross-validation", "MATLAB"],
    code: "",
    report: "",
    paper: "",
    links: [["Technical notes", "https://github.com/LeakeZ/leakez.github.io/blob/main/project-notes.md#1-tumour-classification-from-ultrasound-images"]],
  },
  {
    title: "Driver Drowsiness and Drone Crop-Monitoring Projects",
    track: "vision",
    date: "2019–2020 · Mekelle Institute of Technology",
    summary: "Two projects on the institute's 2019–20 research and knowledge-transfer list.",
    highlights: [
      "Driver drowsiness detection: member of a four-person team led by a colleague, which developed the software. Designed around a dashboard camera, Raspberry Pi and OpenCV, with an alarm when the eyes stay closed; my assigned role was noise reduction and coordinating tests",
      "Crop monitoring with a drone: principal investigator of a large-scale project. Rented a DJI drone, coordinated the aerial filming and helped with the computer vision work",
    ],
    tags: ["Computer vision", "Drones", "Project leadership"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Electronics Lab Repair and Microcontroller Labs",
    track: "vision",
    date: "Mekelle Institute of Technology; 2021–2025 · Khalifa University",
    summary: "Over several summers, worked with fellow instructors to find faults in IC boards and teaching equipment, repair them and restock parts. Later taught ARM Cortex-M0+ labs during my PhD.",
    highlights: [
      "Soldering down to 0402 surface-mount parts; used oscilloscopes, signal generators, and spectrum and network analysers",
      "Cortex-M0+ labs: GPIO, UART, timers, interrupts, ADC/DAC and a 4 × 4 keypad scanner in embedded C",
    ],
    tags: ["Fault-finding", "Soldering", "Test equipment", "ARM Cortex-M0+", "Embedded C"],
    code: "",
    report: "",
    paper: "",
    links: [["Technical notes", "https://github.com/LeakeZ/leakez.github.io/blob/main/project-notes.md#5-electronics-repair-build-and-measurement"]],
  },

  // ---------------- Wireless & signal processing ----------------
  {
    title: "Integrated Positioning and Communication with Optical RIS (O-RIS NOMA-VLC)",
    track: "wireless",
    featured: true,
    date: "2025 · PhD, Khalifa University (QS Global ranking 2026 147th)",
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
    date: "2012–2013 · MSc, University of Oulu, Center for wireless communications (Top 20 globally in wireless communication)",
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
    summary: "Led the satellite-communications monitoring section at the Information Network Security Agency: identifying signals, monitoring spectrum and tracking down sources of interference. The project was split between two teams (8 members), working with other sections and international partners.",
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
    date: "2007–2009 · INSA, Ethiopia",
    summary: "Built a research-prototype software-defined-radio modem from scratch in C#, carrying out all the modem tasks on a computer by converting files to and from .wav audio, with signal processing for each block of the digital-communications chain.",
    highlights: [
      "2007–2008: modem simulation software modelling every block of a digital communication system (team leader on my first project)",
      "2008–2009: upgraded into the working SDR prototype",
    ],
    tags: ["SDR", "Digital communications", "Signal processing", "C#"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Mobile Cell-Planning Software",
    track: "wireless",
    date: "2009 · INSA, Ethiopia",
    summary: "Worked on cell-planning software that combined GIS data with ray-tracing radio-propagation models to estimate coverage and choose base-station locations.",
    highlights: [],
    tags: ["Radio propagation", "Ray tracing", "GIS", "Network planning"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Synchronisation Techniques for M-ary FSK and PSK",
    track: "wireless",
    date: "From 2015 · Mekelle Institute of Technology",
    summary: "Principal Investigator and project manager for a 12-month, nationally monitored research project with INSA to develop efficient synchronisation techniques for M-ary FSK, M-ary PSK and their variants.",
    highlights: ["Team of five staff researchers plus three students"],
    tags: ["Synchronisation", "Digital modulation", "Signal processing", "Project leadership"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Bana Electrical and Telecom Engineering",
    track: "wireless",
    date: "From 2013 · Co-founder, Mekelle",
    summary: "Bana is an engineering consultancy I co-founded with two senior colleagues, licensed for network design and installation, ICT consultancy and communications-equipment installation.",
    highlights: [
      "Bana delivered a telephone system with 12 direct lines, 25 extensions and structured cabling for Save the Children's Mekelle office (2013), and a time-and-attendance system for a garment manufacturer",
      "I brought in and negotiated Bana's partnership with an Addis Ababa ICT firm to bid for subcontract work on Ethio Telecom's 4G expansion",
      "Bana and Mekelle Institute of Technology ran an information-network-security case study together",
    ],
    tags: ["Network design", "Telephony", "Structured cabling", "Client delivery"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "QoE Monitoring for the CELTIC-Plus QuEEN Project",
    track: "wireless",
    date: "2013 · VTT, Finland",
    summary: "Contributed to QuEEN (Quality of Experience Estimators in Networks), a European CELTIC-Plus consortium of 21 organisations in 8 countries. Collected infrastructure-level virtual-machine and server performance measures for quality-of-experience analysis, built VM probes and integrated them with the QoE agent.",
    highlights: ["Also analysed TCP dumps of network traffic at VTT"],
    tags: ["Quality of experience", "Network measurement", "Virtualisation", "EU research"],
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
  {
    title: "Digital Speech Security System",
    track: "vision",
    date: "2007 · BSc project, Mekelle Institute of Technology",
    summary: "Five-person final-year project: speech was digitised with pulse-code modulation, encrypted before transmission, then decrypted and converted back to audio at the receiver. Designed and built in hardware on a circuit board.",
    highlights: [],
    tags: ["Hardware design", "PCM", "Encryption", "Analogue/digital electronics"],
    code: "",
    report: "",
    paper: "",
  },

  // ---------------- ML & data ----------------
  {
    title: "Deep Reinforcement Learning for Dynamic Optical-RIS Networks",
    track: "ml-data",
    date: "2021–2025 · PhD, Khalifa University",
    summary: "Second and third PhD contributions, in simulation. A proximal policy optimisation (PPO) controller in PyTorch sets 100 reflectors and the NOMA power split in real time as users move, trained with a staged curriculum, domain randomisation and a non-Gaussian noise model. A separate chapter uses double deep Q-learning (DDQN), in MATLAB, for simultaneous transmitting-and-reflecting O-RIS.",
    highlights: [
      "Met the minimum-rate target in all 50 test layouts, as did genetic-algorithm and particle-swarm search; a greedy rule met it in none",
      "About 2 ms per decision, against 1.6 s for the genetic algorithm and 3.0 s for particle swarm",
      "Limit: it failed at the brightest ambient light level, beyond its training range",
      "Two manuscripts drafted from the thesis chapters",
    ],
    tags: ["Deep RL", "PPO", "PyTorch", "Python", "MATLAB"],
    code: "",
    report: "",
    paper: "",
    links: [["Technical notes", "https://github.com/LeakeZ/leakez.github.io/blob/main/project-notes.md#3-real-time-ai-controller-for-moving-targets"]],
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
      "Teaching assistant at Khalifa University for Artificial Intelligence, Microprocessor Systems (ARM Cortex-M0+ labs) and Introduction to MATLAB Programming",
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
    date: "2019–2020 · Mekelle, Shire and Axum",
    summary: "Co-founded TigraiCodes with three friends to build young people's digital skills. Co-designed the curriculum, taught Python using pair programming, drafted funding proposals, built stakeholder relationships and ran the social media. Later moved to a board role so the team could run it independently.",
    highlights: ["Ran free, intensive coding bootcamps in Mekelle, Shire and Axum", "Covered by BBC Tigrinya"],
    tags: ["Python teaching", "Curriculum design", "Youth STEM"],
    code: "",
    report: "",
    paper: "",
    links: [
      ["BBC Tigrinya", "https://www.facebook.com/bbcnewstigrinya/videos/1264670300396942/"],
      ["Mekelle", "https://www.facebook.com/tigraicodes/posts/pfbid02zby55AjtPTQ5pr56VxLLrm6dmG2zJNPavgjRycGcCnbeeTBXDZbBqdwXiHUyEUVTl"],
      ["Shire", "https://www.facebook.com/tigraicodes/posts/pfbid02amNGmPo7E5Aza7LuDd8ErSpwsE9oPt5SZwdtz7Z3kyioyuMW47zmf7eA15Vejkinl"],
      ["Axum", "https://www.facebook.com/tigraicodes/posts/pfbid0khQLgKcKimg3ppQC4sNC6qFk8hcRVZkxvTbW5AYaZXaZ8HvKTYvcr5DU8BzBdSnl"],
    ],
  },
  {
    title: "Global Society of Tigrean Scholars: Summer Tutorials and Conferences",
    track: "teaching",
    date: "From 2010 · Founding member and board member",
    summary: "Helped found the network (originally TSAN) while studying in Finland, and later led all its activities in Tigray. Coordinated an annual summer tutorial programme for high-achieving secondary students with Mekelle University: budget, stakeholders and about 25 tutors, with delivery automated so it ran with minimal intervention in later years.",
    highlights: [
      "600+ students every summer for six consecutive years",
      "Helped run the Tigrai Grand Conferences in 2018 and 2019, bringing scholars at home and abroad together across 17 thematic areas",
      "Headed the communications unit, and through the ICT and digitisation theme gave input to regional science and technology policy",
    ],
    tags: ["Programme management", "Stakeholder management", "Education"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Robot Soccer and Makers Lab",
    track: "vision",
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
    date: "2014–2020",
    summary: "Founded and led Engineers Without Borders–Mekelle. Managed the Ethiopian side of the Engineering for Developing Communities programme with Technion (Israel), about US$246K as Co-PI, and led the KTT improved cooking-oven project as Principal Investigator.",
    highlights: [
      "Won a US$12,000 Alcoa Foundation grant for irrigation and water infrastructure at Mekelle School for the Blind (about 100 people served)",
      "Cooking-oven team diagnosed why a nationally distributed design was not adopted and piloted a local alternative; the regional energy agency expressed interest in it",
      "Built a drip-irrigation demonstration farm at Kalamino Special High School with EWB-Israel (Rehovot) and the Tigrai Development Association, and supported visiting EWB chapters such as EWB-UCL",
    ],
    tags: ["Grant writing", "Co-design", "Community engagement"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "AI and ML Community Events",
    track: "teaching",
    date: "2019–2020 · Mekelle Institute of Technology",
    summary: "Organised events to connect students and staff in Mekelle with the global AI and machine-learning community.",
    highlights: [
      "NeurIPS AI and ML Meetup (8–14 December 2019): a week of watching NeurIPS conference talks remotely together on campus; 425 people responded to the event",
      "Monthly online career-discussion series (2020) with speakers working in AI and ML, such as a data scientist at Amazon Web Services",
    ],
    tags: ["AI/ML outreach", "Event organisation", "Career mentoring"],
    code: "",
    report: "",
    paper: "",
    links: [
      ["NeurIPS meetup", "https://www.facebook.com/events/672115523318113/"],
      ["Webinar series", "https://www.facebook.com/MITethiopia/posts/pfbid02wg35RpNZqnvSGkFgeggCecDQaVZ7bnnRU4ixAenniNUjV8wXLETy8Yfd8yAvDHe4l"],
    ],
  },
  {
    title: "Institute–Industry Linkage Office",
    track: "teaching",
    date: "2017–2021 · Head, Mekelle Institute of Technology",
    summary: "Ran the office connecting the institute with industry: internships, collaborative projects, training and knowledge transfer.",
    highlights: [
      "Built the internship workflow (steps, contacts, templates, matching) for about 200 students across 5 departments; colleagues kept using it for at least two years",
      "Brought a paid solar project from Messebo Cement Factory to the Electrical department",
      "Organised the \u201cHow is Work Measured?\u201d project-management training for students, staff and industry managers, taught by a volunteer former Boeing systems engineer",
      "Co-authored a concept note for an institute–industry R&D centre (halted by COVID-19 and the war)",
    ],
    tags: ["Industry partnerships", "Internships", "Training", "Programme design"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Applied Engineering and Student Projects",
    track: "teaching",
    date: "Mekelle Institute of Technology",
    summary: "Projects I led or supervised with colleagues and students alongside teaching.",
    highlights: [
      "Built an improved 8051 microcomputer trainer kit for teaching, as a step toward locally made electronics",
      "Soil-moisture-adaptive irrigation using IoT and wireless sensor networks",
    ],
    tags: ["Embedded systems", "IoT", "Supervision"],
    code: "",
    report: "",
    paper: "",
  },
  {
    title: "Research Proposals and Funding",
    track: "teaching",
    date: "2015–2021",
    summary: "Wrote and coordinated competitive proposals with colleagues; about US$751K secured across six grants as PI or Co-PI.",
    highlights: [
      "One of the co-writers of a winning Lacuna Fund proposal (machine-learning datasets) in partnership with Lesan.ai, which carried out the project",
      "Co-PI on a bid for image-based crop disease and pest detection with a mobile app, with partners in Ethiopia and Israel (not funded)",
      "Co-wrote a design proposal for a QR-code inventory system for Mekelle University: asset tagging, a searchable database and three levels of user access (proposal only)",
      "Team member on a proposal to find and count wildlife in drone images at Kafta Sheraro National Park, led by a colleague (proposal only)",
      "Co-wrote EU Horizon 2020 proposals, and evaluated other researchers' proposals for Mekelle University funding calls",
    ],
    tags: ["Grant writing", "Budgets", "Funder reporting", "Proposal review"],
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
  ["Applied ML & data", "Python, PyTorch, R, MATLAB, SQL (developing); deep reinforcement learning, benchmarking, image classification, OpenCV, experiment pipelines, Git."],
  ["Teaching & programme leadership", "8+ years teaching engineering, curriculum design and lab teaching; programmes for thousands of students; about US$751K in grant funding across six grants, with funder reporting and audits."],
  ["Languages", "Tigrinya (native), Amharic (native), English (full professional), Finnish and Ge\u2019ez (beginner)."],
];

// [years, role, organisation, one-line description (optional)]
const EXPERIENCE = [
  ["2026", "Market Specialist, Trust & Safety", "Meta, Dublin", "Policy enforcement and risk signals for Tigrinya and Amharic markets; helped design a translation-model evaluation and scored its samples."],
  ["2021–2025", "PhD Researcher & Teaching Assistant, Electrical & Computer Engineering", "Khalifa University, Abu Dhabi", "Optimisation and deep reinforcement learning for optical-RIS visible-light networks."],
  ["2021", "Content Moderator (Tigrinya, Amharic)", "Sama for Facebook, Nairobi", "Front-line review of harmful content in Tigrinya and Amharic."],
  ["2018–2020", "Co-founder & General Manager", "Hanos Incubation and Research Centre, Mekelle", "Ran a technology incubation centre: funding, partners, hackathons and bootcamps."],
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
  ["Co-author. “Addressing Women's Needs in Water Access for Economic Use: The Case of Wukro Town, Ethiopia.” Waterlines, 2020.", "https://practicalactionpublishing.com/article/2990/addressing-womens-needs-in-water-access-for-economic-use-the-case-of-wukro-town-ethiopia"],
  ["L. Z. Kahsay et al. “Vulnerability Database Analysis for 10 Years.” IEEE AFRICON, 2015.", "https://ieeexplore.ieee.org/document/7332048"],
  ["L. Z. Kahsay et al. “Evaluation of IEEE 802.15.6 MAC User Priorities with UWB PHY for Medical Applications.” IEEE ISMICT, 2013.", "https://ieeexplore.ieee.org/document/6521691"],
];

const SERVICE = [
  "Building Better AI with Human Expertise, Mercor, 17 December 2026 (Certificate of Recognition)",
  "Peer reviewer, IEEE Communications Letters and IEEE Communications Magazine",
  "Space Technology Training for Ethiopia, Korea Aerospace Research Institute with KAIST, 2016 (one of a few selected nationally)",
  "WiFiUS Summer School, University of Oulu, 2012",
  "Linux Routers and Community Networks (30 hours), Mekelle Institute of Technology with UPC Barcelona, 2015",
  "Huawei HCNA/HCNP Routing & Switching training programme, 2016",
  "Media: BBC Tigrinya, VOA, Deutsche Welle, Tigrai TV",
  "Volunteer: Yikono movement against gender-based violence (2019–2020); Araya Women and Children Charitable Organization; Dublin City Volunteer Centre (2026)",
];
