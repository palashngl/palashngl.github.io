export const profile = {
  name: "Dr. Palash Yuvraj Ingle",
  shortName: "Palash Ingle",
  title: "Research Professor",
  affiliation: "Sejong University",
  location: "Seoul, South Korea",
  email: "palashngl@gmail.com",
  lead:
    "I build AI and robotics systems for safety-critical environments: video surveillance, IoT, SLAM, and LiDAR–camera fusion for autonomous vehicles.",
  about:
    "Dr. Palash Yuvraj Ingle is a Research Professor in the Department of Computer Science and Information Security and Convergence Engineering for Intelligent Drone at Sejong University, Seoul, South Korea.",
  tags: [
    "AI & Robotics",
    "SLAM",
    "Autonomous Systems",
    "LiDAR Fusion",
    "Video Surveillance",
    "IoT Security",
    "Transformer models",
  ],
  researchAreas: [
    {
      title: "Artificial intelligence for security",
      detail: "Video surveillance and the Internet of Things (IoT).",
    },
    {
      title: "LiDAR and sensory fusion",
      detail: "Sensor fusion methods for autonomous vehicles and field robots.",
    },
    {
      title: "Robotics",
      detail:
        "Autonomous systems, SLAM, and early humanoid manipulation and tele-operation research.",
    },
  ],
  education: [
    {
      degree: "Ph.D. (Dual Degree)",
      field:
        "Computer & Information Security and Convergence Engineering for Intelligent Drone",
      place: "Sejong University, Seoul",
      year: "2023",
    },
    {
      degree: "M.Tech",
      field: "Computer Science & Engineering",
      place:
        "J.C. Bose University of Science & Technology (formerly YMCA)",
      year: "2019",
    },
    {
      degree: "M.Sc.",
      field: "Information Technology",
      place: "Mumbai University",
      year: "2016",
    },
    {
      degree: "NET Qualified",
      field: "National Eligibility Test (NET)",
      place: "India",
      year: "",
    },
  ],
  links: {
    email: "mailto:palashngl@gmail.com",
    cv: "/Palashcv.pdf",
    github: "https://github.com/palashngl",
    scholar:
      "https://scholar.google.com/citations?user=YZCsmg0AAAAJ&hl=en",
    orcid: "https://orcid.org/0000-0002-1118-1295",
    ieee: "https://ieeexplore.ieee.org/author/368048914471319",
    researchgate: "https://www.researchgate.net/profile/Palash-Ingle-2",
    youtube: "https://www.youtube.com/@palashingle861",
    linkedin: "https://www.linkedin.com/in/palash-ingle-9892a1118",
    site: "https://palashngl.github.io/",
  },
} as const

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#prototypes", label: "Prototypes" },
  { href: "#work", label: "Work" },
  { href: "#projects", label: "Projects" },
  { href: "#ip", label: "특허·SW" },
  { href: "#github", label: "GitHub" },
  { href: "#publications", label: "Publications" },
  { href: "#awards", label: "Awards" },
  { href: "#media", label: "Media" },
  { href: "#contact", label: "Contact" },
] as const

export const organizations = [
  {
    title: "President & Founder — ZERO",
    body: "Zealous Emerging Revolution Organization (ZERO): community upliftment in Mumbai's slums and rural regions through education, health, and tech-enabled initiatives.",
    location: "Mumbai, India",
    className: "from-rose-500 to-violet-600",
  },
  {
    title: "Founder — Anatta Intelligence Labs",
    body: "“Transcending Self. Transforming Systems.” Focus areas: SkyLogic (AI drones), VigyaanTron (disaster robotics), and NeuroVenom (scorpionomics).",
    location: "Rural Malkapur, Buldhana, India",
    logo: "/images/anatta-logo.png",
    className: "from-cyan-500 to-green-600",
  },
  {
    title: "Member — INTOPER",
    body: "INTOPER is a startup with a global network of researchers and professionals contributing across AI, robotics, and IoT.",
    location: "Seoul, South Korea",
    href: "https://intoper.com/",
    className: "from-blue-500 to-cyan-500",
  },
] as const

