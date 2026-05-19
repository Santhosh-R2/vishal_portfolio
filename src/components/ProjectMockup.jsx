import React from 'react';
import { 
  Heart, 
  MapPin, 
  Anchor, 
  Users, 
  Calendar, 
  Clock, 
  CheckSquare, 
  UserCheck, 
  PieChart, 
  Sliders, 
  Hotel, 
  DollarSign, 
  Search, 
  Star, 
  Activity, 
  Stethoscope,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

const ProjectMockup = ({ projectType }) => {
  // Render status bar for all mockups
  const renderStatusBar = () => (
    <div className="mockup-status-bar" style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px 16px',
      fontSize: '10px',
      color: '#888',
      borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
      fontFamily: 'Inter, sans-serif'
    }}>
      <span>12:30 PM</span>
      <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
        <div style={{ width: '10px', height: '6px', border: '1px solid #888', borderRadius: '1px', position: 'relative' }}>
          <div style={{ width: '7px', height: '4px', backgroundColor: '#888', margin: '0.5px' }} />
        </div>
        <span>5G</span>
      </div>
    </div>
  );

  // Render bottom bar for all mockups
  const renderBottomBar = (color) => (
    <div className="mockup-bottom-bar" style={{
      display: 'flex',
      justifyContent: 'space-around',
      alignItems: 'center',
      padding: '10px 0',
      borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      backgroundColor: 'rgba(10, 10, 10, 0.8)',
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0
    }}>
      <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: color }} />
      <div style={{ width: '16px', height: '4px', borderRadius: '2px', backgroundColor: 'rgba(255,255,255,0.2)' }} />
      <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)' }} />
    </div>
  );

  switch (projectType) {
    case 'nercha':
      return (
        <div className="mockup-screen nercha-theme" style={{
          backgroundColor: '#0f0c1b',
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          color: '#fff',
          fontFamily: 'Outfit, sans-serif',
          overflow: 'hidden'
        }}>
          {renderStatusBar()}
          
          {/* Header */}
          <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '10px', color: '#d97706', fontWeight: 600, letterSpacing: '1px' }}>FAITH & DEVOTION</span>
              <h4 style={{ margin: 0, fontSize: '18px', fontWeight: 700, color: '#f59e0b' }}>Nercha</h4>
            </div>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'rgba(245, 158, 11, 0.1)', display: 'flex', alignItems: 'center', justify: 'center' }}>
              <Heart size={14} color="#f59e0b" fill="#f59e0b" style={{ margin: 'auto' }} />
            </div>
          </div>

          {/* Search/Filter Tabs */}
          <div style={{ padding: '0 16px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px' }}>
              <span style={{ padding: '4px 10px', borderRadius: '12px', backgroundColor: '#f59e0b', color: '#000', fontSize: '10px', fontWeight: 600 }}>All Places</span>
              <span style={{ padding: '4px 10px', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.05)', color: '#aaa', fontSize: '10px' }}>Temples</span>
              <span style={{ padding: '4px 10px', borderRadius: '12px', backgroundColor: 'rgba(255,255,255,0.05)', color: '#aaa', fontSize: '10px' }}>Churches</span>
            </div>
          </div>

          {/* Booking Items list */}
          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'hidden', flex: 1, marginBottom: '45px' }}>
            
            {/* Card 1 */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(245, 158, 11, 0.2)',
              borderRadius: '12px',
              padding: '12px',
              display: 'flex',
              gap: '10px',
              alignItems: 'center'
            }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(217, 119, 6, 0.15)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <span style={{ fontSize: '16px' }}>🛕</span>
              </div>
              <div style={{ flex: 1 }}>
                <h5 style={{ margin: 0, fontSize: '12px', fontWeight: 600, color: '#f59e0b' }}>Sabari Temple Offering</h5>
                <span style={{ fontSize: '9px', color: '#a3a3a3', display: 'flex', alignItems: 'center', gap: '2px', marginTop: '2px' }}>
                  <MapPin size={8} /> Pathanamthitta, Kerala
                </span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#f59e0b', display: 'block' }}>₹250</span>
                <span style={{ fontSize: '8px', color: '#22c55e', backgroundColor: 'rgba(34, 197, 94, 0.1)', padding: '2px 4px', borderRadius: '4px' }}>Open</span>
              </div>
            </div>

            {/* Card 2 */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '12px',
              padding: '12px',
              display: 'flex',
              gap: '10px',
              alignItems: 'center'
            }}>
              <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'rgba(139, 92, 246, 0.15)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <span style={{ fontSize: '16px' }}>⛪</span>
              </div>
              <div style={{ flex: 1 }}>
                <h5 style={{ margin: 0, fontSize: '12px', fontWeight: 600, color: '#fff' }}>St. Mary's Holy Mass</h5>
                <span style={{ fontSize: '9px', color: '#a3a3a3', display: 'flex', alignItems: 'center', gap: '2px', marginTop: '2px' }}>
                  <MapPin size={8} /> Trivandrum, India
                </span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '11px', fontWeight: 700, color: '#fff', display: 'block' }}>₹500</span>
                <span style={{ fontSize: '8px', color: '#22c55e', backgroundColor: 'rgba(34, 197, 94, 0.1)', padding: '2px 4px', borderRadius: '4px' }}>Booked</span>
              </div>
            </div>

            {/* Quick action button */}
            <div style={{
              marginTop: '5px',
              padding: '10px',
              borderRadius: '8px',
              backgroundColor: '#f59e0b',
              color: '#000',
              fontWeight: 700,
              fontSize: '11px',
              textAlign: 'center',
              boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
            }}>
              Book Unified Offering
            </div>
          </div>
          {renderBottomBar('#f59e0b')}
        </div>
      );

    case 'hellnic':
      return (
        <div className="mockup-screen hellnic-theme" style={{
          backgroundColor: '#0a1128',
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          color: '#fff',
          fontFamily: 'Inter, sans-serif',
          overflow: 'hidden'
        }}>
          {renderStatusBar()}
          
          {/* Header */}
          <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Anchor size={16} color="#38bdf8" />
              <h4 style={{ margin: 0, fontSize: '13px', fontWeight: 700, letterSpacing: '0.5px' }}>HELLNIC CREW</h4>
            </div>
            <span style={{ fontSize: '8px', color: '#38bdf8', border: '1px solid #38bdf8', padding: '2px 6px', borderRadius: '10px', fontWeight: 600 }}>SHIP ACTIVE</span>
          </div>

          {/* Quick Metrics */}
          <div style={{ padding: '12px 16px 6px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ fontSize: '8px', color: '#94a3b8', display: 'block' }}>CREW ON DUTY</span>
              <span style={{ fontSize: '16px', fontWeight: 700, color: '#38bdf8' }}>18 <span style={{ fontSize: '10px', color: '#64748b' }}>/24</span></span>
            </div>
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', padding: '10px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ fontSize: '8px', color: '#94a3b8', display: 'block' }}>DAILY TIMESHEET</span>
              <span style={{ fontSize: '16px', fontWeight: 700, color: '#10b981' }}>92%</span>
            </div>
          </div>

          {/* Crew Tasks Tracker */}
          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'hidden', flex: 1, marginBottom: '45px' }}>
            <span style={{ fontSize: '9px', fontWeight: 600, color: '#64748b', letterSpacing: '0.5px', marginTop: '6px' }}>ONBOARD TASKS</span>
            
            {/* Task Item 1 */}
            <div style={{ backgroundColor: 'rgba(56, 189, 248, 0.08)', borderLeft: '3px solid #38bdf8', padding: '8px 10px', borderRadius: '0 6px 6px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h5 style={{ margin: 0, fontSize: '10px', fontWeight: 600 }}>Deck 3 Main Engine Check</h5>
                <span style={{ fontSize: '8px', color: '#94a3b8' }}>Assignee: Cpt. Anderson</span>
              </div>
              <CheckSquare size={12} color="#38bdf8" />
            </div>

            {/* Task Item 2 */}
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.02)', borderLeft: '3px solid #64748b', padding: '8px 10px', borderRadius: '0 6px 6px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h5 style={{ margin: 0, fontSize: '10px', fontWeight: 600 }}>Fuel Supply Level Logging</h5>
                <span style={{ fontSize: '8px', color: '#94a3b8' }}>Assignee: Eng. Thomas</span>
              </div>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#eab308' }} />
            </div>

            {/* Task Item 3 */}
            <div style={{ backgroundColor: 'rgba(16, 185, 129, 0.08)', borderLeft: '3px solid #10b981', padding: '8px 10px', borderRadius: '0 6px 6px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h5 style={{ margin: 0, fontSize: '10px', fontWeight: 600, textDecoration: 'line-through', color: '#64748b' }}>Anchor System Maintenance</h5>
                <span style={{ fontSize: '8px', color: '#64748b' }}>Completed by Officer V.S.</span>
              </div>
              <span style={{ fontSize: '8px', color: '#10b981', fontWeight: 600 }}>DONE</span>
            </div>
          </div>
          {renderBottomBar('#38bdf8')}
        </div>
      );

    case 'seedor':
      return (
        <div className="mockup-screen seedor-theme" style={{
          backgroundColor: '#0d0d1e',
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          color: '#fff',
          fontFamily: 'Outfit, sans-serif',
          overflow: 'hidden'
        }}>
          {renderStatusBar()}
          
          {/* Header */}
          <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '22px', height: '22px', borderRadius: '6px', backgroundColor: '#a855f7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: '11px', fontWeight: 800 }}>S</span>
              </div>
              <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#a855f7' }}>Seedor Employee</h4>
            </div>
            <UserCheck size={16} color="#a855f7" />
          </div>

          {/* HR Banner */}
          <div style={{ padding: '0 16px 12px' }}>
            <div style={{
              background: 'linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)',
              borderRadius: '12px',
              padding: '14px',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <span style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '1px', opacity: 0.8, display: 'block' }}>PORTAL OVERVIEW</span>
              <h3 style={{ margin: '4px 0 8px', fontSize: '15px', fontWeight: 700 }}>ERP & CRM Suite</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '9px', backgroundColor: 'rgba(255,255,255,0.2)', padding: '2px 6px', borderRadius: '4px' }}>Active Session</span>
                <span style={{ fontSize: '11px', fontWeight: 600 }}>v1.4.2</span>
              </div>
            </div>
          </div>

          {/* Modules Grid */}
          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '8px', overflowY: 'hidden', flex: 1, marginBottom: '45px' }}>
            <span style={{ fontSize: '9px', fontWeight: 600, color: '#737373', letterSpacing: '0.5px' }}>QUICK MODULES</span>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
              {/* Seedor People */}
              <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(168, 85, 247, 0.2)', padding: '10px', borderRadius: '10px' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '4px', backgroundColor: 'rgba(168, 85, 247, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '8px' }}>
                  <Users size={10} color="#a855f7" />
                </div>
                <h6 style={{ margin: 0, fontSize: '11px', fontWeight: 600 }}>Seedor People</h6>
                <span style={{ fontSize: '8px', color: '#737373' }}>Leaves, Pay & Attendance</span>
              </div>

              {/* Seedor Affinity */}
              <div style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(236, 72, 153, 0.2)', padding: '10px', borderRadius: '10px' }}>
                <div style={{ width: '20px', height: '20px', borderRadius: '4px', backgroundColor: 'rgba(236, 72, 153, 0.1)', display: 'flex', justifyContent: 'center', alignItems: 'center', marginBottom: '8px' }}>
                  <PieChart size={10} color="#ec4899" />
                </div>
                <h6 style={{ margin: 0, fontSize: '11px', fontWeight: 600 }}>Seedor Affinity</h6>
                <span style={{ fontSize: '8px', color: '#737373' }}>CRM, Leads & Sales</span>
              </div>
            </div>

            {/* Attendance quick punch in */}
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.02)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '10px',
              padding: '10px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '4px'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={12} color="#10b981" />
                <div>
                  <h6 style={{ margin: 0, fontSize: '10px', fontWeight: 600 }}>Punched In</h6>
                  <span style={{ fontSize: '7px', color: '#737373' }}>Today: 09:15 AM</span>
                </div>
              </div>
              <span style={{ fontSize: '8px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: '#10b981', padding: '2px 6px', borderRadius: '4px', fontWeight: 600 }}>ON TIME</span>
            </div>
          </div>
          {renderBottomBar('#a855f7')}
        </div>
      );

    case 'hourly':
      return (
        <div className="mockup-screen hourly-theme" style={{
          backgroundColor: '#0f0b08',
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          color: '#fff',
          fontFamily: 'Outfit, sans-serif',
          overflow: 'hidden'
        }}>
          {renderStatusBar()}
          
          {/* Header */}
          <div style={{ padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <span style={{ fontSize: '8px', color: '#ea580c', fontWeight: 600, letterSpacing: '0.5px' }}>FLEXIBLE BOOKING</span>
              <h4 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#f97316' }}>Hourly Stay</h4>
            </div>
            <Hotel size={16} color="#f97316" />
          </div>

          {/* Booking Options Tabs */}
          <div style={{ padding: '0 16px 12px' }}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '8px', padding: '3px', display: 'flex' }}>
              <div style={{ flex: 1, backgroundColor: '#f97316', color: '#000', borderRadius: '6px', padding: '6px', fontSize: '9px', fontWeight: 700, textAlign: 'center' }}>
                Hourly Room
              </div>
              <div style={{ flex: 1, color: '#aaa', padding: '6px', fontSize: '9px', textAlign: 'center' }}>
                Full Day Stay
              </div>
            </div>
          </div>

          {/* Room Listings */}
          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'hidden', flex: 1, marginBottom: '45px' }}>
            
            {/* Hotel card */}
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.05)',
              borderRadius: '12px',
              overflow: 'hidden'
            }}>
              {/* Fake Hotel Image/Cover */}
              <div style={{ height: '70px', background: 'linear-gradient(135deg, #f97316 0%, #b45309 100%)', position: 'relative', padding: '8px' }}>
                <span style={{ position: 'absolute', bottom: '8px', left: '8px', fontSize: '10px', fontWeight: 700, textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}>The Grand Regency</span>
                <span style={{ position: 'absolute', top: '8px', right: '8px', backgroundColor: 'rgba(0,0,0,0.6)', padding: '2px 6px', borderRadius: '8px', fontSize: '8px', display: 'flex', alignItems: 'center', gap: '2px' }}>
                  <Star size={6} color="#f59e0b" fill="#f59e0b" /> 4.8
                </span>
              </div>
              
              <div style={{ padding: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '8px', color: '#737373', display: 'block' }}>FLEXIBLE HOUR PACKAGES</span>
                  <span style={{ fontSize: '11px', fontWeight: 600, color: '#f97316' }}>3 Hours / 6 Hours</span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '8px', color: '#737373', display: 'block' }}>FROM</span>
                  <span style={{ fontSize: '12px', fontWeight: 700, color: '#fff' }}>₹799 <span style={{ fontSize: '8px', fontWeight: 400 }}>/hr</span></span>
                </div>
              </div>
            </div>

            {/* Quick selection slider mock */}
            <div style={{
              backgroundColor: 'rgba(249, 115, 22, 0.05)',
              border: '1px dashed rgba(249, 115, 22, 0.3)',
              borderRadius: '8px',
              padding: '8px 12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <span style={{ fontSize: '9px', color: '#f97316' }}>Select Time Slot: 3 hrs</span>
              <ChevronRight size={12} color="#f97316" />
            </div>
          </div>
          {renderBottomBar('#f97316')}
        </div>
      );

    case 'doctor':
      return (
        <div className="mockup-screen doctor-theme" style={{
          backgroundColor: '#071013',
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          color: '#fff',
          fontFamily: 'Inter, sans-serif',
          overflow: 'hidden'
        }}>
          {renderStatusBar()}
          
          {/* Header */}
          <div style={{ padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Stethoscope size={16} color="#06b6d4" />
              <h4 style={{ margin: 0, fontSize: '13px', fontWeight: 700, color: '#06b6d4' }}>Doctor Perfect</h4>
            </div>
            <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
          </div>

          {/* Search bar mock */}
          <div style={{ padding: '0 16px 12px' }}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', padding: '6px 10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Search size={10} color="#64748b" />
              <span style={{ fontSize: '9px', color: '#64748b' }}>Search doctor or specialty...</span>
            </div>
          </div>

          {/* Doctor Info card */}
          <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: '10px', overflowY: 'hidden', flex: 1, marginBottom: '45px' }}>
            
            <div style={{
              backgroundColor: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(6, 182, 212, 0.2)',
              borderRadius: '12px',
              padding: '12px'
            }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
                {/* Doctor Avatar */}
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#083344', border: '1px solid #06b6d4', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px' }}>👨‍⚕️</span>
                </div>
                <div>
                  <h5 style={{ margin: 0, fontSize: '11px', fontWeight: 700 }}>Dr. Santhosh Kumar</h5>
                  <span style={{ fontSize: '8px', color: '#06b6d4' }}>Cardiologist • 8 yrs Exp</span>
                </div>
              </div>

              {/* Time Slots grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px', marginBottom: '8px' }}>
                <span style={{ border: '1px solid rgba(255,255,255,0.05)', padding: '4px', borderRadius: '4px', fontSize: '8px', textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.02)' }}>09:00 AM</span>
                <span style={{ border: '1px solid #06b6d4', padding: '4px', borderRadius: '4px', fontSize: '8px', textAlign: 'center', backgroundColor: 'rgba(6, 182, 212, 0.1)', color: '#06b6d4', fontWeight: 600 }}>10:30 AM</span>
                <span style={{ border: '1px solid rgba(255,255,255,0.05)', padding: '4px', borderRadius: '4px', fontSize: '8px', textAlign: 'center', backgroundColor: 'rgba(255,255,255,0.02)' }}>02:00 PM</span>
              </div>

              {/* CTA button */}
              <div style={{
                backgroundColor: '#06b6d4',
                color: '#000',
                padding: '6px',
                borderRadius: '6px',
                fontSize: '9px',
                fontWeight: 700,
                textAlign: 'center',
                boxShadow: '0 4px 10px rgba(6, 182, 212, 0.2)'
              }}>
                Confirm Appointment
              </div>
            </div>

            {/* Quick status bar */}
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.05)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              borderRadius: '8px',
              padding: '6px 10px',
              display: 'flex',
              alignItems: 'center',
              gap: '6px'
            }}>
              <ShieldCheck size={12} color="#10b981" />
              <span style={{ fontSize: '8px', color: '#10b981' }}>Appointment confirmed. Check-in in 2h.</span>
            </div>
          </div>
          {renderBottomBar('#06b6d4')}
        </div>
      );

    default:
      return null;
  }
};

export default ProjectMockup;
