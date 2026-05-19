import React from 'react';
import { Mail, Globe, Download, MapPin } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import userPhoto from '../assets/177549.png';
import resume from '../assets/VISHAL_V_S_FLUTTER_RESUME.pdf';
import TiltedCard from './TiltedCard';

const Sidebar = () => {
  return (
    <aside className="sidebar glass-card">
      <div className="profile-image" style={{ background: 'transparent', overflow: 'visible' }}>
        <TiltedCard
          imageSrc={userPhoto}
          altText="Vishal V S"
          captionText="Vishal V S"
          containerHeight="250px"
          containerWidth="200px"
          imageHeight="250px"
          imageWidth="200px"
          rotateAmplitude={14}
          scaleOnHover={1.05}
          showMobileWarning={false}
          showTooltip={true}
          displayOverlayContent={false}
        />
      </div>

      <div className="profile-info">
        <div className="sidebar-status">
          <span className="status-dot"></span>
          <span>Available for Hire</span>
        </div>
        <h2>Vishal V S</h2>
        <p className="role">Flutter Developer</p>
        <p className="location"><MapPin size={13} /> Trivandrum, India</p>
      </div>

      <div className="social-links">
        <a href="mailto:vishalvichu1122@gmail.com" aria-label="Email"><Mail size={18} /></a>
        <a href="https://github.com/vishalseedor" target="_blank" rel="noreferrer" aria-label="Github"><FaGithub style={{ fontSize: '18px' }} /></a>
        <a href="https://www.linkedin.com/in/vishalvichu1122" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin style={{ fontSize: '18px' }} /></a>
      </div>

      <a href={resume} download="Vishal_V_S_Flutter_Resume.pdf" className="btn-primary">
        <Download size={16} /> Download Resume
      </a>

      <div className="sidebar-footer">
        <p>© 2026 Vishal V S</p>
      </div>
    </aside>
  );
};

export default Sidebar;
