import { ServiceItem, ProjectItem, BlogPostItem, CourseItem, SiteSettings } from './types';

export const defaultSettings: SiteSettings = {
  businessName: "ZenX Security",
  tagline: "Secure. Test. Strengthen.",
  businessEmail: "xerot_c@zenxsecurity.in",
  whatsappNumber: "+919876543210", // Configurable in admin
  whatsappPrefill: "Hello ZenX Security, I am interested in learning more about your security services.",
  linkedinUrl: "https://linkedin.com/company/zenx-security",
  githubUrl: "https://github.com/zenx-security",
  instagramUrl: "https://instagram.com/zenxsecurity",
  websiteUrl: "https://zenxsecurity.com",
  addressPlaceholder: "Independent Cybersecurity Consultancy & Technical Research",
};

export const servicesData: ServiceItem[] = [
  {
    id: "web-pentest",
    slug: "web-application-security",
    title: "Web Application Penetration Testing",
    shortDescription: "Assess web apps & APIs for OWASP Top 10 flaws, authentication issues, authorization bypasses, and business logic bugs within agreed scope.",
    fullDescription: "Web applications represent the primary attack surface for modern organizations. ZenX Security performs methodical, authorized web security assessments designed to identify logic flaws, access control gaps, input vulnerabilities, and configuration weaknesses before attackers can exploit them.",
    category: "web-application-security",
    icon: "Globe",
    accentColor: "#B7FF3C",
    features: [
      "OWASP Top 10 & API Security Top 10 alignment",
      "Authentication and authorization bypass analysis",
      "Session management and token handling inspection",
      "In-depth business logic vulnerability testing",
      "Input validation, injection & XSS verification",
      "Third-party dependency and component vulnerability audit",
      "Security headers & transport layer configuration review",
      "Actionable remediation guidance with re-testing support"
    ],
    deliverables: [
      "Executive summary detailing business risk profile",
      "Technical vulnerability report with reproduction steps",
      "Severity scoring based on CVSS v3.1 framework",
      "Remediation guidance with code & configuration examples",
      "Post-fix validation retest within 30 days"
    ],
    methodologyPhases: [
      { phase: "01", title: "Discovery & Reconnaissance", desc: "Passive and active asset mapping, endpoint enumeration, and architecture profiling." },
      { phase: "02", title: "Threat Modeling", desc: "Identification of critical assets, user roles, permission matrices, and trust boundaries." },
      { phase: "03", title: "Vulnerability Analysis", desc: "Automated scanning paired with exhaustive manual security testing across all application tiers." },
      { phase: "04", title: "Exploit Verification", desc: "Safely confirming proof-of-concepts without disrupting operational system stability." },
      { phase: "05", title: "Reporting & Debrief", desc: "Delivering executive-level risk summaries and developer-friendly remediation blueprints." }
    ]
  },
  {
    id: "network-pentest",
    slug: "network-security",
    title: "Network Security Assessment",
    shortDescription: "Review network exposure, reachable services, firewall rules, and infrastructure weaknesses within explicitly authorized perimeters.",
    fullDescription: "Gain full visibility into your perimeter and internal network exposure. ZenX Security inspects reachable services, exposed administration ports, outdated daemon versions, firewall misconfigurations, and segmentation gaps across your authorized infrastructure.",
    category: "network-security",
    icon: "Network",
    accentColor: "#35D49A",
    features: [
      "Authorized perimeter and port exposure discovery",
      "Service fingerprinting and banner risk identification",
      "Vulnerable daemon & legacy protocol detection",
      "Firewall rule evaluation & ingress/egress filtering",
      "Network segmentation and lateral movement review",
      "Internal infrastructure hardening recommendations",
      "VPN, SSH, and remote access configuration audit",
      "DNS configuration and zone transfer assessment"
    ],
    deliverables: [
      "Complete external & internal attack surface map",
      "Prioritized vulnerability register with CVSS ratings",
      "Network architecture hardening blueprint",
      "Executive posture presentation"
    ],
    methodologyPhases: [
      { phase: "01", title: "Scope Verification", desc: "Legal authorization, IP range verification, and testing schedule agreement." },
      { phase: "02", title: "Exposure Discovery", desc: "Comprehensive port, service, and protocol identification." },
      { phase: "03", title: "Vulnerability Scanning", desc: "Identifying known vulnerabilities, misconfigurations, and outdated services." },
      { phase: "04", title: "Manual Verification", desc: "Probing identified anomalies to eliminate false positives and evaluate impact." },
      { phase: "05", title: "Remediation Roadmap", desc: "Clear network configuration changes and segmentation guidance." }
    ]
  },
  {
    id: "penetration-testing",
    slug: "penetration-testing",
    title: "Comprehensive Penetration Testing",
    shortDescription: "Scoped, permission-based security testing designed to uncover attack paths, test defenses, and provide actionable remediation.",
    fullDescription: "A comprehensive penetration test simulates realistic adversary techniques against authorized targets. ZenX Security combines manual inspection, custom tooling, and rigorous testing frameworks to expose vulnerabilities before malicious actors exploit them.",
    category: "penetration-testing",
    icon: "ShieldAlert",
    accentColor: "#B7FF3C",
    features: [
      "Full-scope penetration testing (Web, Network, API)",
      "Strict adherence to Rules of Engagement (RoE)",
      "Manual exploitation and privilege escalation analysis",
      "Defense evasion and detection threshold evaluation",
      "Zero-downtime, safe testing protocols",
      "Clear CVSS v3.1 severity metrics",
      "Executive briefings for stakeholders",
      "Complimentary re-testing of remediated findings"
    ],
    deliverables: [
      "C-Suite executive summary of security posture",
      "Detailed technical report with proof-of-concept evidence",
      "Step-by-step remediation roadmap",
      "Attestation letter of assessment completion"
    ],
    methodologyPhases: [
      { phase: "Phase 01", title: "Discovery & Scope", desc: "Understand client systems, business goals, testing limits, and target inventory." },
      { phase: "Phase 02", title: "Authorization", desc: "Formal written permission, rules of engagement, and scheduled test windows." },
      { phase: "Phase 03", title: "Assessment", desc: "Executing automated scans and manual deep-dive testing across in-scope assets." },
      { phase: "Phase 04", title: "Validation", desc: "Verifying true positive findings while strictly preventing operational disruptions." },
      { phase: "Phase 05", title: "Reporting", desc: "Authoring comprehensive risk findings, impact analysis, and technical evidence." },
      { phase: "Phase 06", title: "Remediation Guidance", desc: "Collaborating with your technical team and conducting verification re-tests." }
    ]
  },
  {
    id: "security-consulting",
    slug: "security-consulting",
    title: "Security Consulting & Advisory",
    shortDescription: "Practical security advice to build resilient defenses, prioritize risk reduction, and establish sound security hygiene.",
    fullDescription: "Cybersecurity can be overwhelming for growing businesses. ZenX Security provides straightforward, pragmatic advisory services to evaluate your security posture, select appropriate controls, draft practical security policies, and build an actionable roadmap tailored to your budget.",
    category: "security-consulting",
    icon: "Compass",
    accentColor: "#35D49A",
    features: [
      "Cybersecurity posture evaluation for startups & SMEs",
      "Security improvement roadmap development",
      "Cloud & infrastructure hardening guidance",
      "Access management and MFA policy design",
      "Basic incident response & backup continuity planning",
      "Employee security awareness strategy",
      "Vendor security assessment and due diligence",
      "Practical compliance readiness (ISO 27001 / SOC 2 basics)"
    ],
    deliverables: [
      "Current vs. target security posture gap analysis",
      "Prioritized 90-day security improvement plan",
      "Custom security policy templates & checklist",
      "Quarterly review sessions"
    ]
  },
  {
    id: "it-support",
    slug: "it-support",
    title: "IT Support & Technical Services",
    shortDescription: "Reliable technical support, system troubleshooting, workstation setup, network configuration, and system optimization.",
    fullDescription: "Solid cybersecurity starts with stable, correctly configured systems. In addition to security testing, ZenX Security provides dependable IT support services for businesses and individuals—handling workstation setup, operating system configuration, networking fixes, and tech troubleshooting.",
    category: "it-support",
    icon: "Wrench",
    accentColor: "#B7FF3C",
    features: [
      "Windows & Linux OS configuration and troubleshooting",
      "Office network and Wi-Fi setup & optimization",
      "Secure workstation baseline deployment",
      "Data backup and recovery configuration",
      "Software installation and patch management",
      "Anti-malware and endpoint defense setup",
      "Printer, peripheral, and device diagnostics",
      "Remote & on-demand technical assistance"
    ],
    deliverables: [
      "Configured and verified workstations & network hardware",
      "Standard operating system hardening checklist",
      "Maintenance documentation and backup protocols",
      "Direct technical support log"
    ]
  }
];

