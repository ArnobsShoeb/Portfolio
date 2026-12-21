import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/ResumeDashboard.css";
import thesispic from "../assets/images/thesis.jpg";
import ic5 from "../assets/images/ic5.jpg";
import soccerbot from "../assets/images/soccerbot.jpg";
import urc from "../assets/images/urc.jpg";
import ccna from "../assets/images/ccna.jpg";
import itnCertificate from "../assets/images/ITNjpg.jpg";
import ensaCertificate from "../assets/images/ENSA.jpg";
import ecCouncilCertificate from "../assets/images/ec counsil.jpg";
import srweCertificate from "../assets/images/SRWE.jpg";
import fiberAtHomeLogo from "../assets/images/fiberathomelimited_logo.jpg";
import akashLogo from "../assets/images/akash_digital_tv_logo.jpg";
import bitEncryptLogo from "../assets/images/bitencryptit.jpg";
import mongolToriLogo from "../assets/images/bracu_mongol_tori_logo.jpg";
import roboticsClubLogo from "../assets/images/Robotics club.jpg";
import duLogo from "../assets/images/Uni of Dhaka.jpg";
import bracuLogo from "../assets/images/bracuniversity.jpg";
import cantonmentLogo from "../assets/images/cantonmentpublic.jpg";

const toolLogos = [
  ["Wireshark", "https://cdn.simpleicons.org/wireshark"],
  ["Burp Suite", "https://cdn.simpleicons.org/burpsuite"],
  ["Nmap", "https://nmap.org/images/nmap-logo-256x256.png"],
  ["Cisco", "https://cdn.simpleicons.org/cisco"],
  ["Splunk", "https://cdn.simpleicons.org/splunk"],
  ["Elastic", "https://cdn.simpleicons.org/elastic"],
  ["Metasploit", "https://cdn.simpleicons.org/metasploit"],
  ["Docker", "https://cdn.simpleicons.org/docker"],
  ["Git", "https://cdn.simpleicons.org/git"],
  ["Postman", "https://cdn.simpleicons.org/postman"],
  ["Kali Linux", "https://cdn.simpleicons.org/kalilinux"],
  ["VMware", "https://cdn.simpleicons.org/vmware"],
  ["Python", "https://cdn.simpleicons.org/python"],
  ["React", "https://cdn.simpleicons.org/react"],
  ["Node.js", "https://cdn.simpleicons.org/nodedotjs"],
  ["MongoDB", "https://cdn.simpleicons.org/mongodb"],
];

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
      role: "Engineer - IP Network",
      date: "JUNE 2026 - PRESENT",
      company: "Fiber@Home Ltd",
      initials: "FH",
      logo: fiberAtHomeLogo,
      logoScale: 1.18,
      place: "",
      summary: "",
      skills: [],
      bullets: [],
    },
    {
      role: "Network and Infrastructure Intern",
      date: "JAN 2026 - APR 2026",
      company: "Beximco Communication (Akash Digital TV)",
      initials: "AD",
      logo: akashLogo,
      place: "Gulshan, Dhaka",
      summary: "Maintaining and optimizing network infrastructure and IT operations.",
      skills: ["Network Administration", "Cambium & UniFi", "VLAN", "DNS", "LAN/WAN", "IT Security", "VoIP", "Power BI"],
      bullets: ["Configured access points, routers, switches, and VLAN-based networks", "Monitored network performance and DNS/LAN/WAN connectivity", "Supported server operations, system administration, and IT security", "Created Power BI dashboards and infrastructure documentation"],
    },
    {
      role: "Software Developer Intern",
      date: "APR 2025 - SEP 2025",
      company: "BitEncryptIT",
      initials: "BE",
      logo: bitEncryptLogo,
      place: "Banasree, Dhaka",
      summary: "Contributing to scalable software, web, and mobile application projects.",
      skills: ["MERN", "TypeScript", "MongoDB", "SQL", "REST", "GraphQL", "Docker"],
      bullets: ["Built applications with TypeScript and MERN technologies", "Worked with MongoDB, SQL, REST APIs, GraphQL, and Docker"],
    },
    {
      role: "Mechanical & 3D Design Team Member",
      date: "2023 - 2024",
      company: "BRACU Mongol Tori",
      initials: "MT",
      logo: mongolToriLogo,
      place: "Dhaka",
      summary: "Designed rover structures, components, and drivetrain assemblies.",
      skills: ["Mechanical Design", "3D Modeling", "CAD", "Prototyping", "Systems Integration"],
      bullets: ["Modeled and prototyped mechanical systems", "Integrated mechanical, electronics, and autonomous systems"],
    },
    {
      role: "Secretary - IT Department",
      date: "2022 - 2024",
      company: "Robotics Club of BRAC University",
      initials: "RC",
      logo: roboticsClubLogo,
      logoScale: 1.06,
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

  const educationOverview = [
    {
      school: "University of Dhaka",
      degree: "Masters in Information and Cyber Security",
      date: "2026 - PRESENT",
      initials: "DU",
      logo: duLogo,
      note: "",
    },
    {
      school: "BRAC University",
      degree: "B.Sc. in Computer Science and Engineering",
      date: "2021 - 2025",
      initials: "BU",
      logo: bracuLogo,
      note: "CGPA 3.08 / 4.00",
    },
    {
      school: "Cantonment Public School and College, Rangpur",
      degree: "HSC",
      date: "2020",
      initials: "CP",
      logo: cantonmentLogo,
      note: "GPA 5.00 / 5.00",
    },
    {
      school: "Cantonment Public School and College, Rangpur",
      degree: "SSC",
      date: "2018",
      initials: "CP",
      logo: cantonmentLogo,
      note: "GPA 5.00 / 5.00 · General Scholarship",
    },
  ];

  const technicalSkillsOverview = [
    ["Programming & Scripting", [
      ["Python", "#4b8bbe"],
      ["Java", "#f89820"],
      ["JavaScript", "#f7df1e"],
      ["Bash", "#4eaa25"],
    ]],
    ["Networking", [
      ["Cisco Packet Tracer", "#1ba0d7"],
      ["GNS3", "#2796c6"],
      ["EVE-NG", "#e0533c"],
      ["Routing & Switching", "#38bdf8"],
      ["VLAN", "#2dd4bf"],
      ["OSPF", "#60a5fa"],
      ["BGP", "#a78bfa"],
      ["TCP/IP", "#22d3ee"],
      ["DNS", "#34d399"],
      ["DHCP", "#818cf8"],
    ]],
    ["Security Tools", [
      ["Wazuh", "#00a9e0"],
      ["Splunk", "#65a637"],
      ["Elastic Stack (Elasticsearch, Kibana)", "#00bfb3"],
      ["Suricata", "#f37021"],
      ["Wireshark", "#1aa3e8"],
      ["Nmap", "#4ea1d3"],
      ["Burp Suite", "#ff6633"],
      ["SQLmap", "#ef5350"],
      ["Ettercap", "#a855f7"],
      ["Metasploit", "#2596cd"],
      ["FTK Imager", "#0ea5e9"],
      ["Sysmon", "#00a4ef"],
    ]],
    ["Threat Detection", [
      ["MITRE ATT&CK", "#ef5350"],
      ["Atomic Red Team", "#ff5252"],
      ["Sigma Rules", "#22d3ee"],
      ["Threat Hunting", "#f59e0b"],
      ["Log Analysis", "#10b981"],
    ]],
    ["Platforms & OS", [
      ["Docker", "#2496ed"],
      ["Git", "#f05032"],
      ["VMware Workstation", "#f38b00"],
      ["Windows", "#00a4ef"],
      ["Linux (Kali, Ubuntu)", "#e95420"],
      ["macOS", "#cbd5e1"],
    ]],
    ["Others", [
      ["Microsoft Office 365", "#eb5c28"],
      ["Power BI", "#f2c811"],
    ]],
  ];

  const knowledgeAreas = [
    "OWASP Top 10",
    "SIEM (Splunk)",
    "NIST Cybersecurity Framework (NIST CSF)",
    "ISO 27001",
    "Discretionary Access Control (DAC)",
    "Role-Based Access Control (RBAC)",
    "Zero Trust Network Access (ZTNA)",
    "Demilitarized Zone (DMZ) Architecture",
    "Bell–LaPadula Model",
    "Biba Integrity Model",
    "CIA Triad",
    "Network Security Principles",
    "Secure System Design",
    "Vulnerability Assessment & Threat Modeling",
    "TCP/IP",
    "DNS",
    "DHCP",
    "VLANs",
    "Routing & Switching",
    "Firewall Engineering",
    "VPN",
    "NAT",
    "Wireless Networking",
    "Network Troubleshooting",
    "Active Directory",
    "Network Monitoring",
    "Network Infrastructure Management",
    "Cryptography",
    "IP Table Rules",
    "IDS",
    "IPS",
    "NIDS",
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
        <p>Cybersecurity and Networking professional with a solid foundation in network infrastructure, security principles, and enterprise network operations. Skilled in routing, switching, network monitoring, and maintaining secure network environments. Knowledgeable in network troubleshooting, access control, system hardening, and implementing cybersecurity best practices to protect organizational systems and data. Experienced in identifying potential vulnerabilities, resolving network and security issues, and ensuring reliable connectivity across enterprise environments. Dedicated to continuous learning and contributing to secure, scalable, and efficient IT infrastructures.</p>
      </section>

      <section className="dash-card status-card">
        <div className="card-label"><span />Core Focus</div>
        <div className="focus-list">
          {["Cybersecurity", "Networking","Digital Forensics", "Software Development","Automation"].map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="dash-card overview-experience-card">
        <div className="card-label"><span />Experience</div>
        <div className="exp-timeline-list">
          {experience.map((item) => (
            <div className="exp-timeline-item" key={`${item.company}-${item.role}`}>
              <div className="exp-logo" aria-hidden="true">
                {item.logo ? (
                  <img
                    src={item.logo}
                    alt={`${item.company} logo`}
                    style={item.logoScale ? { transform: `scale(${item.logoScale})` } : undefined}
                  />
                ) : (
                  <span>{item.initials}</span>
                )}
              </div>
              <div className="exp-meta">
                <h3>{item.role}</h3>
                <p>{item.company}</p>
                <span>{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="dash-card overview-education-card">
        <div className="card-label"><span />Education</div>
        <div className="exp-timeline-list">
          {educationOverview.map((item) => (
            <div className="exp-timeline-item" key={`${item.school}-${item.degree}`}>
              <div className="exp-logo" aria-hidden="true">
                {item.logo ? (
                  <img src={item.logo} alt={`${item.school} logo`} />
                ) : (
                  <span>{item.initials}</span>
                )}
              </div>
              <div className="exp-meta">
                <h3>{item.school}</h3>
                <p>{item.degree}</p>
                <span>{item.date}{item.note ? ` · ${item.note}` : ""}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="dash-card overview-skills-card">
        <div className="card-label"><span />Technical Skills</div>
        <div className="overview-skills-grid">
          {technicalSkillsOverview.map(([category, items]) => (
            <article className="overview-skill-group" key={category}>
              <h3>{category}</h3>
              <div className="overview-skill-tags">
                {items.map(([skill, color]) => (
                  <span key={skill} style={{ "--skill-color": color }}>{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="dash-card overview-certifications-card">
        <div className="card-label"><span />CCNA Certifications</div>
        <div className="overview-certification-heading">
          <div className="overview-certification-details">
            <h3>CCNA Course Certification</h3>
            <div className="certification-modules">
              {["ITN", "SRWE", "ENSA"].map((module) => <span key={module}>{module}</span>)}
            </div>
            <p>Cisco Networking Academy · United International University</p>
          </div>
          <a href="https://www.linkedin.com/in/shoebmahfuz/details/certifications/" target="_blank" rel="noreferrer">View on LinkedIn</a>
        </div>
        <div className="certificate-gallery">
          {[
            ["CCNA: Introduction to Networks (ITN)", itnCertificate],
            ["CCNA: Enterprise Networking, Security, and Automation (ENSA)", ensaCertificate],
            ["CCNA: Switching, Routing, and Wireless Essentials (SRWE)", srweCertificate],
          ].map(([title, image]) => (
            <a className="certificate-frame" href={image} key={title} target="_blank" rel="noreferrer">
              <img src={image} alt={title} loading="lazy" />
              <span>{title}</span>
            </a>
          ))}
        </div>
      </section>

      <section className="dash-card overview-ec-certification-card">
        <div className="card-label"><span />EC-Council Certification</div>
        <div className="ec-certification-content">
          <div className="overview-certification-details">
            <h3>Ethical Hacking Essentials (EHE)</h3>
            <p>EC-Council · Coursera</p>
          </div>
          <a className="certificate-frame ec-certificate-frame" href={ecCouncilCertificate} target="_blank" rel="noreferrer">
            <img src={ecCouncilCertificate} alt="EC-Council Ethical Hacking Essentials certificate" loading="lazy" />
            <span>Ethical Hacking Essentials (EHE)</span>
          </a>
        </div>
      </section>

      <section className="dash-card overview-knowledge-card">
        <div className="card-label"><span />Knowledge Areas</div>
        <div className="knowledge-grid overview-knowledge-grid">
          {knowledgeAreas.map((area) => <span key={area}>{area}</span>)}
        </div>
      </section>

      <section className="dash-card overview-projects-card">
        <div className="card-label"><span />Projects</div>
        <article className="overview-project-item">
          <div>
            <h3>Windows Endpoint Security Research (PoC)</h3>
            <p>Developed a proof-of-concept to study Windows endpoint security, remote administration, privilege management, and SSH-based secure remote access for cybersecurity research.</p>
          </div>
          <a href="https://github.com/ArnobsShoeb/Cyber-Security-" target="_blank" rel="noreferrer">View on GitHub</a>
        </article>
      </section>

      <section className="dash-card metric-card"><strong>37</strong><span>TryHackMe rooms</span></section>
      <section className="dash-card metric-card"><strong>50+</strong><span>PicoCTF challenges</span></section>
      <section className="dash-card metric-card"><strong>30+</strong><span>Codeforces problems</span></section>

      <section className="dash-card platforms-card">
        <div className="card-label"><span />Platforms</div>
        {[
          {
            name: "Codeforces",
            detail: "30+ solved",
            href: "https://codeforces.com/profile/arnobshoeb",
            logo: "https://www.google.com/s2/favicons?domain=codeforces.com&sz=128",
          },
          {
            name: "PicoCTF",
            detail: "50+ challenges",
            href: "https://play.picoctf.org/users/gratifiedkiller",
            logo: "https://www.google.com/s2/favicons?domain=play.picoctf.org&sz=128",
          },
          {
            name: "TryHackMe",
            detail: "37 rooms",
            href: "https://tryhackme.com/p/gratifiedkiller",
            logo: "https://www.google.com/s2/favicons?domain=tryhackme.com&sz=128",
          },
        ].map((platform) => (
          <a key={platform.name} href={platform.href} target="_blank" rel="noreferrer">
            <img className="platform-logo" src={platform.logo} alt={`${platform.name} logo`} loading="lazy" />
            <span className="platform-details"><strong>{platform.name}</strong><span>{platform.detail}</span></span>
          </a>
        ))}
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
          {item.place && <div className="job-place">{item.place}</div>}
          {item.summary && <p className="job-summary">{item.summary}</p>}
          {item.bullets.length > 0 && <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
          {item.skills.length > 0 && <div className="tag-row">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>}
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
        {activeTab === "overview" && (
          <div className="tools-slider" role="region" aria-label="Tools and technologies">
            {[false, true].map((isDuplicate) => (
              <div className="tools-slider-set" key={String(isDuplicate)} aria-hidden={isDuplicate}>
                {toolLogos.map(([name, logo]) => (
                  <div className="tool-logo" key={name}>
                    <img src={logo} alt={isDuplicate ? "" : name} loading="lazy" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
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
