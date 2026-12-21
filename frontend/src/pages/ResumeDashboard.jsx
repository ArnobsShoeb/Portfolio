import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "../styles/ResumeDashboard.css";
import thesispic from "../assets/images/thesis.jpg";
import ic5 from "../assets/images/ic5.jpg";
import soccerbot from "../assets/images/soccerbot.jpg";
import urc from "../assets/images/urc.jpg";
import cyberInvasionCertificate from "../assets/images/cyber-invasion-25.jpg";
import itnCertificate from "../assets/images/ITNjpg.jpg";
import ensaCertificate from "../assets/images/ENSA.jpg";
import ecCouncilCertificate from "../assets/images/ec counsil.jpg";
import srweCertificate from "../assets/images/SRWE.jpg";
import fiberAtHomeLogo from "../assets/images/fiberathomelimited_logo.jpg";
import akashLogo from "../assets/images/akash_digital_tv_logo.jpg";
import fiberPhoto from "../assets/images/Fiber.jpg";
import akashPhoto from "../assets/images/akash.jpg";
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

const overviewTabs = [
  ["overview", "01", "Overview"],
  ["overview-experience", "02", "Experience"],
  ["overview-education", "03", "Education"],
  ["overview-technical-skills", "04", "Technical Skills"],
  ["overview-certifications", "05", "Certifications"],
  ["overview-skills", "06", "Skills"],
  ["achievements", "07", "Achievements"],
];

const experienceTabs = [
  ["experience", "01", "Experience"],
  ["education", "02", "Education"],
  ["research", "03", "Research"],
  ["skills", "04", "Skills"],
];