export const labProjectsData: ProjectItem[] = [
  {
    id: "proj-01",
    slug: "web-app-security-lab-assessment",
    title: "Web Application Security Assessment in a Controlled Lab",
    category: "Web Security",
    summary: "Simulated penetration test of a multi-tier vulnerable e-commerce application in an isolated environment, uncovering IDOR, SQL injection, and JWT signature flaws.",
    content: "This project showcases a complete penetration test conducted in a sandboxed Docker environment mimicking modern microservices. Key focus areas included examining broken object-level authorization (BOLA/IDOR) in customer order endpoints, exploiting second-order SQL injection, and evaluating JWT authentication flaws. All vulnerabilities were documented with CVSS scores, impact statements, and verified remediation patches.",
    technologies: ["Burp Suite Professional", "Docker", "Python", "OWASP Juice Shop", "Postman", "Linux"],
    githubUrl: "https://github.com/zenx-security/web-sec-lab-demo",
    isLabProject: true,
    published: true,
    date: "2024-10-15"
  },
  {
    id: "proj-02",
    slug: "network-discovery-exposure-analysis",
    title: "Network Discovery and Exposure Analysis",
    category: "Network Security",
    summary: "Comprehensive reconnaissance and exposure audit across a virtualized enterprise network topology with segmentations, DMZ, and internal domain services.",
    content: "Designed and deployed a virtualized network lab spanning multiple subnets, DMZs, and Active Directory domains. Performed stealth SYN scans, banner grabbing, service fingerprinting, and protocol enumeration to evaluate exposure. Mapped reachable attack paths and authored firewall ingress/egress filtering rules to reduce unnecessary attack surface by 70%.",
    technologies: ["Nmap", "Wireshark", "pfSense", "GNS3", "Python Scapy", "Bash"],
    githubUrl: "https://github.com/zenx-security/network-exposure-audit",
    isLabProject: true,
    published: true,
    date: "2024-09-20"
  },
  {
    id: "proj-03",
    slug: "linux-server-hardening-automation",
    title: "Linux Server Hardening & Baseline Audit",
    category: "Linux",
    summary: "Automated Ansible playbooks and Bash audit scripts enforcing CIS Benchmarks, SSH key hardening, UFW rules, and fail2ban configuration on Ubuntu/Debian.",
    content: "Created a reproducible security baseline for cloud Linux servers. The toolkit implements strict SSH configurations, disables root login, enforces unprivileged sudo timeouts, configures automated security patch updates, sets up UFW firewalls with rate-limiting, and integrates Fail2Ban log monitoring against brute-force attempts.",
    technologies: ["Ansible", "Bash", "Linux (Ubuntu/Debian)", "CIS Benchmarks", "UFW", "Fail2Ban"],
    githubUrl: "https://github.com/zenx-security/linux-hardening-playbooks",
    isLabProject: true,
    published: true,
    date: "2024-08-12"
  },
  {
    id: "proj-04",
    slug: "python-defensive-security-utility",
    title: "Python-Based Defensive Security Utility",
    category: "Python",
    summary: "Lightweight monitoring agent that inspects critical system file hashes, monitors active listening sockets, and alerts on anomalous daemon spawns.",
    content: "Engineered a modular Python tool designed for small server environments. It periodically verifies critical binary and configuration hashes against a cryptographic baseline, monitors `/proc` and `netstat` for newly opened listener ports, and formats security telemetry into structured JSON logs for SIEM ingestion.",
    technologies: ["Python 3", "Socket Programming", "Hashlib", "Logging", "Linux API"],
    githubUrl: "https://github.com/zenx-security/py-host-monitor",
    isLabProject: true,
    published: true,
    date: "2024-07-28"
  },
  {
    id: "proj-05",
    slug: "security-assessment-report-demonstration",
    title: "Security Assessment Report Demonstration",
    category: "Research",
    summary: "Standardized technical reporting template and sanitized sample deliverables adhering to professional consulting standards.",
    content: "A comprehensive reference deliverable illustrating ZenX Security's reporting standard. Includes executive risk dashboards, vulnerability narratives, CVSS v3.1 metric vectors, high-fidelity proof-of-concept steps, business impact analysis, and developer-oriented code fix examples.",
    technologies: ["Markdown", "LaTeX", "PDF Generation", "CVSS Framework", "OWASP ASVS"],
    githubUrl: "https://github.com/zenx-security/sample-security-report",
    isLabProject: true,
    published: true,
    date: "2024-06-18"
  },
  {
    id: "proj-06",
    slug: "owasp-vulnerability-demonstration-remediation",
    title: "OWASP Vulnerability Demonstration & Remediation",
    category: "Web Security",
    summary: "Hands-on code laboratory demonstrating before-and-after code samples for SQLi, XSS, CSRF, and Broken Access Control with remediation explanations.",
    content: "An educational repository containing paired examples of insecure Node.js/Express and Python/Flask code alongside their hardened equivalents. Highlights the difference between cosmetic client-side validation and robust server-side parameterized queries, CSP headers, and RBAC middleware.",
    technologies: ["Node.js", "Express", "Python", "SQLite", "Security Headers", "OWASP"],
    githubUrl: "https://github.com/zenx-security/owasp-code-remediation",
    isLabProject: true,
    published: true,
    date: "2024-05-10"
  }
];

