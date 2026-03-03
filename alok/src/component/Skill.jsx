import React from "react";
import { FaDocker, FaAws, FaLinux, FaGitAlt } from "react-icons/fa";
import { SiGithubactions, SiJenkins, SiKubernetes } from "react-icons/si";
import "./skills.css";

const Skills = () => {
  const skills = [
    {
      icon: <FaLinux />,
      name: "Linux",
      desc: "Strong command-line knowledge, process management and server configuration."
    },
    {
      icon: <FaGitAlt />,
      name: "Git",
      desc: "Version control, branching strategy, pull requests and collaboration workflow."
    },
    {
      icon: <FaDocker />,
      name: "Docker",
      desc: "Containerizing applications and managing multi-container environments."
    },
    {
      icon: <SiGithubactions />,
      name: "GitHub Actions",
      desc: "Automated CI/CD pipelines for build, test and deployment."
    },
    {
      icon: <SiJenkins />,
      name: "Jenkins",
      desc: "Creating pipelines and automating software delivery processes."
    },
    {
      icon: <SiKubernetes />,
      name: "Kubernetes",
      desc: "Container orchestration, scaling and deployment management."
    },
    {
      icon: <FaAws />,
      name: "AWS",
      desc: "Deploying applications on EC2 and managing cloud infrastructure."
    }
  ];

  return (
    <section className="skills" id="skills">
      <h2>Technical Skills</h2>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <h3>{skill.name}</h3>
            <p>{skill.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;