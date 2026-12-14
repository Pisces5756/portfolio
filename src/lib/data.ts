export const nav = [
  { label: 'Home', href: '/' }, { label: 'Projects', href: '/portfolio' },
  { label: 'Certifications', href: '/certifications' }, { label: 'About', href: '/about' }, { label: 'Contact', href: '/contact' },
]
export const email = 'g.mukadam2006@gmail.com'
export const linkedin = 'https://linkedin.com/in/grishma-mukadam-357592382'
type Project = { n:string, name:string, category:string, eyebrow:string, title:string, desc:string, stack:string[], repo?:string }
// Add new projects here. Set repo to show a GitHub link.
export const projects: Project[] = [
 {n:'01',name:'Falcon Strike-AI',category:'Internship Projects',eyebrow:'ADVERSARY EMULATION',title:'Adversary Emulation Console',desc:'Internmo project. Worked on a console that maps a synthetic AWS-style lab, ranks attack paths, simulates MITRE ATT&CK techniques in dry-run mode and produces SOC reports. Added an offline mode and red-team UI theme; closed gaps in the audit log, policy gate and kill-switch authorisation, with compliance tests.',stack:['Python','FastAPI','Next.js','TypeScript'],repo:'https://github.com/Pisces5756/FalconStrike-AI'},
 {n:'02',name:'Blood Bank Management System',category:'Personal Projects',eyebrow:'WEB APPLICATION',title:'Solo project',desc:'Web-based system for donor registration, inventory tracking and request management.',stack:['React']},
 {n:'03',name:'E-Waste Management System',category:'Team Projects',eyebrow:'MOBILE APPLICATION',title:'Team project',desc:'Dual-app system (Admin and Customer) to streamline e-waste collection and disposal requests.',stack:['Flutter','Java','PHP','C']},
]
export const credentials = [
 ['Web Exploit Hunting and Bug Bounty (8 weeks, Nov 2026)','EduSkills Academy','Virtual Internship','bug-bounty.pdf'],
 ['Google Cybersecurity Professional Certificate','Google','Certification'],
 ['Linux Essentials','Cisco','Certification','linux-essentials.pdf'],
 ['Python Essentials','Cisco','Certification'],
 ['Problem Solving (Basic)','HackerRank','Certification'],
 ['Cybersecurity (Cohort 10)','Palo Alto Networks · AICTE EduSkills','Virtual Internship'],
 ['Networking (Cohort 11)','Juniper Networks · AICTE EduSkills','Virtual Internship'],
 ['Network Security Associate (Cohort 12)','Fortinet · AICTE EduSkills','Virtual Internship'],
 ['Java Full Stack Developer (Cohort 14)','AICTE EduSkills','Virtual Internship'],
 ['Android Developer (Cohort 15)','Google · AICTE EduSkills','Virtual Internship','android-developer.pdf'],
 ['Ethical Hacking, English (Cohort 17)','AICTE EduSkills','Virtual Internship','ethical-hacking.pdf'],
]
export const offers = [
 ['Cybersecurity Intern · 1 Nov 2026 – 1 Feb 2027','Internmo','Offer Letter','internmo-offer-letter.pdf'],
 ['Cybersecurity Intern · 25 Oct – 22 Nov 2026','Networkwalks','Offer Letter','networkwalks-offer-letter.pdf'],
]
export const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