export const academyCoursesData: CourseItem[] = [
  {
    id: "course-01",
    slug: "cybersecurity-fundamentals",
    title: "Cybersecurity Fundamentals",
    level: "Foundational",
    duration: "4 Weeks (Self-Paced / Live Cohort)",
    price: "₹3,999 / $49",
    description: "Build a rock-solid foundation in cybersecurity principles, common threat models, malware types, encryption basics, and essential defense mechanisms.",
    topics: [
      "The CIA Triad and Defense-in-Depth concepts",
      "Common attack vectors: Phishing, Malware, Social Engineering",
      "Symmetric and Asymmetric Cryptography basics",
      "Identity, Authentication & Multi-Factor Access Control",
      "Personal and Corporate Cyber Hygiene essentials"
    ],
    published: true
  },
  {
    id: "course-02",
    slug: "networking-fundamentals",
    title: "Networking for Security Practitioners",
    level: "Beginner",
    duration: "4 Weeks",
    price: "₹4,999 / $59",
    description: "Master the foundational networking architecture required for security analysis: IP addressing, subnetting, TCP/UDP handshakes, DNS, HTTP/S, and routing.",
    topics: [
      "OSI and TCP/IP Reference Models dissected",
      "IPv4 addressing, CIDR, and subnet calculation",
      "TCP 3-Way Handshake, UDP, and Port allocations",
      "DNS hierarchy, resolutions, and record types",
      "Packet sniffing and protocol analysis using Wireshark"
    ],
    published: true
  },
  {
    id: "course-03",
    slug: "linux-fundamentals",
    title: "Linux Command Line & System Security",
    level: "Beginner",
    duration: "3 Weeks",
    price: "₹3,499 / $45",
    description: "Gain confidence operating in the Linux terminal. Master navigation, user management, file permissions, shell scripting, and basic server administration.",
    topics: [
      "Linux directory hierarchy and core filesystem commands",
      "File permissions, ownership, and chmod/chown mechanics",
      "Process management, signals, and background jobs",
      "Bash scripting for automated tasks and log parsing",
      "Basic Linux hardening, SSH key setup, and firewall config"
    ],
    published: true
  },
  {
    id: "course-04",
    slug: "ethical-hacking-fundamentals",
    title: "Ethical Hacking & Assessment Methodologies",
    level: "Intermediate",
    duration: "6 Weeks",
    price: "₹7,999 / $99",
    description: "Learn the core methodologies of ethical penetration testing in controlled laboratory environments, rules of engagement, reconnaissance, and vulnerability verification.",
    topics: [
      "Legal frameworks, authorization, and Rules of Engagement",
      "Reconnaissance, OSINT, and active scanning methods",
      "Web application vulnerability assessment (OWASP)",
      "Network service enumeration and banner analysis",
      "Responsible disclosure and professional report writing"
    ],
    published: true
  },
  {
    id: "course-05",
    slug: "python-for-security",
    title: "Python for Security & Automation",
    level: "Beginner",
    duration: "4 Weeks",
    price: "₹5,499 / $69",
    description: "Learn to write custom Python scripts for security workflows: port scanners, log analyzers, automated header checkers, and defensive utilities.",
    topics: [
      "Python 3 essentials: data structures, functions, and modules",
      "Socket programming: building a multithreaded port scanner",
      "HTTP requests with `requests` for web security auditing",
      "Automating security header and SSL/TLS checks",
      "Parsing JSON, CSV, and log files for incident triage"
    ],
    published: true
  }
];