export const prototypes = [
  {
    title: "UGCV Prototype",
    meta: "2016 · M.Sc. in Information Technology · Mumbai University",
    description:
      "An early unmanned ground vehicle prototype developed for hazardous-object handling and remote operation. This project marked the beginning of my practical work in mobile robotics and robotic manipulation.",
    caption:
      "UGCV — Unmanned Ground Counter-IED Vehicle prototype developed during my M.Sc. research.",
    images: [
      {
        src: "/images/ugcv-1.jpg",
        alt: "UGCV prototype, front three-quarter view",
        width: 1600,
        height: 2142,
      },
      {
        src: "/images/ugcv-2.jpg",
        alt: "UGCV prototype in a workshop",
        width: 1600,
        height: 900,
      },
    ],
  },
  {
    title: "M.Tech Project Prototype",
    meta: "2019 · M.Tech. in Computer Science & Engineering · YMCA University",
    description:
      "A mobile robotic prototype representing my graduate-stage embedded systems and robotics work, integrating practical electronics, mobility, and experimental hardware development.",
    caption:
      "M.Tech prototype with embedded robotic integration and experimental hardware implementation.",
    images: [],
  },
  {
    title: "DisasterSLAM Rover",
    meta: "2026 · Research Professor · Sejong University",
    description:
      "My latest rover platform for disaster-response research, designed around SLAM, field mobility, perception, and multi-sensor intelligence for real-world hazardous environments.",
    caption:
      "DisasterSLAM Rover — a modern disaster-response rover platform for SLAM, navigation, and intelligent environmental perception.",
    images: [
      {
        src: "/images/disaster-1.jpg",
        alt: "DisasterSLAM Rover, left side",
        width: 1800,
        height: 1200,
      },
      {
        src: "/images/disaster-2.jpg",
        alt: "DisasterSLAM Rover, front view",
        width: 1800,
        height: 1200,
      },
      {
        src: "/images/disaster-3.jpg",
        alt: "DisasterSLAM Rover, rear three-quarter view",
        width: 1200,
        height: 1800,
      },
    ],
  },
] as const

export const positions = [
  {
    title: "Research Professor — Sejong University",
    period: "Current · Seoul, South Korea",
    body: "Departments: Computer Science & Information Security; Convergence Engineering for Intelligent Drone. Leading applied AI in security, sensor fusion, and real-time systems.",
  },
  {
    title: "Postdoctoral Researcher — Sejong University",
    period: "Seoul, South Korea",
    body: "Completed postdoctoral research focusing on video surveillance, IoT security, and LiDAR-driven sensor fusion.",
  },
  {
    title: "Assistant Professor — K.J. Somaiya College of Science & Commerce, Mumbai",
    period: "Mumbai, India",
    body: "Taught computer science and conducted early research before transitioning to a research-focused role in South Korea.",
  },
] as const

export const cidSlam = {
  title: "Collaborative Intelligence for Disaster SLAM (CID-SLAM)",
  summary:
    "Unified R&D track for fire and disaster response that combines visual-inertial SLAM, multi-sensor fusion (RGB, LiDAR, thermal, gas/smoke/flame/IR/temperature), and LLM-aided narration for situational awareness. Goal: localize ignition points, co-build maps, and generate actionable summaries for first responders.",
  items: [
    {
      title: "SLAM-based Fire Localization",
      detail:
        "Fuse fire/object detection with SLAM + GPS to geo-pin ignition locations and track fire spread.",
      href: "https://github.com/palashngl/Fire_detection_system_DST_Transformer_CNN",
      label: "Repo",
    },
    {
      title: "FireVerse3D (UE5 Simulations)",
      detail:
        "Procedural UE5 fire scenes to synthesize training data with domain randomization and sensor models.",
    },
    {
      title: "VisionInferNet",
      detail:
        "Xception+SE model (focal loss) for robust fire image classification; supports the CID-SLAM perception stack.",
    },
    {
      title: "FireFormer",
      detail:
        "Transformer-based multi-sensor fusion using DST to output calibrated fire/no-fire confidence.",
      href: "https://github.com/OnlyPaperT/FireFormer_dataset",
      label: "Dataset",
    },
    {
      title: "FireSentryV3",
      detail: "CNN backbone for rapid image-level fire triage on edge devices.",
    },
    {
      title: "FireNarrator",
      detail:
        "LLM pipeline that converts sensor and vision streams into concise incident synopses for human teams.",
      href: "https://github.com/palashngl/FireNarrator",
      label: "Project",
    },
  ],
} as const

