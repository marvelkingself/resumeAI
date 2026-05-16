import { ResumeData } from './types';

export const INITIAL_RESUME_DATA: ResumeData = {
  personalDetails: {
    fullName: "Jake Ryan",
    email: "jake@su.edu",
    phone: "123-456-7890",
    linkedin: "linkedin.com/in/jake",
    github: "github.com/jake",
  },
  experience: [
    {
      id: "1",
      role: "Undergraduate Research Assistant",
      company: "Texas A&M University | College Station, TX",
      startDate: "June 2020",
      endDate: "Present",
      isAtoOptimized: true,
      bullets: [
        "Developed a REST API using FastAPI and PostgreSQL to store data from learning management systems",
        "Developed a full-stack web application using Flask, React, PostgreSQL and Docker to analyze GitHub data",
        "Explored ways to visualize GitHub collaboration in a classroom setting"
      ]
    },
    {
      id: "2",
      role: "Information Technology Support Specialist",
      company: "Southwestern University | Georgetown, TX",
      startDate: "Sep. 2018",
      endDate: "Present",
      isAtoOptimized: false,
      bullets: [
        "Communicate with managers to set up campus computers used on campus",
        "Assess and troubleshoot computer problems brought by students, faculty and staff",
        "Maintain upkeep of computers, classroom equipment, and 200 printers across campus"
      ]
    },
    {
      id: "3",
      role: "Artificial Intelligence Research Assistant",
      company: "Southwestern University | Georgetown, TX",
      startDate: "May 2019",
      endDate: "July 2019",
      isAtoOptimized: true,
      bullets: [
        "Explored methods to generate video game dungeons based off of The Legend of Zelda",
        "Developed a game in Java to test the generated dungeons",
        "Contributed 50K+ lines of code to an established codebase via Git",
        "Conducted a human subject study to determine which video game dungeon generation technique is enjoyable",
        "Wrote an 8-page paper and gave multiple presentations on-campus",
        "Presented virtually to the World Conference on Computational Intelligence"
      ]
    }
  ],
  education: [
    {
      id: "e1",
      school: "Southwestern University | Georgetown, TX",
      degree: "Bachelor of Arts in Computer Science, Minor in Business",
      date: "Aug. 2018 -- May 2021",
      gpa: ""
    },
    {
      id: "e2",
      school: "Blinn College | Bryan, TX",
      degree: "Associate's in Liberal Arts",
      date: "Aug. 2014 -- May 2018",
      gpa: ""
    }
  ],
  skills: {
    languages: ["Java", "Python", "C/C++", "SQL (Postgres)", "JavaScript", "HTML/CSS", "R"],
    frameworks: ["React", "Node.js", "Flask", "JUnit", "WordPress", "Material-UI", "FastAPI", "Git", "Docker", "TravisCI", "Google Cloud Platform", "pandas", "NumPy", "Matplotlib"]
  }
};