export const blogPostsData: BlogPostItem[] = [
  {
    id: "post-01",
    slug: "10-basic-security-mistakes-small-businesses-make",
    title: "10 Basic Security Mistakes Small Businesses Make (And How to Fix Them)",
    excerpt: "Small organizations are frequently targeted because of basic configuration oversights. Here are the 10 most common pitfalls and practical remediation steps.",
    category: "Security Awareness",
    author: "ZenX Research Team",
    readTime: "6 min read",
    publishedAt: "2024-11-01",
    tags: ["Small Business", "Best Practices", "Defensive Security", "MFA"],
    featured: true,
    content: `
Small and medium-sized organizations often assume they are too small to be targeted by cyber adversaries. In reality, modern automated threat scans search for vulnerable configurations irrespective of company size.

### 1. Reusing Passwords Across Business Accounts
When one service experiences a credential leak, attackers immediately attempt credential stuffing across other services.
*Solution:* Mandate unique passwords using an enterprise password manager and enforce Multi-Factor Authentication (MFA).

### 2. Overlooking Multi-Factor Authentication (MFA)
Password-only accounts are trivial to compromise via phishing or brute-force.
*Solution:* Enforce hardware security keys or authenticator apps across all company email, cloud, and hosting consoles. Avoid SMS-based 2FA where possible.

### 3. Leaving Default Credentials on Routers & Devices
Office routers, printers, and NAS devices frequently run with default administrator credentials.
*Solution:* Change factory passwords immediately on setup and disable external management interfaces.

### 4. Neglecting Software Patching & Updates
Unpatched software represents the lowest hanging fruit for automated exploit kits.
*Solution:* Enable automatic operating system and browser updates. Maintain an inventory of software licenses and dependencies.

### 5. Lack of Tested Backups (The 3-2-1 Rule)
Ransomware attacks can permanently cripple an organization that lacks immutable offline backups.
*Solution:* Implement the 3-2-1 backup strategy: 3 copies of data, across 2 different media types, with 1 copy stored securely offsite or in immutable cloud storage.

### 6. Granting Excessive Administrative Privileges
Staff members running day-to-day tasks with local Administrator accounts allow malware to execute with elevated rights.
*Solution:* Enforce the Principle of Least Privilege (PoLP). Standard user accounts should be used for routine browsing and office work.

### 7. Unsecured Remote Access (Exposed RDP/VNC)
Exposing Remote Desktop Protocol (Port 3389) directly to the public internet is one of the top causes of ransomware intrusions.
*Solution:* Gate all remote administrative access behind a secure VPN with MFA.

### 8. Failure to Review Terminated Employee Access
When team members leave, access to shared drives, SaaS accounts, and email accounts often remains open.
*Solution:* Maintain an offboarding checklist to revoke single sign-on tokens and access credentials immediately.

### 9. Missing Website Security Headers
Many business websites omit basic HTTP security headers that protect visitors against clickjacking and cross-site scripting.
*Solution:* Configure headers like \`Content-Security-Policy\`, \`X-Frame-Options\`, and \`Strict-Transport-Security\`.

### 10. Skipping Employee Security Awareness Training
Human error in clicking phishing lures remains the number one initial access vector.
*Solution:* Conduct regular, non-punitive awareness training on identifying suspicious emails, unexpected attachments, and gift card scams.
    `
  },
  {
    id: "post-02",
    slug: "what-is-penetration-testing-guide",
    title: "What Is Penetration Testing? A Practical Guide for Organizations",
    excerpt: "Understand the difference between vulnerability scanning and penetration testing, when your organization needs a test, and what deliverables to expect.",
    category: "Ethical Hacking",
    author: "ZenX Research Team",
    readTime: "8 min read",
    publishedAt: "2024-10-18",
    tags: ["Penetration Testing", "Security Assessment", "Methodology"],
    featured: true,
    content: `
Penetration testing—frequently referred to as ethical hacking—is an authorized, simulated cyberattack against an organization's computer systems, web applications, or network infrastructure to identify exploitable vulnerabilities before malicious actors do.

### Penetration Testing vs. Vulnerability Scanning

A common misconception is equating an automated vulnerability scan with a penetration test.

- **Vulnerability Scanning:** Automated tools that probe IP addresses or web URLs against a database of known CVE signatures. While fast, they generate high false-positive rates and cannot test complex multi-step business logic flaws.
- **Penetration Testing:** A human-led, methodical assessment where security professionals validate vulnerabilities, chain minor weaknesses together, and simulate real-world attacker techniques within an agreed scope.

### The Penetration Testing Lifecycle

1. **Discovery & Scoping:** Defining target assets, testing boundaries, and exclusion lists.
2. **Rules of Engagement & Legal Authorization:** Ensuring written authorization protects both parties.
3. **Reconnaissance & Threat Modeling:** Understanding how the application or infrastructure is structured.
4. **Active Testing & Exploitation:** Probing for logic flaws, injection points, and permission bypasses.
5. **Remediation & Retesting:** Assisting developers in resolving weaknesses and verifying fixes.

A quality penetration test does not stop at discovering a flaw; it explains the real business risk and provides unambiguous code or configuration fixes.
    `
  },
  {
    id: "post-03",
    slug: "understanding-owasp-top-10",
    title: "Understanding the OWASP Top 10 Web Application Vulnerabilities",
    excerpt: "A plain-English breakdown of the most critical security risks facing web applications today, with architectural insights for developers.",
    category: "Web Security",
    author: "ZenX Research Team",
    readTime: "7 min read",
    publishedAt: "2024-09-30",
    tags: ["OWASP", "Web Security", "AppSec", "Developers"],
    content: `
The Open Web Application Security Project (OWASP) Top 10 is the globally recognized standard awareness document for web application security.

### 1. Broken Access Control (A01)
Access control enforces policy such that users cannot act outside of their intended permissions. Flaws occur when an application fails to check user ownership on the server side (e.g., modifying an ID in an API request \`/api/users/102\` to view another customer's data).

### 2. Cryptographic Failures (A02)
Previously known as Sensitive Data Exposure, this category relates to protecting data in transit and at rest. Common issues include transmitting sensitive data over plain HTTP or utilizing deprecated hashing algorithms like MD5 or SHA-1 for passwords.

### 3. Injection (A03)
Injection flaws, such as SQL Injection (SQLi) and Command Injection, occur when untrusted user input is passed directly to an interpreter without validation or parameterization.

### 4. Insecure Design (A04)
A category focusing on risks related to design and architectural flaws. A bug is an implementation defect; insecure design is missing security controls from the inception of the product.

### 5. Security Misconfiguration (A05)
This occurs when servers, frameworks, or cloud storage buckets are left with default configurations, verbose error stack traces enabled, or unneeded ports and services exposed.
    `
  },
  {
    id: "post-04",
    slug: "why-website-security-headers-matter",
    title: "Why Website Security Headers Matter (And How to Check Yours)",
    excerpt: "HTTP security headers are one of the most effective, low-effort defensive layers available. Learn how each header protects your visitors.",
    category: "Web Security",
    author: "ZenX Research Team",
    readTime: "5 min read",
    publishedAt: "2024-09-12",
    tags: ["Security Headers", "DevSecOps", "HTTP", "Defensive"],
    content: `
HTTP security response headers are directives sent by your web server telling the visitor's browser how to behave when rendering content. Configuring them correctly prevents widespread attacks with minimal overhead.

### Key Security Headers

- **Content-Security-Policy (CSP):** Restricts the sources of scripts, styles, and images that a browser is permitted to execute, dramatically mitigating Cross-Site Scripting (XSS).
- **Strict-Transport-Security (HSTS):** Enforces HTTPS connections and prevents SSL-stripping man-in-the-middle attacks.
- **X-Frame-Options:** Prevents clickjacking by forbidding other domains from embedding your site inside an \`<iframe>\`.
- **X-Content-Type-Options:** Prevents MIME-type sniffing (set to \`nosniff\`).
- **Referrer-Policy:** Controls how much referral information is sent when users click links navigating away from your site.

Testing your website's headers takes just seconds using tools like securityheaders.com or via \`curl -I https://yourdomain.com\`.
    `
  },
  {
    id: "post-05",
    slug: "linux-permissions-explained-simply",
    title: "Linux File Permissions Explained Simply (rwx, chmod, and chown)",
    excerpt: "Demystifying read, write, execute permissions, numeric octal modes, SUID bits, and how improper permissions create privilege escalation risks.",
    category: "Linux",
    author: "ZenX Research Team",
    readTime: "6 min read",
    publishedAt: "2024-08-25",
    tags: ["Linux", "Sysadmin", "Permissions", "Tutorials"],
    content: `
Understanding file permissions in Linux is essential for anyone configuring a server or investigating security posture.

### The Permission Triad: Owner, Group, Others
When running \`ls -la\`, you see permission strings like \`-rwxr-xr--\`:
1. The first character is file type (\`-\` for regular file, \`d\` for directory).
2. Chars 2-4: **Owner** permissions (\`rwx\` = read, write, execute).
3. Chars 5-7: **Group** permissions (\`r-x\` = read, execute, no write).
4. Chars 8-10: **Others** permissions (\`r--\` = read only).

### Numeric Octal Values
- Read (\`r\`) = 4
- Write (\`w\`) = 2
- Execute (\`x\`) = 1

Thus, \`chmod 755\` gives:
- 7 (4+2+1) to Owner
- 5 (4+0+1) to Group
- 5 (4+0+1) to Others

### The Danger of \`chmod 777\`
A frequent mistake made by administrators troubleshooting permission errors is running \`chmod 777 file\`. This grants full read, write, and execute permissions to anyone on the machine, opening massive local privilege escalation vulnerabilities.
    `
  },
  {
    id: "post-06",
    slug: "how-to-secure-your-online-accounts",
    title: "The Ultimate Guide to Securing Your Personal & Business Accounts",
    excerpt: "Practical step-by-step guidance on password hygiene, passkeys, MFA configurations, and recovery protocols to prevent account takeovers.",
    category: "Security Awareness",
    author: "ZenX Research Team",
    readTime: "5 min read",
    publishedAt: "2024-08-05",
    tags: ["Personal Security", "Passkeys", "Privacy", "MFA"],
    content: `
Securing your digital footprint doesn't require complex enterprise tools. Following these baseline principles will protect you from the vast majority of consumer attacks.

### 1. Adopt Passkeys & Hardware MFA
FIDO2 / WebAuthn passkeys use public-key cryptography and are inherently phishing-resistant. For critical accounts (Google, Microsoft, GitHub, Banking), hardware security keys like YubiKeys provide the highest level of assurance.

### 2. Disconnect SMS Verification
SMS numbers can be hijacked via SIM-swap attacks where social engineers trick telecom providers into redirecting your phone number. Switch from SMS verification to an app-based authenticator (such as Aegis, Ente, or 1Password).

### 3. Clean Up Legacy App Authorizations
Periodically review OAuth tokens granted to third-party services on Google, Apple, and GitHub. Revoke access for apps you no longer use.

### 4. Create Dedicated Emergency Recovery Kits
Store offline, printed recovery codes for your primary email and password manager in a secure physical location.
    `
  }
];