export const projects = [
  {
    title: "EnvGuard",
    body: "Environment-centric risk-aware robot navigation using infrastructure-mounted cameras and sensors, Bayesian latent risk belief estimation, and risk-aware planning for proactive hazard avoidance.",
    href: "https://github.com/palashngl/EnvGuard",
    label: "GitHub",
  },
  {
    title: "LiDAR Mapping in Autonomous Vehicle",
    body: "Real-time LiDAR mapping with loop-closure and pose-graph optimization. Produces occupancy/TSDF maps and drivable area layers for downstream planning.",
  },
  {
    title: "Abnormal Video Synopsis",
    body: "Detect anomalies in long surveillance streams and compose a brief synopsis ranked by anomaly score for rapid review.",
  },
  {
    title: "Drone Video Synopsis",
    body: "Compressed mission summaries from UAV footage via trajectory-tube clustering fused with flight telemetry; outputs geo-tagged highlight reels.",
  },
  {
    title: "NeuroLink Drive (Autonomous Vehicle)",
    body: "Learning module that links perception to low-latency driving intent and path updates; explores sensor fusion and neural controllers in simulation.",
  },
  {
    title: "Humanoid Robot",
    body: "Research on locomotion control, perception, and tele-operation; early work on whole-body control and manipulation under uncertainty.",
  },
] as const

export type Publication = {
  title: string
  authors: string
  venue: string
  year: string
  href?: string
}