export default function ResumeDashboard({ view = "overview" }) {
  const isExperienceView = view === "experience";
  const [activeTab, setActiveTab] = useState(isExperienceView ? "experience" : "overview");
  const [activeCourseSchool, setActiveCourseSchool] = useState("bracu");

  useEffect(() => {
    AOS.init({ duration: 650, once: true });
  }, []);

  const tabs = isExperienceView ? experienceTabs : overviewTabs;

  useEffect(() => {
    const sections = tabs
      .map(([sectionId]) => document.getElementById(`dashboard-section-${sectionId}`))
      .filter(Boolean);
    let frameId;

    const updateActiveSection = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = undefined;
        const activationLine = window.innerHeight * 0.3;
        let currentSection = sections[0];

        sections.forEach((section) => {
          if (section.getBoundingClientRect().top <= activationLine) currentSection = section;
        });

        const sectionId = currentSection?.id.replace("dashboard-section-", "");
        if (sectionId) {
          setActiveTab((currentTab) => currentTab === sectionId ? currentTab : sectionId);
        }
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [tabs]);

  const navigateToSection = (sectionId) => {
    setActiveTab(sectionId);
    document.getElementById(`dashboard-section-${sectionId}`)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const experience = [
    {
      role: "Engineer - IP Network",
      date: "JUNE 2026 - PRESENT",
      company: "Fiber@Home Ltd",
      initials: "FH",
      logo: fiberAtHomeLogo,
      photo: fiberPhoto,
      photoSide: "left",
      logoScale: 1.18,
      place: "",
      summary: "Supporting IP network operations and planning for Bangladesh's leading telecom and ISP infrastructure.",
      skills: ["IP Networking", "Router Provisioning", "Network Planning", "Topology Design", "Huawei", "Cisco"],
      bullets: ["Planned and configured IP network solutions for GP and Robi site routers, supporting Bangladesh's leading telecom and ISP infrastructure.", "Assisted in router provisioning, network planning, topology design, and technical documentation while collaborating with Huawei and Cisco-based networks."],
    },
    {
      role: "Network and Infrastructure Intern",
      date: "JAN 2026 - APR 2026",
      company: "Beximco Communication (Akash Digital TV)",
      initials: "AD",
      logo: akashLogo,
      photo: akashPhoto,
      photoSide: "right",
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

  const bracCourses = [
    { code: "CSE470", name: "Software Engineering", grade: "4.00" }, { code: "CSE472", name: "System Analysis and Design", grade: "4.00" }, { code: "CSE490", name: "Computer Security", grade: "4.00" }, { code: "CSE461", name: "Intro to Robotics", grade: "4.00" }, { code: "CSE350", name: "Digital Electronics", grade: "4.00" }, { code: "PHY111", name: "Principles of Physics", grade: "4.00" }, { code: "CSE110", name: "Python", grade: "3.70" }, { code: "CSE370", name: "Database System", grade: "3.70" }, { code: "CSE421", name: "Computer Networks", grade: "3.70" }, { code: "CSE321", name: "Operating System", grade: "3.70" }, { code: "CSE341", name: "Microprocessor", grade: "3.70" }, { code: "CSE361", name: "Computer Interfacing", grade: "3.70" }, { code: "CSE341", name: "Automata & Computability", grade: "3.70" }, { code: "MAT110", name: "Mathematics I", grade: "3.70" }, { code: "CSE447", name: "Cryptography", grade: "3.00" }, { code: "CSE340", name: "Computer Architecture", grade: "3.00" },
  ];

  const dhakaCourses = [
    { code: "CSE 801", name: "Communication Protocols and Internet Architecture" },
    { code: "CSE 802", name: "Information Security and Cryptography" },
    { code: "CSE 803", name: "Software Security" },
    { code: "CSE 804", name: "Network and Internet Security" },
    { code: "CSE 805", name: "Digital Forensic" },
    { code: "CSE 806", name: "Privacy and Ethics" },
    { code: "CSE 807", name: "Information Security Management" },
    { code: "CSE 808", name: "Cybersecurity Law and Policies" },
    { code: "CSE 809", name: "Cloud Security" },
    { code: "CSE 810", name: "Artificial Intelligence and Cyber Security" },
    { code: "CSE 811", name: "Project on Cybersecurity" },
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
    ["04", "Finalist", "Cyber Invasion 25 CTF", "TechnoNext Software Limited", cyberInvasionCertificate, "https://lnkd.in/p/gdjhPBpu"],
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

      <section className="dash-card overview-experience-card" id="dashboard-section-overview-experience">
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

      <section className="dash-card overview-education-card" id="dashboard-section-overview-education">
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

      <section className="dash-card overview-skills-card" id="dashboard-section-overview-technical-skills">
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

      <section className="dash-card overview-certifications-card" id="dashboard-section-overview-certifications">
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

      <section className="dash-card overview-knowledge-card" id="dashboard-section-overview-skills">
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
        <article className={`job-card ${item.photo ? `featured-job photo-${item.photoSide}` : "compact-job"}`} key={item.role}>
          <div className="job-index">{String(index + 1).padStart(2, "0")}</div>
          <div className={`job-visual ${item.photo ? "photo" : "logo"}`}>
            {item.photo ? (
              <img src={item.photo} alt={`${item.company} workplace`} />
            ) : item.logo ? (
              <img src={item.logo} alt={`${item.company} logo`} />
            ) : (
              <span>{item.initials}</span>
            )}
          </div>
          <div className="job-details">
            <header>
              <div><h3>{item.role}</h3><p>{item.company}</p></div>
              <span>{item.date}</span>
            </header>
            {item.place && <div className="job-place">{item.place}</div>}
            {item.summary && <p className="job-summary">{item.summary}</p>}
            {item.bullets.length > 0 && <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            {item.skills.length > 0 && <div className="tag-row">{item.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>}
          </div>
        </article>
      ))}
    </div>
  );

  const renderEducation = () => {
    const selectedCourses = activeCourseSchool === "du" ? dhakaCourses : bracCourses;
    const selectedSchool = activeCourseSchool === "du" ? "University of Dhaka" : "BRAC University";

    return (
      <div className="education-layout" data-aos="fade-up">
        <div className="degree-column">
        <article
          className={`degree-card current course-selectable ${activeCourseSchool === "du" ? "active" : ""}`}
          tabIndex={0}
          aria-label="Show University of Dhaka notable courses"
          onMouseEnter={() => setActiveCourseSchool("du")}
          onFocus={() => setActiveCourseSchool("du")}
          onClick={() => setActiveCourseSchool("du")}
        >
          <div className="degree-heading">
            <img className="degree-logo" src={duLogo} alt="University of Dhaka logo" />
            <div className="degree-info">
              <span className="degree-year">2026 - PRESENT</span>
              <h3>Masters in Information and Cyber Security</h3>
              <p>University of Dhaka</p>
            </div>
          </div>
        </article>
        <article
          className={`degree-card course-selectable ${activeCourseSchool === "bracu" ? "active" : ""}`}
          tabIndex={0}
          aria-label="Show BRAC University notable courses"
          onMouseEnter={() => setActiveCourseSchool("bracu")}
          onFocus={() => setActiveCourseSchool("bracu")}
          onClick={() => setActiveCourseSchool("bracu")}
        >
          <div className="degree-heading">
            <img className="degree-logo" src={bracuLogo} alt="BRAC University logo" />
            <div className="degree-info">
              <span className="degree-year">2021 - 2025</span>
              <h3>B.Sc. in Computer Science and Engineering</h3>
              <p>BRAC University</p>
            </div>
          </div>
          <div className="cgpa">CGPA <strong>3.08</strong> / 4.00</div>
        </article>
        <article className="degree-card compact with-score">
          <span className="degree-year">2020</span>
          <h3>HSC</h3>
          <p>Cantonment Public School and College, Rangpur</p>
          <div className="cgpa">GPA <strong>5.00</strong> / 5.00</div>
        </article>
        <article className="degree-card compact with-score">
          <span className="degree-year">2018</span>
          <h3>SSC</h3>
          <p>Cantonment Public School and College, Rangpur</p>
          <div className="education-honor">General Scholarship</div>
          <div className="cgpa">GPA <strong>5.00</strong> / 5.00</div>
        </article>
      </div>
      <aside className="course-card">
        <div className="card-label"><span />Notable Courses · {selectedSchool}</div>
        <div className="course-list">
          {selectedCourses.map(({ code, name, grade }) => (
            <div className={grade ? "" : "no-grade"} key={`${code}-${name}`}>
              <span>{code}</span><strong>{name}</strong>{grade && <b>{grade}</b>}
            </div>
          ))}
        </div>
        {activeCourseSchool === "du" && <a className="course-source" href="https://pmics.cse.du.ac.bd/api/files/rules/attachments/1782878991-966b38f5.pdf" target="_blank" rel="noreferrer">Official PMICS syllabus</a>}
      </aside>
    </div>
    );
  };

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

  const renderSkills = () => {
    const skillCategories = technicalSkillsOverview.map(([category, items]) => ({
      category,
      count: items.length,
      color: items[0][1],
    }));
    const totalSkillCount = skillCategories.reduce((total, category) => total + category.count, 0);
    let chartOffset = 0;

    return (
      <div className="experience-skills-layout" data-aos="fade-up">
        <section className="knowledge-card experience-knowledge-card">
          <div className="card-label"><span />Knowledge Areas</div>
          <ul className="knowledge-bullet-grid">
            {knowledgeAreas.map((area) => <li key={area}>{area}</li>)}
          </ul>
        </section>
        <section className="technical-card experience-technical-card">
          <div className="card-label"><span />Technical Skills</div>
          <div className="skills-chart-summary">
            <div className="skills-donut" role="img" aria-label={`Distribution of ${totalSkillCount} listed technical skills by category`}>
              <svg viewBox="0 0 120 120" aria-hidden="true">
                <circle className="skills-donut-track" cx="60" cy="60" r="45" />
                <g transform="rotate(-90 60 60)">
                  {skillCategories.map(({ category, count, color }) => {
                    const segmentSize = (count / totalSkillCount) * 100;
                    const segmentOffset = chartOffset;
                    chartOffset += segmentSize;

                    return (
                      <circle
                        key={category}
                        className="skills-donut-segment"
                        cx="60"
                        cy="60"
                        r="45"
                        pathLength="100"
                        stroke={color}
                        strokeDasharray={`${Math.max(segmentSize - 1, 0)} 100`}
                        strokeDashoffset={-segmentOffset}
                      />
                    );
                  })}
                </g>
              </svg>
              <div className="skills-donut-center"><strong>{totalSkillCount}</strong><span>SKILLS</span></div>
            </div>
            <div className="skills-chart-legend">
              {skillCategories.map(({ category, count, color }) => (
                <div className="skills-chart-legend-item" key={category}>
                  <span className="skills-chart-dot" style={{ "--category-color": color }} />
                  <span>{category}</span>
                  <strong>{String(count).padStart(2, "0")}</strong>
                </div>
              ))}
            </div>
          </div>
          <div className="technical-skill-groups">
            {technicalSkillsOverview.map(([category, items]) => (
              <article className="technical-skill-group" key={category} style={{ "--group-color": items[0][1] }}>
                <header>
                  <h3>{category}</h3>
                  <span>{String(items.length).padStart(2, "0")}</span>
                </header>
                <div className="technical-skill-tags">
                  {items.map(([skill, color]) => (
                    <span key={skill} style={{ "--skill-color": color }}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    );
  };

  const renderAchievements = () => (
    <div className="achievement-grid" data-aos="fade-up">
      {achievements.map(([number, type, title, place, image, link]) => (
        <article className="achievement-card" key={title}><div className="achievement-photo"><img src={image} alt={title} /><span>{number}</span></div><div className="achievement-copy"><b>{type}</b><h3>{title}</h3><p>{place}</p>{link && <a className="achievement-link" href={link} target="_blank" rel="noreferrer">View LinkedIn post</a>}</div></article>
      ))}
    </div>
  );

  const renderPageSection = (sectionId, number, title, content) => (
    <section className="dashboard-page-section" id={`dashboard-section-${sectionId}`} key={sectionId}>
      <header className="dashboard-section-heading">
        <span>SECTION / {number}</span>
        <h2>{title}</h2>
      </header>
      {content}
    </section>
  );

  return (
    <div className="resume-dashboard">
      <aside className="dashboard-tabs" aria-label="Resume sections">
        {tabs.map(([id, number, label]) => (
          <button
            type="button"
            key={id}
            className={activeTab === id ? "active" : ""}
            aria-current={activeTab === id ? "location" : undefined}
            onClick={() => navigateToSection(id)}
          >
            <span>{number}</span>{label}
          </button>
        ))}
      </aside>
      <div className="dashboard-content">
        {!isExperienceView && (
          <>
            <section className="dashboard-page-section" id="dashboard-section-overview">
              <header className="dashboard-title">
                <div><span>PORTFOLIO / DOSSIER</span><h2>Overview</h2></div>
                <div className="live-indicator"><i /> SYSTEM ACTIVE</div>
              </header>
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
              {renderOverview()}
            </section>
            {renderPageSection("achievements", "02", "Achievements", renderAchievements())}
          </>
        )}
        {isExperienceView && (
          <>
            {renderPageSection("experience", "01", "Experience", renderExperience())}
            {renderPageSection("education", "02", "Education", renderEducation())}
            {renderPageSection("research", "03", "Research", renderResearch())}
            {renderPageSection("skills", "04", "Skills", renderSkills())}
          </>
        )}
      </div>
    </div>
  );
}