export const sampleReportData = {
  metadata: {
    title: "Web Application & API Penetration Testing Report",
    client: "SampleCorp Lab Environment (Controlled Lab)",
    date: "October 2024",
    leadAssessor: "ZenX Security Research Lab",
    version: "1.0 - Sanitized Demonstration",
    disclaimer: "SAMPLE REPORT — CONTROLLED LAB ENVIRONMENT — NOT A CLIENT ENGAGEMENT. Prepared strictly for demonstration purposes."
  },
  executiveSummary: "ZenX Security conducted an authorized penetration test against the SampleCorp controlled lab environment between October 10 and October 14, 2024. The objective was to evaluate the security posture of the customer portal and API backend against modern attack vectors. The assessment identified 1 Critical, 2 High, 2 Medium, and 1 Low severity vulnerability. Crucially, an Insecure Direct Object Reference (IDOR) allowed unauthenticated access to customer order history, and an exposed admin debug endpoint permitted arbitrary server-side command execution in the staging container. Remediation recommendations and code snippets were provided to mitigate all identified risks.",
  riskMetrics: [
    { severity: "Critical", count: 1, color: "#FF5F65" },
    { severity: "High", count: 2, color: "#FF8E3C" },
    { severity: "Medium", count: 2, color: "#F7D038" },
    { severity: "Low", count: 1, color: "#35D49A" },
    { severity: "Informational", count: 2, color: "#929B9E" }
  ],
  findings: [
    {
      id: "VULN-01",
      title: "Remote Code Execution via Exposed Debug Telemetry Endpoint",
      severity: "Critical",
      cvssScore: "9.8 (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H)",
      category: "A05: Security Misconfiguration",
      affectedAsset: "https://lab.samplecorp.local/api/v1/internal/debug",
      description: "An internal diagnostic endpoint left enabled in the production build permitted execution of arbitrary system commands through an unvalidated 'ping_target' parameter without requiring authentication.",
      impact: "Complete compromise of the underlying container host, potential lateral movement to adjacent internal services, and unauthorized access to application secrets.",
      evidence: "POST /api/v1/internal/debug HTTP/1.1\nHost: lab.samplecorp.local\nContent-Type: application/json\n\n{\"ping_target\": \"127.0.0.1; whoami\"}\n\nResponse:\nHTTP/1.1 200 OK\nroot\nuid=0(root) gid=0(root)",
      remediation: "Disable or remove all debug and telemetry endpoints from production deployments. Use strict input validation and avoid calling OS shell functions directly."
    },
    {
      id: "VULN-02",
      title: "Broken Object-Level Authorization (IDOR) in Order Retrieval API",
      severity: "High",
      cvssScore: "8.6 (CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N)",
      category: "A01: Broken Access Control",
      affectedAsset: "https://lab.samplecorp.local/api/v1/orders/{orderId}",
      description: "The order retrieval API failed to verify whether the requesting user owned the requested order object ID, allowing any authenticated user to enumerate and download sensitive billing records of all other customers.",
      impact: "Mass unauthorized disclosure of Personally Identifiable Information (PII) including full names, physical addresses, order items, and partial credit card tokens.",
      evidence: "GET /api/v1/orders/10492 HTTP/1.1\nAuthorization: Bearer <Attacker_Token>\n\nHTTP/1.1 200 OK\n{\"orderId\": 10492, \"customer\": \"victim@example.com\", \"amount\": 420.00, \"address\": \"...\"}",
      remediation: "Implement strict server-side authorization checks verifying that 'session.userId === order.ownerId' prior to returning query results."
    },
    {
      id: "VULN-03",
      title: "Missing Rate Limiting on User Password Reset Flow",
      severity: "Medium",
      cvssScore: "5.3 (CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:N)",
      category: "A07: Identification and Authentication Failures",
      affectedAsset: "https://lab.samplecorp.local/api/v1/auth/forgot-password",
      description: "The password recovery initiation endpoint lacks request throttling and CAPTCHA validation, allowing an attacker to submit thousands of automated requests.",
      impact: "Denial of service on email dispatch infrastructure, user inbox flooding, and user enumeration based on differential response timings.",
      evidence: "500 sequential POST requests to /api/v1/auth/forgot-password were accepted within 3 seconds without HTTP 429 Too Many Requests response.",
      remediation: "Apply IP and account-level rate limiting (e.g., maximum 5 reset requests per hour per account/IP) and implement cloud turnstile / CAPTCHA protections."
    }
  ]
};