export const publications: {
  journals: Publication[]
  conferences: Publication[]
  preprints: Publication[]
} = {
  journals: [
    {
      title:
        "Real-time abnormal object detection for video surveillance in smart cities",
      authors: "P.Y. Ingle, Y.G. Kim",
      venue: "Sensors 22(10):3862, 2022",
      year: "2022",
      href: "https://doi.org/10.3390/s22103862",
    },
    {
      title:
        "DVS: A drone video synopsis towards storing and analyzing drone surveillance data in smart cities",
      authors: "P.Y. Ingle, Y.K. Kim, Y.G. Kim",
      venue: "Systems 10(5):170, 2022",
      year: "2022",
      href: "https://doi.org/10.3390/systems10050170",
    },
    {
      title: "Multiview abnormal video synopsis in real-time",
      authors: "P.Y. Ingle, Y.G. Kim",
      venue: "Engineering Applications of Artificial Intelligence 123:106406, 2023",
      year: "2023",
      href: "https://doi.org/10.1016/j.engappai.2023.106406",
    },
    {
      title:
        "Video synopsis algorithms and framework: A survey and comparative evaluation",
      authors: "P.Y. Ingle, Y.G. Kim",
      venue: "Systems 11(2):108, 2023",
      year: "2023",
      href: "https://doi.org/10.3390/systems11020108",
    },
    {
      title:
        "Image enhancement and exposure correction using convolutional neural network",
      authors: "M. Parab, A. Bhanushali, P. Ingle, B.N. Pavan Kumar",
      venue: "SN Computer Science 4(2):204, 2023",
      year: "2023",
      href: "https://scholar.google.com/scholar?q=Image+enhancement+and+exposure+correction+using+convolutional+neural+network+Ingle",
    },
    {
      title:
        "Panoramic Video Synopsis on Constrained Devices for Security Surveillance",
      authors: "P.Y. Ingle, Y.G. Kim",
      venue: "Systems 13(2):110, 2025",
      year: "2025",
      href: "https://doi.org/10.3390/systems13020110",
    },
    {
      title:
        "Privacy-Preserving Spatial Crowdsourcing Drone Services for Post-Disaster Infrastructure Monitoring: A Conditional Federated Learning Approach",
      authors:
        "J. Akram, A. Akram, P. Ingle, R.H. Jhaveri, A. Anaissi, A. Akhundzada",
      venue:
        "IEEE Journal of Selected Topics in Applied Earth Observations and Remote Sensing, 2025",
      year: "2025",
      href: "https://doi.org/10.1109/JSTARS.2025.3577648",
    },
    {
      title:
        "Transparent and Trustworthy Blockchain-Based Scheme for the Protection of Vehicular Soft Integrity in Shared Mobility",
      authors:
        "U. Ghani, M. Aslam, S. Ullah, T. Ahmad, A. Buriro, P. Ingle, R.H. Jhaveri",
      venue: "IEEE Transactions on Intelligent Transportation Systems, 2025",
      year: "2025",
      href: "https://scholar.google.com/scholar?q=Transparent+and+Trustworthy+Blockchain-Based+Scheme+Ingle+TITS",
    },
    {
      title:
        "Multi-Sensor Data Fusion Across Dimensions: A Novel Approach to Synopsis Generation Using Sensory Data",
      authors: "P.Y. Ingle, Y.G. Kim",
      venue: "Journal of Industrial Information Integration 46:100876, 2025",
      year: "2025",
      href: "https://doi.org/10.1016/j.jii.2025.100876",
    },
    {
      title:
        "BreastCancerNet: Flask-Enabled Attention-Driven Hybrid Dual DNN Framework for Real-Time Breast Cancer Prediction",
      authors:
        "A.J. Prakash, K.K. Patro, P. Ingle, J.J. Pujari, S. Routray, R.H. Jhaveri",
      venue: "IEEE Journal of Biomedical and Health Informatics, 2025",
      year: "2025",
      href: "https://doi.org/10.1109/JBHI.2025.3550564",
    },
  ],
  conferences: [
    {
      title:
        "FOREWARN-RTA: Censoring-Aware Early Warning of Safety Interventions from Robot Telemetry",
      authors: "P.Y. Ingle, Y.G. Kim",
      venue: "ICAIRS 2026",
      year: "2026",
      href: "/ip/icairs-2026-forewarn-rta.pdf",
    },
    {
      title:
        "Seeing Danger Before Moving: Learning Environment-Centric Risk for Safe Robot Navigation",
      authors: "P.Y. Ingle, Y.G. Kim",
      venue: "Robotics: Science and Systems (RSS), 2026",
      year: "2026",
      href: "https://roboticsconference.org/program/papers/133/",
    },
    {
      title: "A Comprehensive Study on LLM Agent Challenges",
      authors: "P. Ingle, M. Parab, P. Lendave, A. Bhanushali, P.K. BN",
      venue: "AAAI Spring Symposium Series, 2024",
      year: "2024",
    },
    {
      title:
        "Innovative method for camouflaged wildlife segmentation in agricultural practices",
      authors: "M. Parab, P. Ingle",
      venue: "ICACC 2024",
      year: "2024",
    },
    {
      title:
        "Integrated Interoperability Based Panoramic Video Synopsis Framework",
      authors: "P. Ingle, Y.G. Kim",
      venue: "ACM SAC, pp. 584–591, 2024",
      year: "2024",
      href: "https://doi.org/10.1145/3605098.3635937",
    },
    {
      title:
        "Adversarial Attack on 3D Fused Sensory Data in Drone Surveillance",
      authors: "A. Bhanushali, M. Parab, B.N.P. Kumar, P. Ingle",
      venue: "ICACC 2024",
      year: "2024",
    },
    {
      title:
        "A Role-based Access Control Framework for Video Synopsis in Airport Environment",
      authors: "P.Y. Ingle, G. Kang, J. Park, Y.G. Kim",
      venue: "KICS Conference Proceedings, 2023",
      year: "2023",
    },
    {
      title:
        "Enhancing Cybersecurity in Internet of Vehicles: A Machine Learning Approach with Explainable AI for Real-Time Threat Detection",
      authors: "T. Patel, R. Jhaveri, D. Thakker, S. Verma, P. Ingle",
      venue: "ACM SAC, pp. 2024–2031, 2025",
      year: "2025",
      href: "https://scholar.google.com/scholar?q=Enhancing+Cybersecurity+in+Internet+of+Vehicles+Ingle+ACM+SAC",
    },
    {
      title:
        "Abnormal Object Detection-based Video Synopsis Framework in Multiview Video",
      authors: "P.Y. Ingle, J.Y. Pyo, Y.G. Kim",
      venue: "Annual Conference of KIPS, pp. 213–216, 2022",
      year: "2022",
    },
    {
      title: "FireNarrator: A Multimodal Fire Incident Reporting Framework",
      authors: "P.Y. Ingle et al.",
      venue:
        "IEEE Conference on Dependable, Autonomic and Secure Computing (DASC), pp. 65–71, 2025",
      year: "2025",
      href: "https://github.com/palashngl/FireNarrator",
    },
  ],
  preprints: [
    {
      title:
        "MT3DNet: Multi-Task learning Network for 3D Surgical Scene Reconstruction",
      authors: "M. Parab, P. Lendave, J. Kim, T.Q.D. Nguyen, P. Ingle",
      venue: "arXiv:2412.03928, 2024",
      year: "2024",
      href: "https://arxiv.org/abs/2412.03928",
    },
    {
      title:
        "Capability-Based Multi-Tenant Access Management in Crowdsourced Drone Services",
      authors:
        "J. Akram, A. Anaissi, A. Akram, Y. Djenouri, P. Ingle, R.H. Jhaveri",
      venue: "arXiv:2505.01048, 2025",
      year: "2025",
      href: "https://arxiv.org/abs/2505.01048",
    },
  ],
}

