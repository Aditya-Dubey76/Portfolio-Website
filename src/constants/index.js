import {
  backend,
  creator,
  web,
  javascript,
  typescript,
  reactjs,
  java,
  django,
  tailwind,
  figma,
  git,
  python,
  sql,
  tensorflow,
  selenium,
  playwright,
  postman,
  sync,
  rakuten,
  ten,
  image,
  lexi,
  creditcard,
  raunak,
  maam,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "testimonials",
    title: "Testimonials",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Software Developer",
    icon: backend,
  },
  {
    title: "QA Engineer",
    icon: web,
  },
  {
    title: "Web Developer",
    icon: reactjs,
  },
  {
    title: "AI / ML",
    icon: tensorflow,
  },
  {
    title: "Data Analyst / Scientist",
    icon: sql,
  },
  {
    title: "UI / UX Design",
    icon: creator,
  },
];

const technologies = [
  { name: "Python", icon: python },
  { name: "Java", icon: java },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "Django", icon: django },
  { name: "React JS", icon: reactjs },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "SQL", icon: sql },
  { name: "Selenium", icon: selenium },
  { name: "Playwright", icon: playwright },
  { name: "TensorFlow", icon: tensorflow },
  { name: "Git", icon: git },
  { name: "Postman", icon: postman },
  { name: "Figma", icon: figma },
];

const experiences = [
  {
    title: "Technical Consultant",
    company_name: "Rakuten India",
    icon: rakuten,
    iconBg: "#383E56",
    date: "July 2026 - Present",
    points: [
      "Analyzed requirements and technical documentation across 4-5 services, designing 500+ test cases and executing functional, regression, and end-to-end testing for 2+ features.",
      "Developed and automated 1,500+ test cases/scripts, improving test coverage, streamlining testing workflows, and maintaining reliable automation suites across assigned services.",
      "Supported security testing across 1-2 services, ensuring feature quality, testing stability, and compliance with functional requirements.",
    ],
  },
  {
    title: "Technical Intern",
    company_name: "Rakuten India",
    icon: rakuten,
    iconBg: "#E6DEDD",
    date: "September 2025 - June 2026",
    points: [
      "Performed functional and regression testing of staging-level web applications, designing and executing test cases, identifying and tracking defects, and conducting root cause analysis to ensure release quality.",
      "Leveraged AI-driven automation for test case generation and debugging, improving testing efficiency, defect detection, and overall test coverage within In-Sprint cycles.",
    ],
  },
  {
    title: "AI and Automation Intern",
    company_name: "T.EN Global Business Services Private Limited",
    icon: ten,
    iconBg: "#383E56",
    date: "June 2025 - August 2025",
    points: [
      "Developed AI-powered web applications for Electrical Substation Design and Project Forecasting using Python and Streamlit, reducing manual planning time by 40%.",
    ],
  },
  {
    title: "UI/UX Designer Intern",
    company_name: "RASYNC Global Solution Private Limited",
    icon: sync,
    iconBg: "#E6DEDD",
    date: "December 2024 - March 2025",
    points: [
      "As the design leader, designed web and mobile applications end-to-end to improve usability and user satisfaction.",
      "Designed and prototyped multiple core pages using Figma, collaborating with cross-functional teams to refine user flows, optimize experiences, and reduce navigation time by 30%.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "His ability to develop intuitive and responsive user interfaces during his UI/UX design internship has been commendable.",
    name: "Raunak Shukla",
    designation: "FOUNDER",
    company: "RASYNC Global Solution",
    image: raunak,
  },
  {
    testimonial:
      "Aditya's expertise in AI/ML and time series forecasting reflects his deep analytical mindset and technical proficiency.",
    name: "Pramod Kr Dubey",
    designation: "ELECTRICAL HEAD",
    company: "Technip Energies",
    image: "https://randomuser.me/api/portraits/men/18.jpg",
  },
  {
    testimonial:
      "Aditya excels at merging AI techniques with practical applications, as seen in his chatbot and forecasting projects.",
    name: "Rashmi Kumari",
    designation: "ASST. PROFESSOR",
    company: "Bennett University",
    image: maam,
  },
];

const projects = [
  {
    name: "Credit Card Approval Prediction",
    description:
      "Built a credit card approval prediction model using PySpark and stacking ensemble learning, achieving 97.73% accuracy and 0.9935 AUC, with an integrated frontend for financial data processing. Implemented an evaluation pipeline with 8+ performance metrics and an F1-score of 0.9849 on real-world credit datasets.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "pyspark",
        color: "green-text-gradient",
      },
      {
        name: "ensemble learning",
        color: "pink-text-gradient",
      },
    ],
    image: creditcard,
    source_code_link:
      "https://github.com/Aditya-Dubey76/Credit-Card-Approval-Prediction.git",
  },
  {
    name: "Wind Speed Forecasting",
    description:
      "Developed a hybrid deep learning-based time series forecasting model to predict wind speed patterns. Integrated time series decomposition techniques with neural networks, achieving over 85% prediction accuracy.",
    tags: [
      {
        name: "python",
        color: "blue-text-gradient",
      },
      {
        name: "deep learning",
        color: "green-text-gradient",
      },
      {
        name: "time series",
        color: "pink-text-gradient",
      },
    ],
    image: image,
    source_code_link:
      "https://github.com/Aashmn/Wind-Speed-Forecasting-Using-Hybrid-Deep-Learning-Techniques.git",
  },
  {
    name: "Lexi",
    description:
      "Developed an AI-powered conversational image recognition chatbot integrating computer vision, NLP, and OCR. Enhanced chatbot responses with 20% more contextual information through object detection and text recognition capabilities.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "pytorch",
        color: "green-text-gradient",
      },
      {
        name: "streamlit",
        color: "pink-text-gradient",
      },
    ],
    image: lexi,
    source_code_link:
      "https://github.com/Aditya-Dubey76/Conversational_Image_Processing_Chatbot-SIH_Project.git",
  },
];

const education = {
  degree: "Bachelor of Technology in Computer Science",
  school: "Bennett University",
  location: "Greater Noida, Uttar Pradesh",
  date: "August 2022 - May 2026",
  cgpa: "8.69/10.00",
};

export {
  services,
  technologies,
  experiences,
  testimonials,
  projects,
  education,
};
