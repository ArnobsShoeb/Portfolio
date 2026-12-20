import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/ResumeDashboard.css";
import thesispic from "../assets/images/thesis.jpg";
import ic5 from "../assets/images/ic5.jpg";
import soccerbot from "../assets/images/soccerbot.jpg";
import urc from "../assets/images/urc.jpg";
import ccna from "../assets/images/ccna.jpg";

export default function ResumeDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    AOS.init({ duration: 650, once: true });
  }, []);

  const tabs = [
    ["overview", "01", "Overview"],
    ["experience", "02", "Experience"],
    ["education", "03", "Education"],
    ["research", "04", "Research"],
    ["skills", "05", "Skills"],
    ["achievements", "06", "Achievements"],
  ];

  const experience = [
    {
      role: "Network and Infrastructure Intern",
      date: "JAN 2026 - APR 2026",
      company: "Beximco Communication (Akash Digital TV)",
      place: "Gulshan, Dhaka",
      summary: "Maintaining and optimizing network infrastructure and IT operations.",
      skills: ["Network Administration", "Cambium & UniFi", "VLAN", "DNS", "LAN/WAN", "IT Security", "VoIP", "Power BI"],
      bullets: ["Configured access points, routers, switches, and VLAN-based networks", "Monitored network performance and DNS/LAN/WAN connectivity", "Supported server operations, system administration, and IT security", "Created Power BI dashboards and infrastructure documentation"],
    },
    {
      role: "Software Developer Intern",
      date: "APR 2025 - SEP 2025",
      company: "BitEncryptIT",
      place: "Banasree, Dhaka",
      summary: "Contributing to scalable software, web, and mobile application projects.",
      skills: ["MERN", "TypeScript", "MongoDB", "SQL", "REST", "GraphQL", "Docker"],
      bullets: ["Built applications with TypeScript and MERN technologies", "Worked with MongoDB, SQL, REST APIs, GraphQL, and Docker"],
    },
    {
      role: "Mechanical & 3D Design Team Member",
      date: "2023 - 2024",
      company: "BRACU Mongol Tori",
      place: "Dhaka",
      summary: "Designed rover structures, components, and drivetrain assemblies.",
      skills: ["Mechanical Design", "3D Modeling", "CAD", "Prototyping", "Systems Integration"],
      bullets: ["Modeled and prototyped mechanical systems", "Integrated mechanical, electronics, and autonomous systems"],
    },
    {
      role: "Secretary - IT Department",
      date: "2022 - 2024",
      company: "Robotics Club of BRAC University",
      place: "Dhaka",
      summary: "Coordinated technical teams, documentation, and club operations.",
      skills: ["Arduino", "STM32", "Robotics", "3D Modeling", "Sensors", "Actuators"],
      bullets: ["Supported software, networking, and project management tasks", "Worked across soccerbot, rover, sensor, and electronics projects"],
    },
  ];

  const skillGroups = [
    ["Web Development", "HTML, CSS, JavaScript, MongoDB, React, NodeJS, Express, GraphQL, Bootstrap, Postman"],
    ["Operating Systems", "Windows, Kali Linux, Ubuntu, MacOS"],
    ["Programming", "Python, Java, JavaScript, x86 Assembly"],
    ["Databases", "MySQL, Oracle, PostgreSQL"],
    ["Security & Testing", "Wireshark, Nmap, Cisco Packet Tracer, Burp Suite, SQLmap, Autopsy, FTK Imager, Airmon-Ng"],
    ["Developer Tools", "Visual Studio Code, Git, Docker"],
    ["Design Tools", "Photoshop, Illustrator, Canva, Capcut"],
  ];

  const courses = [
    ["CSE470", "Software Engineering", "4.00"], ["CSE472", "System Analysis and Design", "4.00"], ["CSE490", "Computer Security", "4.00"], ["CSE461", "Intro to Robotics", "4.00"], ["CSE350", "Digital Electronics", "4.00"], ["PHY111", "Principles of Physics", "4.00"], ["CSE110", "Python", "3.70"], ["CSE370", "Database System", "3.70"], ["CSE421", "Computer Networks", "3.70"], ["CSE321", "Operating System", "3.70"], ["CSE341", "Microprocessor", "3.70"], ["CSE361", "Computer Interfacing", "3.70"], ["CSE341", "Automata & Computability", "3.70"], ["MAT110", "Mathematics I", "3.70"], ["CSE447", "Cryptography", "3.00"], ["CSE340", "Computer Architecture", "3.00"],
  ];

  const achievements = [
    ["01", "1st Position", "University Innovation Hub Programme 2025, IC5", "BUET, Dhaka", ic5],
    ["02", "1st Position", "Soccerbot Segment, TechSpectra 2.0", "BRAC University, Dhaka", soccerbot],
    ["03", "Finalist", "University Rover Challenge 2024", "Utah, USA", urc],
    ["04", "Certified", "CCNA Certification", "Cisco Networking Academy / UIU", ccna],
  ];

  const renderOverview = () => (
    <div className="dashboard-grid overview-grid" data-aos="fade-up">
      <section className="dash-card summary-card">
        <div className="card-label"><span />Professional Summary</div>
        <p>Cybersecurity and networking professional with a solid foundation in network infrastructure, security principles, and enterprise network operations. Skilled in routing, switching, network monitoring, system hardening, and cybersecurity best practices.</p>
        <p>Also proficient in full-stack MERN development, REST APIs, responsive applications, and modern tools for secure, scalable solutions.</p>
      </section>

      <section className="dash-card status-card">
        <div className="card-label"><span />Core Focus</div>
        <div className="focus-list">
          {["Cybersecurity", "Networking", "Software Development", "Digital Forensics", "Database Management"].map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="dash-card metric-card"><strong>37</strong><span>TryHackMe rooms</span></section>
      <section className="dash-card metric-card"><strong>50+</strong><span>PicoCTF challenges</span></section>
      <section className="dash-card metric-card"><strong>30+</strong><span>Codeforces problems</span></section>

      <section className="dash-card platforms-card">
        <div className="card-label"><span />Platforms</div>
        <a href="https://codeforces.com/profile/arnobshoeb" target="_blank" rel="noreferrer"><strong>Codeforces</strong><span>30+ solved</span></a>
        <a href="https://play.picoctf.org/users/gratifiedkiller" target="_blank" rel="noreferrer"><strong>PicoCTF</strong><span>50+ challenges</span></a>
        <a href="https://tryhackme.com/p/gratifiedkiller" target="_blank" rel="noreferrer"><strong>TryHackMe</strong><span>37 rooms</span></a>
      </section>
    </div>
  );

  const renderExperience = () => (
    <div className="experience-grid" data-aos="fade-up">
      {experience.map((item, index) => (
        <article className="job-card" key={item.role}>
          <div className="job-index">{String(index + 1).padStart(2, "0")}</div>
          <header>
            <div><h3>{item.role}</h3><p>{item.company}</p></div>
            <span>{item.date}</span>
          </header>
          <div className="job-place">{item.place}</div>
          <p className="job-summary">{item.summary}</p>
          <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          <div className="tag-row">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
        </article>
      ))}
    </div>
  );

  const renderEducation = () => (
    <div className="education-layout" data-aos="fade-up">
      <div className="degree-column">
        <article className="degree-card current">
          <span className="degree-year">2026 - PRESENT</span>
          <h3>Masters in Information and Cyber Security</h3>
          <p>University of Dhaka</p>
        </article>
        <article className="degree-card">
          <span className="degree-year">2021 - 2025</span>
          <h3>B.Sc. in Computer Science and Engineering</h3>
          <p>BRAC University</p>
          <div className="cgpa">CGPA <strong>3.08</strong> / 4.00</div>
        </article>
        <article className="degree-card compact"><span className="degree-year">2020</span><h3>HSC - GPA 5.00/5.00</h3><p>Cantonment Public School and College, Rangpur</p></article>
        <article className="degree-card compact"><span className="degree-year">2018</span><h3>SSC - GPA 5.00/5.00</h3><p>Cantonment Public School and College, Rangpur <strong>General Scholarship</strong></p></article>
      </div>
      <aside className="course-card">
        <div className="card-label"><span />Notable Courses</div>
        <div className="course-list">{courses.map(([code, name, grade]) => <div key={code + name}><span>{code}</span><strong>{name}</strong><b>{grade}</b></div>)}</div>
      </aside>
    </div>
  );

  const renderResearch = () => (
    <div className="research-layout" data-aos="fade-up">
      <article className="research-main">
        <div className="research-image"><img src={thesispic} alt="Thesis work" /></div>
        <div className="research-copy">
          <div className="card-label"><span />Undergraduate Thesis</div>
          <h3>Enhancing USB Security: A Multi-Layered Framework for Detecting Vulnerabilities and Mitigating BadUSB Attacks</h3>
          <p>BADUSB Attacks · Machine Learning · Multi-Layered Framework · Digital Forensics</p>
          <p>Under the supervision of <a href="https://scholar.google.com/citations?hl=en&user=I69QEZQAAAAJ" target="_blank" rel="noreferrer">Muhammad Iqbal Hossain, PhD</a>. Research focused on detecting vulnerabilities and mitigating USB-based attacks.</p>
        </div>
      </article>
      <a className="repository-card" href="http://hdl.handle.net/10361/27418" target="_blank" rel="noreferrer">
        <span>Digital Repository</span><strong>View full research paper and thesis documentation</strong><b>OPEN ARCHIVE ↗</b>
      </a>
    </div>
  );

  const renderSkills = () => (
    <div className="skills-layout" data-aos="fade-up">
      <section className="knowledge-card">
        <div className="card-label"><span />Knowledge Areas</div>
        <div className="knowledge-grid">
          {["OWASP Top 10 · SIEM · NIST CSF · ISO 27001", "DAC · MAC · RBAC", "ZTNA · DMZ Architecture", "CIA Triad · Bell-LaPadula · Biba", "Secure System Design · Threat Modeling", "TCP/IP · DNS · DHCP · VLAN · Routing · Switching", "Firewalls · VPN · NAT · Wireless", "Active Directory · Network Monitoring"].map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>
      <section className="technical-card">
        <div className="card-label"><span />Technical Skills</div>
        <div className="skill-list">{skillGroups.map(([title, skills]) => <article key={title}><h3>{title}</h3><p>{skills}</p></article>)}</div>
      </section>
    </div>
  );

  const renderAchievements = () => (
    <div className="achievement-grid" data-aos="fade-up">
      {achievements.map(([number, type, title, place, image]) => (
        <article className="achievement-card" key={title}><div className="achievement-photo"><img src={image} alt={title} /><span>{number}</span></div><div className="achievement-copy"><b>{type}</b><h3>{title}</h3><p>{place}</p></div></article>
      ))}
    </div>
  );

  return (
    <div className="resume-dashboard">
      <aside className="dashboard-tabs" aria-label="Resume sections">
        {tabs.map(([id, number, label]) => (
          <button type="button" key={id} className={activeTab === id ? "active" : ""} onClick={() => setActiveTab(id)}>
            <span>{number}</span>{label}
          </button>
        ))}
      </aside>
      <div className="dashboard-content">
        <header className="dashboard-title">
          <div><span>PORTFOLIO / DOSSIER</span><h2>{tabs.find(([id]) => id === activeTab)?.[2]}</h2></div>
          <div className="live-indicator"><i /> SYSTEM ACTIVE</div>
        </header>
        {activeTab === "overview" && renderOverview()}
        {activeTab === "experience" && renderExperience()}
        {activeTab === "education" && renderEducation()}
        {activeTab === "research" && renderResearch()}
        {activeTab === "skills" && renderSkills()}
        {activeTab === "achievements" && renderAchievements()}
      </div>
    </div>
  );
}