export const awards = [
  {
    title: "Outstanding Paper Award",
    detail:
      "The 23rd IEEE International Conference on Dependable, Autonomic and Secure Computing",
    year: "2025",
  },
  {
    title: "Outstanding Paper Award",
    detail: "Korean Society of Information Technology (KIIT)",
    year: "2025",
  },
  {
    title: "Outstanding Research Award",
    detail: "Sejong University",
    year: "2022",
  },
  {
    title: "Bronze Best Paper Award",
    detail: "IEEE Seoul Section",
    year: "2022",
  },
  {
    title: "Paper Idea Award",
    detail: "Korea Information Processing Society (KIPS)",
    year: "2022",
  },
] as const

export const media = [
  {
    title: "YouTube Channel",
    meta: "Videos on AI, surveillance, SLAM, and research updates",
    href: "https://www.youtube.com/@palashingle861",
    label: "Visit channel",
  },
  {
    title: "Invited Talk — IoT+AI/ML Workshop",
    meta: "Expert techniques for LiDAR–camera fusion in self-driving cars",
    href: "https://iot-aiml-workshop.github.io/home/#speakers",
    label: "Event page",
  },
  {
    title: "Press Mention — KIPS",
    meta: "News feature about award recognition (Korean)",
    href: "https://kips.or.kr/bbs/ga/article/2563",
    label: "Read on kips.or.kr",
  },
  {
    title: "Media — Chosun Life & Learning",
    meta: "Article feature (Korean)",
    href: "https://lifenlearning.chosun.com/pan/site/data/html_dir/2022/12/28/2022122801106.html",
    label: "Read on chosun.com",
  },
] as const

export const featuredNews = {
  kicker: "RSS 2026",
  title:
    "Seeing Danger Before Moving: Learning Environment-Centric Risk for Safe Robot Navigation",
  body: "Accepted at Robotics: Science and Systems 2026. The paper presents environment-centric risk estimation for proactive, safer robot navigation in hazardous settings.",
  href: "https://roboticsconference.org/program/papers/133/",
} as const

export type IpDocument = {
  label: string
  href: string
}

