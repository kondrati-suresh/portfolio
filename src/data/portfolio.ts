export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  mockupEyebrow: string;
  mockupHeadline: string;
  mockupAccent: "oxblood" | "olive" | "sand";
  description: string;
  highlights: string[];
  tags: string[];
  githubUrl?: string;
}

export interface JourneyStep {
  index: string;
  title: string;
  description: string;
}

export interface ToolItem {
  name: string;
  iconKey:
    | "python"
    | "pytorch"
    | "tensorflow"
    | "sklearn"
    | "flask"
    | "streamlit"
    | "arduino"
    | "mysql";
}

export interface EndorsementCard {
  quote: string;
  author: string;
  role: string;
  initials: string;
}

export interface CertificationGroup {
  provider: string;
  year: string;
  items: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const portfolioData = {
  personal: {
    name: "Kondrati Suresh",
    topLeftLabel: "AI/ML & BACKEND DEVELOPER",
    topRightLabel: "TECHNICAL PORTFOLIO",
    heroStatement:
      "I BUILD INTELLIGENT SYSTEMS THAT SOLVE REAL PROBLEMS",
    heroCta: "AVAILABLE FOR INTERNSHIPS",
    heroBio:
      "CSE (AI & ML) undergraduate & Assistant Mentor at AICTE IDEA Lab crafting machine-learning applications with Python, PyTorch, MATLAB, and sensor-based systems.",
    locationTop: "BASED IN CHENNAI, INDIA",
    locationBottom: "OPEN TO REMOTE ROLES",
    email: "kondratisuresh68@gmail.com",
    phone: "+91 98410 89841",
    github: "https://github.com/kondrati-suresh",
    githubLabel: "GITHUB.COM/KONDRATI-SURESH",
    linkedin: "https://www.linkedin.com/in/kondratisuresh",
    linkedinLabel: "LINKEDIN.COM/IN/KONDRATISURESH",
    locationLabel: "CHENNAI, INDIA · +91 98410 89841",
  },
  projects: [
    {
      id: "med-flow-ai",
      index: "01",
      title: "MED-FLOW-AI",
      subtitle: "Hospital Bed Availability & Allocation",
      mockupEyebrow: "HEALTHCARE BACKEND",
      mockupHeadline: "Real-Time Bed Allocation",
      mockupAccent: "oxblood",
      description:
        "A hospital bed-tracking platform monitoring real-time bed availability and automating patient allocation across departments.",
      highlights: [
        "Built the Flask backend for real-time bed-availability tracking and automated patient allocation across hospital departments.",
        "Owned backend API development in a team setting, integrating live bed-status data into the allocation workflow.",
      ],
      tags: ["PYTHON", "FLASK", "REST API"],
      githubUrl: "https://github.com/suresh-prithivi/automatic-tribble",
    },
    {
      id: "food-waste-ai",
      index: "02",
      title: "FOOD-WASTE-AI",
      subtitle: "Surplus Food Donor–Receiver Matching",
      mockupEyebrow: "ML CLASSIFICATION",
      mockupHeadline: "Priority Food Matching",
      mockupAccent: "olive",
      description:
        "Machine-learning matching platform connecting surplus food donors with nearby receivers based on category and priority.",
      highlights: [
        "Trained a Scikit-learn classification model to match surplus food donors with nearby receivers by food category and priority level.",
        "Built the backend integrating the trained model with an interactive Streamlit donor–receiver interface.",
      ],
      tags: ["PYTHON", "STREAMLIT", "SCIKIT-LEARN"],
      githubUrl: "https://github.com/suresh-prithivi/FOOD-WASTE-AI",
    },
    {
      id: "rural-disease-checker",
      index: "03",
      title: "SYMPTOM CHECKER",
      subtitle: "Rural Disease Prediction Interface",
      mockupEyebrow: "ACCESSIBLE HEALTHCARE",
      mockupHeadline: "Preliminary Rural Triage",
      mockupAccent: "sand",
      description:
        "Symptom-based disease classification system designed to deliver accessible preliminary predictions in rural and underserved areas.",
      highlights: [
        "Trained a classification model to predict likely diseases from user-input symptoms for underserved and rural communities.",
        "Built an approachable Flask/Streamlit interface so symptom entry and prediction are intuitive for non-technical users.",
      ],
      tags: ["FLASK", "STREAMLIT", "ML MODEL"],
    },
  ] satisfies Project[],
  journeySteps: [
    {
      index: "01",
      title: "ASSISTANT MENTOR · AICTE IDEA LAB",
      description:
        "Contributing to innovation-focused initiatives and fostering technological learning while pursuing CSE (AI & ML).",
    },
    {
      index: "02",
      title: "CSIR–CSIO TRAINEE",
      description:
        "Govt. of India lab, Chennai (Aug 2026). Built Arduino UNO safety detection, ESP8266 web monitor & I.LON Smart Server telemetry.",
    },
    {
      index: "03",
      title: "SMART INDIA HACKATHON & HACKX",
      description:
        "SIH Shortlisted (decision-tree chatbot) and MUJ HackX 4.0 Round 2 Participant in the 36-hour international hackathon.",
    },
    {
      index: "04",
      title: "ITERYX '26 & SLN HACKATHONS",
      description:
        "Collaborated on an ML healthcare prototype at St. Joseph's ACM 24h hackathon and built a student UI tool at SLN College.",
    },
    {
      index: "05",
      title: "EDUCATION & LEADERSHIP",
      description:
        "Vel Tech High Tech (CSE AI & ML, CGPA 8.6/10); Terapanth Jain Vidyalaya (83% in 12th) & House Captain – Arihanth House.",
    },
  ] satisfies JourneyStep[],
  tools: [
    { name: "PYTHON", iconKey: "python" },
    { name: "PYTORCH", iconKey: "pytorch" },
    { name: "TENSORFLOW", iconKey: "tensorflow" },
    { name: "SCIKIT-LEARN", iconKey: "sklearn" },
    { name: "FLASK", iconKey: "flask" },
    { name: "STREAMLIT", iconKey: "streamlit" },
    { name: "ARDUINO / IOT", iconKey: "arduino" },
    { name: "MYSQL & GIT", iconKey: "mysql" },
  ] satisfies ToolItem[],
  endorsements: [
    {
      quote:
        "Recognised in the CSIR–CSIO internship certificate as diligent, sincere and eager to learn new technologies. Signed recommendation letter dated 14 Aug 2026 available on request.",
      author: "DR. C. SETHURAMAN",
      role: "SCIENTIST-F & NODAL BDG · CSIR–CSIO",
      initials: "CS",
    },
    {
      quote:
        "Certified across AWS Intro to Machine Learning: Art of the Possible (2025), Cisco Data Science Essentials with Python (2026), and Microsoft / freeCodeCamp Foundational C#.",
      author: "AWS · CISCO · MICROSOFT",
      role: "VERIFIED CLOUD & DEV CERTIFICATIONS",
      initials: "AC",
    },
    {
      quote:
        "Completed MathWorks Deep Learning, MATLAB Coder, Simscape & ML Classification Onramps, plus Reliance Foundation AI–ML Engineer, Python, Security & 5G/6G programmes.",
      author: "MATHWORKS & RELIANCE",
      role: "AI/ML & ENGINEERING CREDENTIALS",
      initials: "MR",
    },
  ] satisfies EndorsementCard[],
  certifications: [
    {
      provider: "AWS Training & Certification",
      year: "7 Sep 2025",
      items: ["Introduction to Machine Learning: Art of the Possible"],
    },
    {
      provider: "Cisco Networking Academy",
      year: "27 Aug 2026",
      items: ["Data Science Essentials with Python"],
    },
    {
      provider: "freeCodeCamp / Microsoft",
      year: "2025",
      items: ["Foundational C# with Microsoft Developer Certification"],
    },
    {
      provider: "MathWorks",
      year: "2026",
      items: [
        "Deep Learning Onramp",
        "MATLAB Coder Onramp",
        "Simscape Onramp",
        "Classification Methods with Machine Learning",
      ],
    },
    {
      provider: "Google Workspace & AI Workshops",
      year: "May–Jun 2026",
      items: [
        "Google Workspace: Bring AI to Work Workshop (2 May 2026)",
        "be10x: AI Tools & ChatGPT Workshop (7 Jun 2026)",
      ],
    },
    {
      provider: "Reliance Foundation Skilling Academy",
      year: "2025",
      items: [
        "AI–Machine Learning Engineer Foundation Course",
        "Python Programming",
        "Security Analyst Certificate Programme",
        "Industry 4.0 Application with 5G & 6G Systems",
        "Social Media Marketing",
      ],
    },
  ] satisfies CertificationGroup[],
  skillGroups: [
    {
      category: "Programming",
      items: ["Python", "C", "C++", "Java", "C#", "HTML"],
    },
    {
      category: "AI & ML",
      items: [
        "PyTorch",
        "TensorFlow / Keras",
        "Scikit-learn",
        "Hugging Face Transformers",
      ],
    },
    {
      category: "Web & Backend",
      items: ["Flask", "Streamlit", "MySQL", "REST APIs"],
    },
    {
      category: "Embedded & Hardware",
      items: [
        "Arduino UNO",
        "ESP8266 Wi-Fi",
        "Sensor Interfacing",
        "I.LON Smart Server",
        "MATLAB",
      ],
    },
    {
      category: "Tools & Platforms",
      items: [
        "Git / GitHub",
        "VS Code",
        "Jupyter / Google Colab",
        "Kaggle",
        "Linux",
        "LeetCode (Active DSA)",
      ],
    },
    {
      category: "CS Fundamentals",
      items: [
        "Data Structures & Algorithms",
        "OOP",
        "DBMS",
        "Operating Systems",
        "Computer Networks",
      ],
    },
  ] satisfies SkillGroup[],
  csioHighlights: [
    "Contributed to simulation studies, hardware development, sensor analysis, and testing of the I.LON Smart Server.",
    "Designed and developed an Industrial Safety Detection System on the Arduino UNO microcontroller platform.",
    "Built a web-based monitoring application for real-time visualization of Arduino UNO sensor data using the ESP8266 Wi-Fi module.",
    "Transferred energy-meter and instrumentation data to the I.LON Smart Server for centralized monitoring and analysis.",
  ],
  aicteIdeaLab: {
    role: "Assistant Mentor",
    organization: "AICTE IDEA Lab",
    period: "CURRENT",
    location: "Vel Tech High Tech Dr. Rangarajan Dr. Sakunthala Engineering College, Chennai",
    summary:
      "Contributing to innovation-focused initiatives, supporting hands-on engineering prototyping, and fostering technological learning and development alongside undergraduate studies in CSE (AI & ML).",
    tags: ["PYTHON", "MATLAB", "PYTORCH", "INNOVATION & MENTORING"],
  },
  foundationAndLeadership: {
    schooling:
      "Terapanth Jain Vidyalaya Matriculation Higher Secondary School",
    schoolingLocation: "Chennai, Tamil Nadu, India",
    schoolingScore: "12th Standard: 83%",
    schoolingDetail:
      "Completed Higher Secondary schooling (12th Standard, 83%) at Terapanth Jain Vidyalaya Matriculation Higher Secondary School, building on an early science and engineering foundation from Kendriya Vidyalaya.",
    leadershipRole: "House Captain – Arihanth House",
    leadershipPeriod: "JUNE 2023 – APRIL 2024",
    leadershipDetail:
      "Selected as House Captain of Arihanth House from among approximately 900 students at Terapanth Jain Vidyalaya Matriculation Higher Secondary School. Coordinated house members, collaborated with students, teachers, and fellow leaders to plan and execute school events, and served as School Representative.",
  },
};
