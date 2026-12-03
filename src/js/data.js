/**
 * @file data.js
 * Central authentic content store for AI Horizon 2026 Appreciation Website.
 * Strictly avoids fabricated names, statistics, sponsors, or invented event photos.
 */

export const PAGES = [
  { id: "home", label: "01. Home" },
  { id: "about", label: "02. About" },
  { id: "events", label: "03. Events" },
  { id: "messages", label: "04. Messages" },
  { id: "creator", label: "05. Creator" },
  { id: "cards", label: "06. Cards" },
  { id: "gallery", label: "07. Gallery" },
  { id: "feedback", label: "08. Feedback" }
];

export const CORE_VALUES = [
  {
    index: "01",
    title: "Innovation",
    description: "Encouraging students to explore bold ideas in Artificial Intelligence, Robotics, and modern computing."
  },
  {
    index: "02",
    title: "Education",
    description: "Making emerging technologies understandable, practical, and accessible for learners across the Eastern Province."
  },
  {
    index: "03",
    title: "Creativity",
    description: "Turning classroom concepts into original prototypes, thoughtful designs, and real-world problem solving."
  },
  {
    index: "04",
    title: "Collaboration",
    description: "Uniting students, lecturers, coordinators, mentors, volunteers, and technical teams in shared purpose."
  },
  {
    index: "05",
    title: "Appreciation",
    description: "Honoring every visible and behind-the-scenes contribution with humility, respect, and sincere gratitude."
  },
  {
    index: "06",
    title: "Excellence",
    description: "Striving for thoughtful execution, engineering discipline, and continuous growth in every milestone."
  },
  {
    index: "07",
    title: "Inspiration",
    description: "Motivating future HND IT cohorts and school students in Trincomalee and beyond to dream bigger."
  }
];

export const EVENTS_DATA = [
  {
    id: "grand-final",
    number: "Event 01",
    title: "AI Horizon Grand Final 2026",
    subtitle: "Artificial Intelligence Innovation & Student Competition",
    image: "/src/assets/images/event_ai_grand_final_1796316409102.jpg",
    imageAlt: "Futuristic sapphire glass and metallic gold AI core illustration",
    highlights: [
      "Artificial Intelligence innovation",
      "Student creativity",
      "Technology-based projects",
      "Final competition experience",
      "Knowledge sharing",
      "Participants' dedication"
    ],
    appreciationMessage:
      "Heartfelt thanks to everyone who organized, supported, mentored, and participated in AI Horizon Grand Final 2026. Your commitment to innovation and education has inspired students to think beyond boundaries."
  },
  {
    id: "robotics-expo",
    number: "Event 02",
    title: "Robotics Expo 2026",
    subtitle: "Hands-On Engineering & Interactive Demonstrations",
    image: "/src/assets/images/event_robotics_expo_1796316409261.jpg",
    imageAlt: "Precision dark navy and metallic gold robotic articulated arm illustration",
    highlights: [
      "Robotics innovations",
      "Student-developed robotic projects",
      "Engineering creativity",
      "Practical technology demonstrations",
      "Robotics education",
      "Interactive exhibitions"
    ],
    appreciationMessage:
      "Thank you to every individual who contributed to the Robotics Expo. Your passion for technology, creativity, and practical innovation has helped create an inspiring learning experience."
  },
  {
    id: "ai-literacy",
    number: "Event 03",
    title: "AI Literacy Programme 2026",
    subtitle: "Accessible AI Awareness & Digital Empowerment",
    image: "/src/assets/images/event_ai_literacy_1796316409599.jpg",
    imageAlt: "Illuminated geometric glass prism and neural lattice illustration",
    highlights: [
      "Artificial Intelligence awareness",
      "Digital literacy",
      "AI education",
      "Technology knowledge sharing",
      "Learning opportunities",
      "Future technology awareness"
    ],
    appreciationMessage:
      "Thank you for making Artificial Intelligence knowledge more accessible and inspiring students to understand, explore, and responsibly embrace emerging technologies."
  },
  {
    id: "award-ceremony",
    number: "Event 04",
    title: "Appreciation Awarding Ceremony – December 2026",
    subtitle: "Recognizing Dedication, Teamwork & Collective Achievement",
    image: "/src/assets/images/event_award_ceremony_1796316409931.jpg",
    imageAlt: "Sculpted metallic gold ribbon and deep navy crystal ceremonial monolith illustration",
    highlights: [
      "Recognition of achievements",
      "Appreciation of participants",
      "Recognition of organizers and mentors",
      "Award presentations",
      "Memorable moments",
      "Celebration of dedication and excellence"
    ],
    appreciationMessage:
      "The Appreciation Awarding Ceremony is a meaningful opportunity to recognize the dedication, hard work, and achievements of everyone involved. Congratulations and heartfelt thanks to all those who made this journey special."
  }
];

export const APPRECIATION_CATEGORIES = [
  "Event Organizing Committee",
  "ATI Lecturers and Academic Staff",
  "Event Coordinators",
  "Judges and Evaluation Panel",
  "AI Mentors and Trainers",
  "Robotics Experts",
  "Technical Support Team",
  "Volunteers",
  "Participants and Students",
  "Sponsors and Supporters",
  "Special Guests",
  "Everyone Behind AI Horizon 2026"
];

