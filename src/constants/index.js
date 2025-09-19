import {
  logo,
  backend,
  creator,
  mobile,
  web,
  github,
  menu,
  close,
  css,
  gearXpert,
  project2,
  project3,
  mysql,
  express,
  aws,
  mui,
  
  gsap,
  framer,
  figma,
  git,
  html,
  javascript,
  mongodb,
  nodejs,
  reactjs,
  redux,
  tailwind,
  threejs,
  firstTestimonial,
  secondTestimonial,
  thirdTestimonial,
} from '../assets'


// Import Tekisky separately
import tekisky from "../assets/company/tekisky.png";
// New image imports
import testcase from '../assets/testcase1.png';
import taskflow from '../assets/taskflow.png';
import fraudguard from '../assets/fraudguard.png';
import sass from '../assets/tech/sass.png';
import python from '../assets/tech/python.png';
import java from '../assets/tech/java.png';
import postman from '../assets/tech/postman.png';


export const navLinks = [


  {
    id: "about",
    title: "About",
    
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Full-Stack Developer",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Artificial Intelligence and Machine learning",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "Express Js",
    icon: express,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "MySql",
    icon: mysql,
  },
  {
    name: "Sass",
    icon: sass,
  },
  {
    name: "Python",
    icon: python,
  },

  {
    name: "git",
    icon: git,
    },
    {
        name: "Java",
        icon: java
    },
    {
        name: "postman",
        icon: postman
    },
];

const experiences = [
  {
    title: "Full-Stack Developer",
    company_name: "Tekisky",
    icon: tekisky,
    iconBg: "#383E56",
    date: "Jan 2023 - present",
    points: [
      "Developing and maintaining web applications using MERN technologies.",
      "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
      "Implementing responsive design and ensuring cross-browser compatibility.",
      "Participating in code reviews and providing constructive feedback to other developers.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Huzaif proved me wrong.",
    name: "MD Mustaqeem",
    designation: "Ecommerce",
    company: "QuickMart",
    image: firstTestimonial,
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Huzaif does.",
    name: "Abdul Raheman",
    designation: "Ecommerce Business",
    company: "justbuyz",
    image: secondTestimonial,
  },
  {
    testimonial:
      "After Huzaif optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "James Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: thirdTestimonial,
  },
];

const projects = [
  {
    name: "AI Test Gen",
    description:
      "An AI-driven test case generator that automates test suite creation. It uses React.js, Node.js, and Gemini AI, with GitHub integration to analyze repositories and generate multi-language test cases.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "tailwind",
        color: "white-text-gradient",
      },
      {
        name: "node",
        color: "pink-text-gradient",
      },
      {
        name: "Google Gemini AI",
        color: "green-text-gradient",
      },
 
    ],
    image: testcase, // Replaced with your new image
    source_code_link: "https://github.com/AmanPatel470/AI-Testcase-Generator",
  },
  {
    name: "TaskFlow",
    description:
      "A full-stack task management application with user authentication and a responsive React UI. It uses RESTful APIs built with Express.js and MongoDB for persistent task storage.",
    tags: [
      {
        name: "html",
        color: "blue-text-gradient",
      },
      {
        name: "sass",
        color: "white-text-gradient",
      },
      {
        name: "node",
        color: "pink-text-gradient",
      },
      {
        name: "mongoDB",
        color: "green-text-gradient",
      },
    ],
    image: taskflow, // Replaced with your new image
    source_code_link: "https://github.com/AmanPatel470/taskflow",
  },
  {
    name: "FraudGuard",
    description:
      "An ML-powered web application that classifies job listings using NLP and Logistic Regression. It integrates a Flask API with a Node.js backend and a clean frontend interface.",
    tags: [
      {
        name: "flask",
        color: "blue-text-gradient",
      },
      {
        name: "express",
        color: "white-text-gradient",
      },
      {
        name: "logistic regression",
        color: "pink-text-gradient",
      },
      {
        name: "nlp",
        color: "green-text-gradient",
      },
    ],
    image: fraudguard, // Replaced with your new image
    source_code_link: "https://github.com/AmanPatel470/FraudGuard",
  },
];

export { services, technologies, experiences, testimonials, projects };