export const patents = [
  {
    kind: "특허",
    number: "제 10-2964872 호",
    title: "이상 객체에 대한 3차원 비디오 시놉시스 생성 방법",
    application: "제 10-2023-0158470 호",
    filed: "2023년 11월 15일",
    registered: "2026년 05월 11일",
    assignee: "세종대학교산학협력단",
    inventors: "김영갑, 팔라시 잉글, 김덕한",
    office: "지식재산처",
    summary:
      "이상 객체를 탐지하고 3차원 비디오 시놉시스를 생성하는 방법에 관한 등록 특허입니다.",
    thumb: "/ip/thumbs/patent-10-2964872.jpg",
    documents: [
      { label: "특허증 PDF", href: "/ip/patent-10-2964872.pdf" },
    ] satisfies IpDocument[],
  },
  {
    kind: "특허",
    number: "제 10-2570126 호",
    title: "이상 객체 탐지 기반 영상 시놉시스 생성 방법 및 장치",
    application: "제 10-2021-0097834 호",
    filed: "2021년 07월 26일",
    registered: "2023년 08월 19일",
    assignee: "세종대학교산학협력단",
    inventors: "김영갑, 팔라시 잉글",
    office: "특허청",
    summary:
      "이상 객체 탐지를 바탕으로 영상 시놉시스를 생성하는 방법과 장치에 관한 등록 특허입니다.",
    thumb: "/ip/thumbs/patent-10-2570126.jpg",
    documents: [
      { label: "특허증 PDF", href: "/ip/patent-10-2570126.pdf" },
    ] satisfies IpDocument[],
  },
] as const

export const softwareRegistrations = [
  {
    kind: "저작권 등록",
    number: "제 C-2026-045392 호",
    title: "인공지능 기반 자율적 개인화 얼굴 아바타 생성 소프트웨어",
    type: "컴퓨터프로그램저작물 · 그래픽용 S/W",
    created: "2026년 08월 01일",
    registered: "2026년 09월 14일",
    author: "세종대학교 산학협력단",
    asset: "ASSET_0016408",
    project:
      "이기종 IoT 플랫폼 간 지능적·자율적 보안-상호운용성을 위한 융합 보안기술 연구",
    projectId: "2710108581",
    summary:
      "단안 영상으로부터 개인화된 얼굴·전신 아바타를 생성하는 인공지능 소프트웨어입니다.",
    thumb: "/ip/thumbs/copyright-C-2026-045392.jpg",
    repo: "https://github.com/palashngl/bodyavatar",
    documents: [
      {
        label: "저작권 등록증",
        href: "/ip/copyright-C-2026-045392.pdf",
      },
      {
        label: "소프트웨어자산뱅크",
        href: "/ip/swbank-ASSET-0016408.pdf",
      },
    ] satisfies IpDocument[],
  },
  {
    kind: "저작권 등록",
    number: "제 C-2026-044829 호",
    title: "인공지능 모델 학습 최적화를 위한 적응형 에너지 가이드 프로그램",
    type: "컴퓨터프로그램저작물 · 수치계산용 S/W",
    created: "2026년 08월 01일",
    registered: "2026년 09월 10일",
    author: "세종대학교 산학협력단",
    asset: "ASSET_0016404",
    project: "공공 인프라 안전을 위한 인공지능 기반 영상보안 기술 및 시스템 개발",
    projectId: "2710093567",
    summary:
      "인공지능 모델 학습을 에너지 관점에서 적응적으로 안내·최적화하는 프로그램입니다.",
    thumb: "/ip/thumbs/copyright-C-2026-044829.jpg",
    documents: [
      {
        label: "저작권 등록증",
        href: "/ip/copyright-C-2026-044829.pdf",
      },
      {
        label: "소프트웨어자산뱅크",
        href: "/ip/swbank-ASSET-0016404.pdf",
      },
    ] satisfies IpDocument[],
  },
  {
    kind: "저작권 등록",
    number: "제 C-2022-026756 호",
    title:
      "멀티뷰 카메라에서 이상 객체에 대한 영상 시놉시스 (Video Synopsis for Abnormal Object in Multi-view Camera)",
    type: "컴퓨터프로그램저작물 · 응용프로그램",
    created: "2022년 06월 20일",
    registered: "2022년 07월 05일",
    author: "세종대학교 산학협력단",
    asset: "ASSET_0008865",
    project: "공공 인프라 안전을 위한 인공지능 기반 영상보안 기술 및 시스템 개발",
    projectId: "1711152582",
    summary:
      "멀티뷰 감시 영상에서 이상 객체만을 추출해 짧은 시놉시스를 구성하는 소프트웨어입니다.",
    thumb: "/ip/thumbs/copyright-C-2022-026756.jpg",
    documents: [
      {
        label: "저작권 등록증",
        href: "/ip/copyright-C-2022-026756.pdf",
      },
      {
        label: "소프트웨어자산뱅크",
        href: "/ip/swbank-ASSET-0008865.pdf",
      },
    ] satisfies IpDocument[],
  },
] as const

