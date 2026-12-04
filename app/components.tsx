import Link from "next/link";

const services = [
  { title: "Patient Services", href: "/service/patient-services", text: "Precise transcription of medical records, ensuring clarity and compliance with HIPAA regulations." },
  { title: "Medical Transcription", href: "/service/medical-transcription", text: "Precise transcription of medical records, ensuring clarity and compliance with HIPAA regulations." },
  { title: "Medical Coding", href: "/service/medical-coding", text: "Accurate assignment of ICD-10, CPT, and HCPCS codes to optimize reimbursement." },
  { title: "Medical Billing", href: "/service/medical-billing", text: "Comprehensive billing solutions from claim submission to payment posting, enhancing revenue collection." },
  { title: "Revenue Cycle Management", href: "/service/revenue-cycle-management", text: "Complete management of the revenue cycle to streamline operations and improve cash flow." },
  { title: "AR Management", href: "/service/ar-management", text: "Effective AR management to reduce outstanding balances and accelerate payment recovery." },
];
const posts = [
  { title: "Tired of Claim Denials? Our Coding Experts Ensure Compliance & Error-Free Coding", href: "/blog/tired-of-claim-denials-ensure-compliance-error-free-coding", date: "March 15, 2025", image: "/uploads/2025/03/Tired-of-Claim-Denials-Our-Coding-Experts-Ensure-Compliance-Error-Free-Coding.png" },
  { title: "The Ultimate Guide to Revenue Cycle Management", href: "/blog/the-ultimate-guide-to-revenue-cycle-management-for-healthcare-providers", date: "April 16, 2025", image: "/uploads/2025/04/The-Ultimate-Guide-to-Revenue-Cycle-Management.png" },
  { title: "International Women’s Day – 8th March: Celebrating Women’s Achievements and Advancing Equality", href: "/blog/international-womens-day-8th-march", date: "March 8, 2025", image: "/uploads/2025/03/International-Womens-Day-8th-March-Celebrating-Womens-Achievements-and-Advancing-Equality.png" },
];

export function Header() {
 return <><div className="topline"><div className="container"><span>Personalized, Better &amp; Reliable!</span><div className="topline-right"><a href="mailto:info@weind.in">✉ &nbsp;info@weind.in</a><a href="tel:+19046383934">☎ &nbsp;(904) 638-3934</a></div></div></div><header className="site-header"><div className="container navrow"><Link href="/" aria-label="WeInd Provider Solutions home"><img className="logo" src="/uploads/2021/10/1_WEIND-PROVIDER.png" alt="WeInd Provider Solutions" /></Link><nav className="navlinks"><Link href="/services">Services</Link><Link href="/about">Profile</Link><Link href="/contact">Contact</Link></nav><Link className="nav-cta" href="/contact">Get In Touch&nbsp; →</Link><details className="menu"><summary aria-label="Open navigation">☰</summary><div className="mobile-nav"><Link href="/services">Services</Link><Link href="/about">Profile</Link><Link href="/contact">Contact</Link><Link href="/team">Team</Link><Link href="/blog">Blog</Link></div></details></div></header></>;
}
export function Footer() {
 return <footer className="footer"><div className="container"><div className="footer-grid"><div><Link href="/"><img className="footer-logo" src="/uploads/2021/10/1_WEIND-PROVIDER.png" alt="WeInd Provider Solutions" /></Link><h3>About Company</h3><p>Our tech-driven solutions help healthcare organizations improve efficiency, reduce costs, and maximize revenue.</p><p><strong>Need Help?</strong><br/><Link href="/contact">Free Consultation</Link></p></div><div><h3>Information</h3><ul><li><Link href="/">Home</Link></li><li><Link href="/about">About</Link></li><li><Link href="/services">Services</Link></li><li><Link href="/blog">Blog</Link></li><li><Link href="/team">Career</Link></li><li><Link href="/contact">Contact</Link></li></ul></div><div><h3>Service</h3><ul>{services.map(s=><li key={s.title}><Link href={s.href}>{s.title}</Link></li>)}</ul></div><div><h3>Contact</h3><p>Phone: <a href="tel:+19046383934">(904) 638-3934</a><br/>Email: <a href="mailto:info@weind.in">info@weind.in</a></p><p>Gurgaon, Haryana, India</p><h3>Link</h3><ul><li><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a></li><li><Link href="/team">Team</Link></li><li><Link href="/privacy-policy">Privacy Policy</Link></li></ul></div></div><div className="footer-bottom">© 2026 WeInd Provider Solutions | All Rights Reserved</div></div></footer>;
}
export function ContactForm({ compact=false, appointment=false }: {compact?: boolean; appointment?: boolean}) {
 return <form className={appointment ? "form-grid" : "plain-form"} action="mailto:info@weind.in" method="get" encType="text/plain">
  <input className="field" name="name" placeholder="Enter Your Name" aria-label="Your name" required />
  <input className="field" name="email" type="email" placeholder="Enter Your Email" aria-label="Your email" required />
  {!appointment && <input className="field" name="phone" type="tel" placeholder="Enter Your Number" aria-label="Phone number" />}
  <input className="field" name="subject" placeholder="Enter Your Subject" aria-label="Subject" required />
  {!appointment && <textarea className="field" name="message" placeholder="Enter Your Message" aria-label="Your message" />}
  <button className="btn" type="submit">Submit</button>
 </form>;
}
export function PageHero({title}: {title:string}) { return <section className="page-hero"><div className="container"><div className="title-small">WeInd Provider Solutions</div><h1>{title}</h1><div className="crumb"><Link href="/">Home</Link> &nbsp;›&nbsp; {title}</div></div></section>; }
export { services, posts };



