import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import './App.css';

// Project Images
import nerchaImg from './assets/nercha.jpg';
import hellenicImg from './assets/hellenic.jpg';
import nearEstateImg from './assets/NearEstate.jpeg';
import viavitaImg from './assets/viavita.png';
import hourlyStayImg from './assets/HourlyStay.jpg';
import doctorAppImg from './assets/docterapp.jpg';

// Icons for tools
import {
  ArrowRight,
  Database,
  Zap,
  Code2,
  Palette,
  Terminal,
  Mail,
  Phone,
  MapPin,
  Box,
  Plus,
  Minus,
  ExternalLink,
  Send,
  CheckCircle2,
  Clock,
  Smartphone,
  Layers,
  Cpu
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const FAQItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`faq-item glass-card ${isOpen ? 'active' : ''}`} onClick={onClick}>
      <div className="faq-question">
        <p>{question}</p>
        <div className="faq-icon-wrapper">
          {isOpen ? <Minus size={18} /> : <Plus size={18} />}
        </div>
      </div>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="faq-answer-wrapper"
          >
            <div className="faq-answer">
              <p>{answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const App = () => {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    const key = id.replace('contact-', '');
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);
    
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "82c24588-997f-41f2-a425-9bf387808cb5", // Web3forms API Key
          ...formData
        }),
      });
      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
    }
    
    setIsSubmitting(false);
    setTimeout(() => setSubmitStatus(null), 5000);
  };

  const faqs = [
    {
      question: "What is your primary development stack?",
      answer: "I specialize in cross-platform mobile application development using Flutter & Dart. For state management, I rely on GetX and Provider. I also have experience with native Java development and integrating RESTful APIs and Firebase backend services."
    },
    {
      question: "How do you ensure app performance and smooth rendering?",
      answer: "I write clean, optimized Dart code, minimize widget rebuilds, and follow Clean Architecture principles. I profile apps using DevTools to identify frame drops, manage memory usage, and ensure 60fps/120fps animations."
    },
    {
      question: "What is your approach to state management in Flutter?",
      answer: "I choose state management based on project size: GetX is great for rapid development and dependency injection, while Provider is excellent for clean, scalable, and testable architectures."
    },
    {
      question: "How do you handle backend integrations and databases?",
      answer: "I integrate RESTful APIs using packages like Dio or Http, and handle offline storage with lightweight databases like Hive or SQLite. For real-time sync, auth, and cloud functions, I leverage Firebase."
    },
    {
      question: "Can you publish applications to App Store and Google Play?",
      answer: "Yes, I have hands-on experience configuring App Store Connect and Google Play Console, handling signing certificates, provisioning profiles, and setting up CI/CD pipelines for automated deployments."
    }
  ];

  return (
    <div className="app-layout">
      <Helmet>
        <title>Vishal V S | Professional Flutter Developer</title>
        <meta name="description" content="Portfolio of Vishal V S, a results-driven Flutter developer who transforms ambitious UI/UX concepts into smooth, pixel-perfect mobile applications." />
        <meta name="keywords" content="Vishal V S, Flutter Developer, Dart Developer, Mobile App Developer, iOS Developer, Android Developer, Kerala, Trivandrum" />
        <meta name="author" content="Vishal V S" />
        <meta name="robots" content="index, follow" />
        <meta name="theme-color" content="#8b5cf6" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Vishal V S | Flutter Developer Portfolio" />
        <meta property="og:description" content="Explore high-performance, pixel-perfect iOS and Android applications built by Vishal V S." />
        <meta property="og:image" content="/assets/177549.png" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vishal V S | Flutter Developer Portfolio" />
        <meta name="twitter:description" content="Explore high-performance, pixel-perfect iOS and Android applications built by Vishal V S." />
        <meta name="twitter:image" content="/assets/177549.png" />
      </Helmet>

      <Navbar />
      <Sidebar />

      <main className="main-content">
        {/* HERO SECTION */}
        <section id="home" className="hero-section">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="hero-title">
              Crafting <span className="text-gradient">Pixel-Perfect</span> <br />
              Mobile Experiences
            </h1>
            <p className="hero-subtitle">
              I'm Vishal V S, a results-driven Flutter Developer specializing in transforming ambitious UI/UX concepts into smooth, high-performance mobile applications. My passion is bridging the gap between design and engineering to create intuitive, responsive user experiences.
            </p>

            <div className="stats-grid">
              <div className="stat-item">
                <h3>+3</h3>
                <p>YEARS OF EXPERIENCE</p>
              </div>
              <div className="stat-item">
                <h3>+10</h3>
                <p>PROJECTS SHIPPED</p>
              </div>
              <div className="stat-item">
                <h3>+12</h3>
                <p>SKILLS MASTERED</p>
              </div>
            </div>

            <div className="hero-actions">
              <a href="#contact" className="btn-primary-large">Let's Talk</a>
              <a href="#projects" className="btn-secondary">View My Work <ArrowRight size={18} /></a>
            </div>
          </motion.div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="projects-section">
          <h2 className="section-title">Featured <span className="text-gradient">Projects</span></h2>
          <div className="projects-grid">
            {[
              { 
                title: 'Nercha : Worship Application', 
                desc: 'A unified platform to book religious offerings across Hindu temples, Muslim mosques, and Christian churches without physically visiting. Supports real-time booking and scheduling.', 
                img: nerchaImg,
                playstore: 'https://play.google.com/store/apps/details?id=com.nercha.app&hl=en_IN',
                appstore: 'https://apps.apple.com/in/app/nercha/id6757637572'
              },
              { 
                title: 'Hellenic Shipping Service', 
                desc: 'Tracks crew attendance, maintains monthly timesheets, manages and assigns tasks for onboard personnel, and provides a centralized dashboard to improve ship operations efficiency.', 
                img: hellenicImg,
                playstore: 'https://play.google.com/store/apps/details?id=com.yashellenic.app&hl=en_IN',
                appstore: 'https://apps.apple.com/in/app/hellenics/id6760386957'
              },
              { 
                title: 'NearEstate : Exhibitor & Visitor Management', 
                desc: 'A location-based event management system utilizing Google Maps API and indoor positioning to help exhibition visitors navigate to nearby stalls, search exhibitors, and view active offers.', 
                img: nearEstateImg,
                playstore: 'https://play.google.com/store/apps/details?id=com.nearestate.events&hl=en_IN',
                appstore: 'https://apps.apple.com/in/app/near-estate/id6760655554'
              },
              { 
                title: 'Via Vita : Service Marketplace', 
                desc: 'A comprehensive construction and maintenance digital platform connecting clients with skilled, verified workers and licensed professionals, featuring in-app chat, calling, and multi-language support.', 
                img: viavitaImg
              },
              { 
                title: 'Hourly Stay', 
                desc: 'Hotel room reservation application enabling flexible, hourly and full-day bookings for short stays with an intuitive, time-based scheduling interface.', 
                img: hourlyStayImg,
                  playstore: 'https://play.google.com/store/apps/details?id=com.hourlyStay1.hotelbooking&hl=en_IN',
                appstore: 'https://apps.apple.com/in/app/hourlystay/id1441318440'
              },
              { 
                title: 'Doctor Perfect', 
                desc: 'Clinical appointment scheduler that allows patients to book, view, and cancel slots easily, helping doctors manage their schedule and reducing overall patient waiting time.', 
                img: doctorAppImg
              },
            ].map((project, idx) => (
              <motion.div
                key={idx}
                className="project-card glass-card"
                whileHover={{ y: -10 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="project-image">
                  <div className="project-phone-wrapper">
                    <img src={project.img} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                </div>
                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p style={{ fontSize: '0.9rem', marginBottom: '1.25rem', lineHeight: '1.5' }}>{project.desc}</p>
                  
                  {(project.playstore || project.appstore) && (
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                      {project.playstore && (
                        <a href={project.playstore} target="_blank" rel="noreferrer" style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          color: '#22c55e',
                          border: '1px solid rgba(34, 197, 94, 0.3)',
                          backgroundColor: 'rgba(34, 197, 94, 0.05)',
                          padding: '4px 8px',
                          borderRadius: '6px',
                          textDecoration: 'none'
                        }}>
                          Play Store <ExternalLink size={10} />
                        </a>
                      )}
                      {project.appstore && (
                        <a href={project.appstore} target="_blank" rel="noreferrer" style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: '0.75rem',
                          fontWeight: 600,
                          color: '#38bdf8',
                          border: '1px solid rgba(56, 189, 248, 0.3)',
                          backgroundColor: 'rgba(56, 189, 248, 0.05)',
                          padding: '4px 8px',
                          borderRadius: '6px',
                          textDecoration: 'none'
                        }}>
                          App Store <ExternalLink size={10} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* TOOLS SECTION */}
        <section id="tools" className="tools-section">
          <h2 className="section-title">Technical <span className="text-gradient">Skills</span></h2>
          <div className="tools-grid">
            {[
              { name: 'Flutter', desc: 'Cross-Platform Framework', icon: <Smartphone size={28} className="glow-icon" /> },
              { name: 'Dart', desc: 'Core Programming', icon: <Code2 size={28} className="glow-icon" /> },
              { name: 'Java', desc: 'Android Native Code', icon: <Terminal size={28} className="glow-icon" /> },
              { name: 'GetX & Provider', desc: 'State Management', icon: <Box size={28} className="glow-icon" /> },
              { name: 'REST APIs', desc: 'Data Parsing & Integration', icon: <Zap size={28} className="glow-icon" /> },
              { name: 'Firebase', desc: 'Cloud Storage & Authentication', icon: <Database size={28} className="glow-icon" /> },
              { name: 'Clean Architecture', desc: 'Decoupled Code Structure', icon: <Layers size={28} className="glow-icon" /> },
              { name: 'Hive & Razorpay', desc: 'Offline storage & payment gateway', icon: <Palette size={28} className="glow-icon" /> },
              { name: 'Git & GitHub', desc: 'Version Control Systems', icon: <Code2 size={28} className="glow-icon" /> },
              { name: 'Postman', desc: 'API Debugging & Testing', icon: <Zap size={28} className="glow-icon" /> },
              { name: 'Android Studio', desc: 'Mobile Platform IDE', icon: <Cpu size={28} className="glow-icon" /> },
              { name: 'VS Code', desc: 'Source Code Editor', icon: <Terminal size={28} className="glow-icon" /> },
            ].map((tool, idx) => (
              <motion.div
                key={idx}
                className="tool-card glass-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
              >
                <div className="tool-icon">{tool.icon}</div>
                <div className="tool-info">
                  <h3>{tool.name}</h3>
                  <p>{tool.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="experience-section">
          <h2 className="section-title">Professional <span className="text-gradient">Journey</span></h2>
          <div className="experience-list">
            {[
              {
                company: 'Srishti Innovative Private Limited',
                role: 'Flutter Developer',
                desc: 'Build cross-platform mobile apps using Flutter and Dart, ensuring device responsiveness and functionality. Conduct training and mentoring sessions for junior developers covering foundational best practices.',
                date: 'Oct 2023 - Present'
              },
              {
                company: 'Novelx Technologies',
                role: 'Flutter Developer',
                desc: 'Developed and maintained cross-platform mobile applications on both iOS and Android. Collaborated with design and backend teams to align workflows and optimize app speed.',
                date: 'Apr 2023 - Sep 2023'
              },
              {
                company: 'Seedorsoft Private Limited',
                role: 'Flutter Developer Trainee',
                desc: 'Focused on cross-platform application setup with Dart and Flutter. Contributed to responsive UI layouts, state management, and custom REST API integrations.',
                date: 'May 2022 - Feb 2023'
              },
              {
                company: 'Srishti Educational Service Private Limited (Internship)',
                role: 'Flutter Developer Intern',
                desc: 'Built and shipped complete mobile apps translating business rules into scalable code. Mastered RESTful API communication and state management workflows.',
                date: 'July 2021 - Feb 2022'
              },
            ].map((exp, idx) => (
              <motion.div
                key={idx}
                className="exp-card glass-card"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="exp-content">
                  <h3>{exp.company}</h3>
                  <p className="exp-role">{exp.role}</p>
                  <p style={{ fontSize: '0.95rem', lineHeight: '1.6', margin: '0.5rem 0' }}>{exp.desc}</p>
                  <span className="exp-date">{exp.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="faq-section">
          <h2 className="section-title">Frequently Asked <span className="text-gradient">Questions</span></h2>
          <div className="faq-list">
            {faqs.map((faq, idx) => (
              <FAQItem
                key={idx}
                question={faq.question}
                answer={faq.answer}
                isOpen={openFaqIndex === idx}
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
              />
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="contact-section">
          <div className="contact-header">
            <span className="contact-badge"><CheckCircle2 size={14} /> Available for Work</span>
            <h2 className="section-title">Let's Connect &amp; <span className="text-gradient">Collaborate</span></h2>
            <p className="contact-lead">I'm always open to discussing new projects, creative app architectures, or opportunities to join your team.</p>
          </div>

          <div className="contact-container">
            {/* LEFT: Info Panel */}
            <div className="contact-info-panel">
              <div className="contact-info-card glass-card">
                <h3>Get in Touch</h3>
                <p className="contact-info-sub">Feel free to reach out through any of the channels below. I typically respond within 24 hours.</p>

                <div className="contact-details">
                  <a href="mailto:vishalvichu1122@gmail.com" className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <Mail size={18} />
                    </div>
                    <div className="contact-detail-text">
                      <span className="contact-detail-label">Email</span>
                      <span className="contact-detail-value">vishalvichu1122@gmail.com</span>
                    </div>
                    <ExternalLink size={14} className="contact-detail-arrow" />
                  </a>

                  <a href="tel:+918870120688" className="contact-detail-item">
                    <div className="contact-detail-icon">
                      <Phone size={18} />
                    </div>
                    <div className="contact-detail-text">
                      <span className="contact-detail-label">Phone</span>
                      <span className="contact-detail-value">+91 8870120688</span>
                    </div>
                    <ExternalLink size={14} className="contact-detail-arrow" />
                  </a>

                  <div className="contact-detail-item no-link">
                    <div className="contact-detail-icon">
                      <MapPin size={18} />
                    </div>
                    <div className="contact-detail-text">
                      <span className="contact-detail-label">Location</span>
                      <span className="contact-detail-value">Trivandrum, India</span>
                    </div>
                  </div>

                  <div className="contact-detail-item no-link">
                    <div className="contact-detail-icon">
                      <Clock size={18} />
                    </div>
                    <div className="contact-detail-text">
                      <span className="contact-detail-label">Response Time</span>
                      <span className="contact-detail-value">Within 24 hours</span>
                    </div>
                  </div>
                </div>

                <div className="contact-social">
                  <a href="https://github.com/vishalseedor" target="_blank" rel="noreferrer" className="contact-social-btn">
                    <FaGithub style={{ fontSize: '18px' }} /> GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/vishalvichu1122" target="_blank" rel="noreferrer" className="contact-social-btn">
                    <FaLinkedin style={{ fontSize: '18px' }} /> LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT: Form */}
            <form className="contact-form glass-card" onSubmit={handleContactSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="contact-name">Full Name</label>
                  <input id="contact-name" type="text" placeholder="John Doe" required value={formData.name} onChange={handleInputChange} disabled={isSubmitting} />
                </div>
                <div className="form-group">
                  <label htmlFor="contact-email">Email Address</label>
                  <input id="contact-email" type="email" placeholder="john@example.com" required value={formData.email} onChange={handleInputChange} disabled={isSubmitting} />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="contact-subject">Subject</label>
                <input id="contact-subject" type="text" placeholder="Mobile App Development" required value={formData.subject} onChange={handleInputChange} disabled={isSubmitting} />
              </div>
              <div className="form-group">
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" placeholder="Tell me about your app idea or project requirements..." required value={formData.message} onChange={handleInputChange} disabled={isSubmitting}></textarea>
              </div>
              
              {submitStatus === 'success' && <div className="submit-success" style={{ color: '#22c55e', marginBottom: '1rem', fontSize: '0.9rem' }}><CheckCircle2 size={16} style={{ display: 'inline', verticalAlign: 'text-bottom' }}/> Message sent successfully! I'll get back to you soon.</div>}
              {submitStatus === 'error' && <div className="submit-error" style={{ color: '#ef4444', marginBottom: '1rem', fontSize: '0.9rem' }}>Something went wrong. Please try again.</div>}
              
              <button type="submit" className="btn-submit" disabled={isSubmitting}>
                <Send size={18} /> {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </section>

        <footer className="footer" style={{ position: 'relative', zIndex: 10 }}>
          <div className="footer-inner">
            <p className="footer-copy">© 2026 <span className="text-gradient">Vishal V S</span> — Flutter Developer</p>
          </div>
        </footer>
      </main>

    </div>
  );
};

export default App;