export const githubRepos = [
  {
    name: "EnvGuard",
    description:
      "환경 중심 위험 인지 로봇 항법. 인프라 카메라와 센서로 위험을 사전에 추정합니다.",
    href: "https://github.com/palashngl/EnvGuard",
    language: "Python",
  },
  {
    name: "bodyavatar",
    description:
      "단일 단안 영상으로 개인화 전신 아바타 영상을 생성하는 BodyAvatar 코드입니다.",
    href: "https://github.com/palashngl/bodyavatar",
    language: "Python",
  },
  {
    name: "OSA",
    description:
      "얼굴 아바타(OSA) 및 BodyAvatar 관련 연구 구현입니다.",
    href: "https://github.com/palashngl/OSA",
    language: "Python",
  },
  {
    name: "DisasterSLAM",
    description: "재난 대응 로버를 위한 SLAM·필드 자율주행 연구입니다.",
    href: "https://github.com/palashngl/DisasterSLAM",
    language: "HTML",
  },
  {
    name: "FireNarrator",
    description:
      "시각·센서 정보를 결합해 화재 사고 보고서를 생성하는 멀티모달 프레임워크입니다.",
    href: "https://github.com/palashngl/FireNarrator",
    language: "Python",
  },
  {
    name: "UncGEM",
    description:
      "불확실성 인식 AI를 공정하게 비교하는 벤치마크 라이브러리입니다.",
    href: "https://github.com/palashngl/UncGEM",
    language: "Python",
  },
  {
    name: "RescueBERT",
    description: "재난·구조 상황 이해를 위한 언어 모델 연구입니다.",
    href: "https://github.com/palashngl/RescueBERT",
    language: "Python",
  },
  {
    name: "wrong-way-detector",
    description: "역주행·이상 진행 방향을 탐지하는 비전 모듈입니다.",
    href: "https://github.com/palashngl/wrong-way-detector",
    language: "Python",
  },
  {
    name: "fusion_arch",
    description: "다중 센서 융합 아키텍처 실험 코드입니다.",
    href: "https://github.com/palashngl/fusion_arch",
    language: "Python",
  },
  {
    name: "Fire-Images-Dataset",
    description: "화재 영상 분류를 위한 학습·평가 데이터셋입니다.",
    href: "https://github.com/palashngl/Fire-Images-Dataset",
    language: "Python",
  },
  {
    name: "Fire_detect",
    description: "화재 탐지 모델 및 실험 코드입니다.",
    href: "https://github.com/palashngl/Fire_detect",
    language: "Python",
  },
  {
    name: "Drone_detection",
    description: "드론 탐지 연구 코드입니다.",
    href: "https://github.com/palashngl/Drone_detection",
    language: "Python",
  },
  {
    name: "robotics-autonomous-vehicles",
    description:
      "자율주행 센서 융합을 위한 학습 노트와 실습 자료입니다.",
    href: "https://github.com/palashngl/robotics-autonomous-vehicles",
    language: "Jupyter Notebook",
  },
  {
    name: "streamlit-demo-detection",
    description: "객체 탐지 데모를 위한 Streamlit 앱입니다.",
    href: "https://github.com/palashngl/streamlit-demo-detection",
    language: "Python",
  },
  {
    name: "Comp_vis_KJparc",
    description: "컴퓨터 비전 실험 및 데모 코드입니다.",
    href: "https://github.com/palashngl/Comp_vis_KJparc",
    language: "Python",
  },
] as const