export const APPRECIATION_MESSAGES = [
  {
    id: "msg-01",
    category: "Event Organizing Committee",
    title: "Vision, Leadership & Endless Planning",
    eventScope: "All AI Horizon 2026 Events",
    message:
      "Heartfelt gratitude to the Event Organizing Committee for turning an ambitious vision into an unforgettable milestone for the Eastern Province. Every schedule coordinated, every challenge solved, and every opportunity created for students stands as a testament to your dedication."
  },
  {
    id: "msg-02",
    category: "ATI Lecturers and Academic Staff",
    title: "Mentorship Beyond the Classroom",
    eventScope: "ATI Trincomalee · Academic Guidance",
    message:
      "With deepest respect, we thank our ATI Trincomalee lecturers and academic staff. Your continuous encouragement, patient teaching, and belief in HND IT students gave us the confidence to step forward, build solutions, and grow through AI Horizon 2026."
  },
  {
    id: "msg-03",
    category: "Event Coordinators",
    title: "Seamless Execution & Calm Coordination",
    eventScope: "Grand Final · Expo · Ceremony",
    message:
      "Thank you to every Event Coordinator who kept every session, transition, and team aligned with clarity and warmth. Your tireless coordination ensured that participants could focus on learning, presenting, and celebrating innovation."
  },
  {
    id: "msg-04",
    category: "Judges and Evaluation Panel",
    title: "Fairness, Insight & Constructive Wisdom",
    eventScope: "AI Horizon Grand Final 2026",
    message:
      "Sincere appreciation to the Judges and Evaluation Panel for reviewing student ideas with attentiveness, rigor, and generosity. Your thoughtful questions and constructive feedback challenged every participant to think deeper and refine their craft."
  },
  {
    id: "msg-05",
    category: "AI Mentors and Trainers",
    title: "Illuminating the Path of Artificial Intelligence",
    eventScope: "AI Literacy Programme & Grand Final",
    message:
      "Thank you to our AI Mentors and Trainers for demystifying complex Artificial Intelligence concepts and guiding students toward ethical, creative, and practical applications. Your passion sparked curiosity across every learning session."
  },
  {
    id: "msg-06",
    category: "Robotics Experts",
    title: "Inspiring Hands-On Engineering Mastery",
    eventScope: "Robotics Expo 2026",
    message:
      "Our sincere thanks go to the Robotics Experts who shared practical engineering insights, hardware troubleshooting advice, and real-world encouragement during the Robotics Expo. You helped turn bold prototypes into working demonstrations."
  },
  {
    id: "msg-07",
    category: "Technical Support Team",
    title: "The Backbone of Every Demonstration",
    eventScope: "All Stages & Exhibition Zones",
    message:
      "Deep appreciation to the Technical Support Team working behind the scenes on networks, audio-visual setups, power, and stage readiness. Every smooth presentation and live demonstration depended on your quiet reliability."
  },
  {
    id: "msg-08",
    category: "Volunteers",
    title: "Kindness, Energy & Selfless Service",
    eventScope: "Hospitality & Operations",
    message:
      "A huge thank you to all student and community Volunteers who welcomed guests, guided teams, and lent a helping hand wherever needed. Your warmth and teamwork shaped the welcoming spirit of AI Horizon 2026."
  },
  {
    id: "msg-09",
    category: "Participants and Students",
    title: "Courage to Build, Learn & Collaborate",
    eventScope: "Eastern Province Student Innovators",
    message:
      "Congratulations and thank you to every Participant and Student who brought curiosity, late-night effort, and collaborative spirit to AI Horizon 2026. Sharing ideas alongside fellow learners made this journey truly inspiring."
  },
  {
    id: "msg-10",
    category: "Sponsors and Supporters",
    title: "Investing in Youth & Future Opportunity",
    eventScope: "Community & Ecosystem Support",
    message:
      "We express sincere gratitude to all Sponsors and Supporters whose generosity and goodwill made educational outreach, exhibitions, and student recognition possible across the Eastern Province."
  },
  {
    id: "msg-11",
    category: "Special Guests",
    title: "Honoring Us With Presence & Encouragement",
    eventScope: "Appreciation Awarding Ceremony – December 2026",
    message:
      "Thank you to all Special Guests who graced AI Horizon 2026 and the December Appreciation Awarding Ceremony with your presence. Your words of encouragement affirmed the potential of students in Trincomalee and the Eastern Province."
  },
  {
    id: "msg-12",
    category: "Everyone Behind AI Horizon 2026",
    title: "Together We Innovate, Inspire & Appreciate",
    eventScope: "AI Horizon 2026 Complete Journey",
    message:
      "To every individual whose name may never appear on a stage program yet whose support made a real difference—thank you. From ATI Trincomalee and the Eastern Province, we carry your kindness and inspiration forward into everything we build next."
  }
];

export const CARD_HEADING_PRESETS = [
  "Thank You, AI Horizon 2026",
  "A Tribute to Innovation",
  "With Gratitude – Eastern Province",
  "Celebrating the Power of AI",
  "Thank You to Our Amazing Team",
  "Honouring Dedication and Excellence"
];

export const CARD_VISUAL_STYLES = [
  { id: "style-midnight-gold", label: "Midnight Gold Circuit" },
  { id: "style-cyan-neural", label: "Cyan Neural Matrix" },
  { id: "style-obsidian-prism", label: "Obsidian Gold Prism" },
  { id: "style-eastern-horizon", label: "Eastern Horizon Summit" }
];

export const GALLERY_CATEGORIES = [
  "AI Horizon Grand Final",
  "Robotics Expo",
  "AI Literacy Programme",
  "Appreciation Awarding Ceremony",
  "Behind the Scenes",
  "Participants and Team Moments",
  "Special Guests and Organizers"
];

export const DEFAULT_GALLERY_SLOTS = GALLERY_CATEGORIES.map((category, index) => ({
  id: `slot-${index + 1}`,
  category,
  title: `${category} — Authentic Memory Slot`,
  caption: "Upload an authentic photograph or authorized video from this category using the media uploader above.",
  credit: "Awaiting Student / Organizer Media",
  isPlaceholderSlot: true
}));
