
import React, { useState, useEffect } from 'react';

function App() {
  const [activeTab, setActiveTab] = useState('about');
  const [showProject, setShowProject] = useState(null);
  const [darkMode, setDarkMode] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState('uz');
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // Loading effect
  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  // Dark mode effect
  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? '#0a0a0a' : '#f0f2f5';
    document.body.style.margin = '0';
    document.body.style.padding = '0';
  }, [darkMode]);

  // Translations
  const translations = {
    uz: {
      home: "Bosh sahifa",
      skills: "Ko'nikmalar",
      projects: "Loyihalar",
      experience: "Tajriba",
      about: "Ma'lumot",
      contact: "Aloqa",
      heroTitle: "Full Stack Developer",
      heroText: "Zamonaviy va interaktiv veb-ilovalar yarataman",
      contactMe: "Bog'lanish",
      downloadCV: "CV Yuklash",
      aboutMe: "Men haqimda",
      aboutText: "3+ yillik tajribaga ega Full Stack dasturchiman. React, Node.js va boshqa zamonaviy texnologiyalar bilan ishlayman. Mijozlar talabiga mos, sifatli va tezkor veb-ilovalar yaratish mening asosiy maqsadim.",
      name: "Ismingiz",
      email: "Email",
      message: "Xabar",
      send: "Yuborish",
      viewProject: "Loyihani ko'rish",
      rights: "Barcha huquqlar himoyalangan",
      skillsLevel: "Daraja",
      company: "Kompaniya",
      role: "Lavozim",
      year: "Yil",
      close: "Yopish"
    },
    en: {
      home: "Home",
      skills: "Skills",
      projects: "Projects",
      experience: "Experience",
      about: "About",
      contact: "Contact",
      heroTitle: "Full Stack Developer",
      heroText: "Creating modern and interactive web applications",
      contactMe: "Contact Me",
      downloadCV: "Download CV",
      aboutMe: "About Me",
      aboutText: "I am a Full Stack Developer with 3+ years of experience. I work with React, Node.js and other modern technologies. My main goal is to create high-quality, fast web applications that meet client requirements.",
      name: "Your Name",
      email: "Email",
      message: "Message",
      send: "Send",
      viewProject: "View Project",
      rights: "All rights reserved",
      skillsLevel: "Level",
      company: "Company",
      role: "Position",
      year: "Year",
      close: "Close"
    },
    ru: {
      home: "Главная",
      skills: "Навыки",
      projects: "Проекты",
      experience: "Опыт",
      about: "Обо мне",
      contact: "Контакты",
      heroTitle: "Full Stack Разработчик",
      heroText: "Создаю современные и интерактивные веб-приложения",
      contactMe: "Связаться",
      downloadCV: "Скачать CV",
      aboutMe: "Обо мне",
      aboutText: "Я Full Stack разработчик с 3+ летним опытом. Работаю с React, Node.js и другими современными технологиями. Моя главная цель - создавать качественные, быстрые веб-приложения, соответствующие требованиям клиентов.",
      name: "Ваше имя",
      email: "Email",
      message: "Сообщение",
      send: "Отправить",
      viewProject: "Посмотреть проект",
      rights: "Все права защищены",
      skillsLevel: "Уровень",
      company: "Компания",
      role: "Должность",
      year: "Год",
      close: "Закрыть"
    }
  };

  const t = translations[language];

  const skills = [
    { name: 'React', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'HTML', level: 95 },
    { name: 'Node.js', level: 75 },
    { name: 'TypeScript', level: 70 },
    { name: 'Next.js', level: 65 },
    { name: 'CSS', level: 70 },
    { name: 'Sass', level: 75 }
  ];

  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-stack online do'kon",
      fullDescription: "MongoDB, Express, React va Node.js bilan qurilgan to'liq funksional e-commerce platforma.",
      tech: ['React', 'Node.js', 'MongoDB', 'Express', 'Redux'],
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=600",
      link: "#"
    },
    {
      id: 2,
      title: "Task Manager",
      description: "Vazifalarni boshqarish ilovasi",
      fullDescription: "Real-time task management ilovasi.",
      tech: ['React', 'Redux', 'Firebase', 'Material-UI'],
      image: "https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=600",
      link: "#"
    },
    {
      id: 3,
      title: "Weather App",
      description: "Real-time ob-havo ilovasi",
      fullDescription: "OpenWeatherMap API dan foydalanib yaratilgan ob-havo ilovasi.",
      tech: ['React', 'API', 'CSS', 'Chart.js'],
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=600",
      link: "#"
    },
    {
      id: 4,
      title: "Portfolio Site",
      description: "Shaxsiy portfolio veb-sayt",
      fullDescription: "Responsive va animatsiyalangan portfolio sayt.",
      tech: ['React', 'Framer', 'CSS', 'Context API'],
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600",
      link: "#"
    },
    {
      id: 5,
      title: "Chat Application",
      description: "Real-time chat ilovasi",
      fullDescription: "Socket.io bilan qurilgan real-time chat ilovasi.",
      tech: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
      image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600",
      link: "#"
    },
    {
      id: 6,
      title: "Social Media Dashboard",
      description: "Analytics dashboard",
      fullDescription: "Social media statistikalarini ko'rsatuvchi dashboard.",
      tech: ['React', 'D3.js', 'Node.js', 'PostgreSQL'],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
      link: "#"
    }
  ];

  const experiences = [
    {
      year: "2023 - Present",
      company: "Tech Solutions Inc",
      role: "Senior Frontend Developer",
      description: "React va Next.js da ilovalar yaratish, jamoa boshqarish"
    },
    {
      year: "2021 - 2023",
      company: "Digital Agency",
      role: "Frontend Developer",
      description: "Turli loyihalarda UI komponentlar ishlab chiqish"
    },
    {
      year: "2019 - 2021",
      company: "StartUp",
      role: "Junior Developer",
      description: "Veb-saytlar va interfeyslar yaratish"
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Xabar yuborildi! Tez orada javob beramiz.`);
    setFormData({ name: '', email: '', message: '' });
  };

  // Global styles
  const globalStyles = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      transition: background-color 0.3s ease;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  // Styles
  const styles = {
    loadingScreen: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      background: darkMode ? '#0a0a0a' : '#f0f2f5',
      zIndex: 9999
    },
    loader: {
      width: '80px',
      height: '80px',
      border: '5px solid ' + (darkMode ? '#333' : '#f3f3f3'),
      borderTop: '5px solid #667eea',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite'
    },
    mainContainer: {
      width: '100%',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      backgroundImage: darkMode
        ? 'linear-gradient(rgba(13, 13, 13, 0.9), rgba(0,0,0,0.9)), url("https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600")'
        : 'linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url("https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    },
    contentWrapper: {
      width: '100%',
      padding: '20px',
      paddingTop: '100px',
      display: 'flex',
      margin: '0 auto',    
      flexDirection: 'column',
      alignItems: 'center'
    },
    header: {
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: 'calc(100% - 40px)',
      maxWidth: '1000px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 30px',
      background: darkMode ? 'rgba(10,10,10,0.9)' : 'rgba(255,255,255,0.9)',
      backdropFilter: 'blur(10px)',
      borderRadius: '50px',
      boxShadow: darkMode ? '0 4px 20px rgba(0,0,0,0.5)' : '0 4px 20px rgba(0,0,0,0.1)',
      border: darkMode ? '1px solid rgba(255,255,255,0.1)' : '1px solid rgba(0,0,0,0.1)',
      zIndex: 1000,
      transition: 'all 0.3s ease'
    },
    headerLeft: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
      cursor: 'pointer',
      textDecoration: 'none'
    },
    profileImage: {
      width: '45px',
      height: '45px',
      borderRadius: '50%',
      objectFit: 'cover',
      border: '2px solid #667eea'
    },
    profileName: {
      fontSize: '18px',
      fontWeight: '600',
      color: darkMode ? '#fff' : '#333',
      textDecoration: 'none'
    },
    nav: {
      display: 'flex',
      gap: '10px',
      alignItems: 'center',
      flexWrap: 'wrap'
    },
    navLink: {
      padding: '8px 16px',
      borderRadius: '25px',
      cursor: 'pointer',
      color: darkMode ? '#fff' : '#333',
      fontWeight: '500',
      transition: 'all 0.3s ease',
      textDecoration: 'none',
      fontSize: '14px',
      background: 'transparent',
      border: 'none'
    },
    controlBtn: {
      padding: '8px 12px',
      borderRadius: '25px',
      border: 'none',
      background: darkMode ? '#333' : '#f0f0f0',
      color: darkMode ? '#fff' : '#333',
      cursor: 'pointer',
      fontWeight: '500',
      fontSize: '14px',
      transition: 'all 0.3s ease'
    },
    mobileMenuBtn: {
      display: 'none',
      background: 'none',
      border: 'none',
      fontSize: '24px',
      cursor: 'pointer',
      color: darkMode ? '#fff' : '#333'
    },
    hero: {
      width: '100%',
      display: 'flex',
      maxWidth: "1000px",
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '500px',
      padding: '60px 20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      borderRadius: '30px',
      marginBottom: '40px',
      textAlign: 'center'
    },
    heroContent: {
      maxWidth: '1000px',
      color: 'white'
    },
    heroTitle: {
      fontSize: 'clamp(32px, 5vw, 48px)',
      marginBottom: '20px',
      fontWeight: '700'
    },
    heroText: {
      fontSize: 'clamp(16px, 3vw, 20px)',
      marginBottom: '30px',
      opacity: 0.95
    },
    buttonGroup: {
      display: 'flex',
      gap: '15px',
      justifyContent: 'center',
      flexWrap: 'wrap'
    },
    primaryBtn: {
      padding: '12px 30px',
      fontSize: '16px',
      border: 'none',
      borderRadius: '30px',
      background: 'white',
      color: '#667eea',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
    },
    secondaryBtn: {
      padding: '12px 30px',
      fontSize: '16px',
      border: '2px solid white',
      borderRadius: '30px',
      background: 'transparent',
      color: 'white',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.3s ease'
    },
    tabsContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '10px',
      marginBottom: '30px',
      flexWrap: 'wrap',
      width: '100%'
    },
    tabBtn: {
      padding: '10px 25px',
      fontSize: '15px',
      border: 'none',
      borderRadius: '30px',
      background: darkMode ? 'rgba(40,40,40,0.8)' : 'rgba(255,255,255,0.9)',
      color: darkMode ? '#fff' : '#333',
      cursor: 'pointer',
      fontWeight: '500',
      transition: 'all 0.3s ease',
      backdropFilter: 'blur(10px)'
    },
    activeTab: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white'
    },
    contentCard: {
      width: '100%',
      background: darkMode ? 'rgba(20,20,20,0.8)' : 'rgba(255,255,255,0.95)',
      backdropFilter: 'blur(10px)',
      borderRadius: '30px',
      padding: '40px',
      marginBottom: '40px'
    },
    skillsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '20px',
      width: '100%'
    },
    skillItem: {
      background: darkMode ? '#2a2a2a' : 'white',
      padding: '20px',
      borderRadius: '15px',
      transition: 'transform 0.3s ease'
    },
    skillHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '10px'
    },
    progressBar: {
      width: '100%',
      height: '8px',
      background: darkMode ? '#444' : '#f0f0f0',
      borderRadius: '4px',
      overflow: 'hidden'
    },
    progress: {
      height: '100%',
      background: 'linear-gradient(90deg, #667eea, #764ba2)',
      borderRadius: '4px',
      transition: 'width 1s ease'
    },
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '25px',
      width: '100%'
    },
    projectCard: {
      background: darkMode ? '#2a2a2a' : 'white',
      borderRadius: '15px',
      overflow: 'hidden',
      cursor: 'pointer',
      transition: 'transform 0.3s ease'
    },
    projectImage: {
      width: '100%',
      height: '200px',
      objectFit: 'cover'
    },
    projectInfo: {
      padding: '20px'
    },
    techStack: {
      display: 'flex',
      gap: '8px',
      flexWrap: 'wrap',
      marginTop: '15px'
    },
    techBadge: {
      padding: '4px 10px',
      background: darkMode ? '#444' : '#f0f0f0',
      borderRadius: '15px',
      fontSize: '12px'
    },
    timeline: {
      width: '100%'
    },
    timelineItem: {
      padding: '20px',
      background: darkMode ? '#2a2a2a' : 'white',
      borderRadius: '15px',
      marginBottom: '15px',
      borderLeft: '4px solid #667eea'
    },
    contactForm: {
      maxWidth: '600px',
      margin: '0 auto',
      width: '100%'
    },
    formField: {
      marginBottom: '20px'
    },
    input: {
      width: '100%',
      padding: '15px',
      fontSize: '15px',
      border: darkMode ? '1px solid #444' : '1px solid #ddd',
      borderRadius: '15px',
      background: darkMode ? '#333' : 'white',
      color: darkMode ? '#fff' : '#333'
    },
    textarea: {
      width: '100%',
      padding: '15px',
      fontSize: '15px',
      border: darkMode ? '1px solid #444' : '1px solid #ddd',
      borderRadius: '15px',
      minHeight: '120px',
      background: darkMode ? '#333' : 'white',
      color: darkMode ? '#fff' : '#333',
      resize: 'vertical'
    },
    submitBtn: {
      width: '100%',
      padding: '15px',
      fontSize: '16px',
      border: 'none',
      borderRadius: '15px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.3s ease'
    },
    footer: {
      width: '100%',
      textAlign: 'center',
      padding: '30px',
      background: darkMode ? 'rgba(20,20,20,0.8)' : 'rgba(255,255,255,0.9)',
      backdropFilter: 'blur(10px)',
      borderRadius: '30px'
    },
    socialLinks: {
      display: 'flex',
      justifyContent: 'center',
      gap: '15px',
      marginTop: '20px',
      flexWrap: 'wrap'
    },
    socialIcon: {
      width: '45px',
      height: '45px',
      borderRadius: '50%',
      background: darkMode ? '#333' : '#f0f0f0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'pointer',
      transition: 'transform 0.3s ease',
      overflow: 'hidden'
    },
    modal: {
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100vh',
      background: 'rgba(0,0,0,0.8)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 2000,
      backdropFilter: 'blur(5px)'
    },
    modalContent: {
      maxWidth: '500px',
      width: '90%',
      background: darkMode ? '#2a2a2a' : 'white',
      borderRadius: '20px',
      padding: '30px',
      position: 'relative'
    },
    closeBtn: {
      position: 'absolute',
      top: '15px',
      right: '20px',
      fontSize: '24px',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      color: darkMode ? '#fff' : '#333'
    },
    projectTech: {
      display: 'flex',
      gap: '10px',
      flexWrap: 'wrap',
      marginBottom: '25px'
    },
    techTag: {
      padding: '6px 12px',
      background: darkMode ? '#444' : '#f0f0f0',
      borderRadius: '20px',
      fontSize: '14px'
    }
  };

  // Media queries
  const mediaStyles = `
    @media (max-width: 768px) {
      .desktop-nav {
        display: none !important;
      }
      .mobile-menu-btn {
        display: block !important;
      }
      .mobile-nav-active {
        display: flex !important;
        flex-direction: column;
        position: absolute;
        top: 70px;
        left: 20px;
        right: 20px;
        background: ${darkMode ? '#2a2a2a' : 'white'};
        padding: 20px;
        border-radius: 20px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        z-index: 100;
      }
      .hero-buttons {
        flex-direction: column;
        gap: 10px;
      }
      .hero-buttons button {
        width: 100%;
        margin: 0 !important;
      }
    }
  `;

  if (loading) {
    return (
      <>
        <style>{globalStyles}</style>
        <div style={styles.loadingScreen}>
          <div style={styles.loader}></div>
        </div>
      </>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'skills':
        return (
          <div style={styles.skillsGrid}>
            {skills.map((skill, index) => (
              <div
                key={index}
                style={styles.skillItem}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <div style={styles.skillHeader}>
                  <span style={{ fontWeight: '600' }}>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div style={styles.progressBar}>
                  <div style={{ ...styles.progress, width: `${skill.level}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'projects':
        return (
          <div style={styles.projectsGrid}>
            {projects.map(project => (
              <div
                key={project.id}
                style={styles.projectCard}
                onClick={() => setShowProject(project)}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
              >
                <img src={project.image} alt={project.title} style={styles.projectImage} />
                <div style={styles.projectInfo}>
                  <h3 style={{ marginBottom: '10px', fontSize: '18px' }}>{project.title}</h3>
                  <p style={{ color: darkMode ? '#ccc' : '#666', marginBottom: '10px' }}>{project.description}</p>
                  <div style={styles.techStack}>
                    {project.tech.slice(0, 3).map((t, i) => (
                      <span key={i} style={styles.techBadge}>{t}</span>
                    ))}
                    {project.tech.length > 3 && (
                      <span style={styles.techBadge}>+{project.tech.length - 3}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        );

      case 'experience':
        return (
          <div style={styles.timeline}>
            {experiences.map((exp, index) => (
              <div key={index} style={styles.timelineItem}>
                <small style={{ color: '#667eea', fontWeight: 'bold' }}>{exp.year}</small>
                <h3 style={{ margin: '10px 0 5px' }}>{exp.role}</h3>
                <h4 style={{ color: darkMode ? '#ccc' : '#666', marginBottom: '10px' }}>{exp.company}</h4>
                <p>{exp.description}</p>
              </div>
            ))}
          </div>
        );

      case 'contact':
        return (
          <div style={styles.contactForm}>
            <form onSubmit={handleSubmit}>
              <div style={styles.formField}>
                <input
                  type="text"
                  name="name"
                  placeholder={t.name}
                  value={formData.name}
                  onChange={handleInputChange}
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.formField}>
                <input
                  type="email"
                  name="email"
                  placeholder={t.email}
                  value={formData.email}
                  onChange={handleInputChange}
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.formField}>
                <textarea
                  name="message"
                  placeholder={t.message}
                  value={formData.message}
                  onChange={handleInputChange}
                  style={styles.textarea}
                  required
                />
              </div>
              <button type="submit" style={styles.submitBtn}>
                {t.send}
              </button>
            </form>
          </div>
        );

      default:
        return (
          <div style={{ textAlign: 'center' }}>
            <h2 style={{ fontSize: '28px', marginBottom: '20px' }}>{t.aboutMe}</h2>
            <p style={{ fontSize: '16px', lineHeight: '1.8', color: darkMode ? '#ccc' : '#666' }}>
              {t.aboutText}
            </p>
          </div>
        );
    }
  };

  return (
    <>
      <style>{globalStyles}</style>
      <style>{mediaStyles}</style>

      <div style={styles.mainContainer}>
        <div style={styles.contentWrapper}>
          {/* Header */}
          <header style={styles.header}>
            <a
              href="#home"
              style={styles.headerLeft}
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('about');
                setMenuOpen(false);
              }}
            >
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0cn3Oi3LWIPfZZlxzoa95bI-gRgSm8Gbkzg&s"
                alt="Profile"
                style={styles.profileImage}
              />
              <span style={styles.profileName}>Yorqinbek</span>
            </a>

            {/* Desktop Navigation */}
            <nav className="desktop-nav" style={styles.nav}>
              <button style={styles.navLink} onClick={() => setActiveTab('about')}>{t.home}</button>
              <button style={styles.navLink} onClick={() => setActiveTab('skills')}>{t.skills}</button>
              <button style={styles.navLink} onClick={() => setActiveTab('projects')}>{t.projects}</button>
              <button style={styles.navLink} onClick={() => setActiveTab('experience')}>{t.experience}</button>
              <button style={styles.navLink} onClick={() => setActiveTab('contact')}>{t.contact}</button>

              <select
                style={styles.controlBtn}
                onChange={(e) => setLanguage(e.target.value)}
                value={language}
              >
                <option value="uz">UZ</option>
                <option value="en">EN</option>
                <option value="ru">RU</option>
              </select>

              <button
                style={styles.controlBtn}
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? '🔆' : '🌙'}
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="mobile-menu-btn"
              style={styles.mobileMenuBtn}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? '✕' : '☰'}
            </button>

            {/* Mobile Navigation */}
            {menuOpen && (
              <nav className="mobile-nav-active" style={styles.nav}>
                <button style={styles.navLink} onClick={() => { setActiveTab('about'); setMenuOpen(false); }}>{t.home}</button>
                <button style={styles.navLink} onClick={() => { setActiveTab('skills'); setMenuOpen(false); }}>{t.skills}</button>
                <button style={styles.navLink} onClick={() => { setActiveTab('projects'); setMenuOpen(false); }}>{t.projects}</button>
                <button style={styles.navLink} onClick={() => { setActiveTab('experience'); setMenuOpen(false); }}>{t.experience}</button>
                <button style={styles.navLink} onClick={() => { setActiveTab('contact'); setMenuOpen(false); }}>{t.contact}</button>

                <select
                  style={styles.controlBtn}
                  onChange={(e) => setLanguage(e.target.value)}
                  value={language}
                >
                  <option value="uz">UZ</option>
                  <option value="en">EN</option>
                  <option value="ru">RU</option>
                </select>

                <button
                  style={styles.controlBtn}
                  onClick={() => setDarkMode(!darkMode)}
                >
                  {darkMode ? '🔆' : '🌙'}
                </button>
              </nav>
            )}
          </header>

          {/* Hero Section */}
          <section style={styles.hero}>
            <div style={styles.heroContent}>
              <h1 style={styles.heroTitle}>{t.heroTitle}</h1>
              <p style={styles.heroText}>{t.heroText}</p>
              <div className="hero-buttons" style={styles.buttonGroup}>
                <button style={styles.primaryBtn} onClick={() => setActiveTab('contact')}>
                  {t.contactMe}
                </button>
                <button style={styles.secondaryBtn}>
                  {t.downloadCV}
                </button>
              </div>
            </div>
          </section>

          {/* Tabs */}
          <div style={styles.tabsContainer}>
            {['about', 'skills', 'projects', 'experience', 'contact'].map(tab => (
              <button
                key={tab}
                style={{
                  ...styles.tabBtn,
                  ...(activeTab === tab ? styles.activeTab : {})
                }}
                onClick={() => setActiveTab(tab)}
              >
                {t[tab] || tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Content */}
          <div style={styles.contentCard}>
            {renderContent()}
          </div>

          {/* Footer */}
          <footer style={styles.footer}>
            <p>© 2024 Yorqinbek. {t.rights}.</p>
            <div style={styles.socialLinks}>
              {/* Email */}
              <div
                style={styles.socialIcon}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <a
                  href="mailto:yorqinbek1008@gmail.com"
                  style={{
                    textDecoration: 'none',
                    fontSize: '24px',
                    color: darkMode ? '#fff' : '#333',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  📧
                </a>
              </div>

              {/* Phone */}
              <div
                style={styles.socialIcon}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <a
                  href="tel:+998958871509"
                  style={{
                    textDecoration: 'none',
                    fontSize: '24px',
                    color: darkMode ? '#fff' : '#333',
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  📞
                </a>
              </div>

              {/* GitHub */}
              <div
                style={styles.socialIcon}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                <a
                  href="https://github.com/Yorqinbek187"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%',
                    height: '100%'
                  }}
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" fill={darkMode ? '#fff' : '#333'}>
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.26.82-.58 0-.29-.01-1.05-.015-2.06-3.338.726-4.042-1.61-4.042-1.61-.546-1.39-1.335-1.76-1.335-1.76-1.09-.746.082-.73.082-.73 1.205.085 1.84 1.237 1.84 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.306.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.3-.535-1.52.117-3.16 0 0 1.008-.32 3.3 1.23.96-.267 1.98-.4 3-.405 1.02.005 2.04.138 3 .405 2.29-1.55 3.297-1.23 3.297-1.23.653 1.64.24 2.86.118 3.16.768.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.62-5.476 5.92.43.37.824 1.1.824 2.22 0 1.6-.015 2.89-.015 3.28 0 .32.216.7.83.58C20.565 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                </a>
              </div>
            </div>
          </footer>
        </div>

        {showProject && (
          <div style={styles.modal} onClick={() => setShowProject(null)}>
            <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
              <button style={styles.closeBtn} onClick={() => setShowProject(null)}>×</button>

              <h2 style={{ marginBottom: '20px' }}>{showProject.title}</h2>

              <img
                src={showProject.image}
                alt={showProject.title}
                style={{
                  width: '100%',
                  height: '250px',
                  objectFit: 'cover',
                  borderRadius: '15px',
                  marginBottom: '20px'
                }}
              />

              <p style={{ marginBottom: '20px', lineHeight: '1.8' }}>
                {showProject.fullDescription}
              </p>

              <div style={styles.projectTech}>
                {showProject.tech.map((tech, i) => (
                  <span key={i} style={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>

              <button
                style={styles.submitBtn}
                onClick={() => window.open(showProject.link, "_blank")}
              >
                {t.viewProject}
              </button>
            </div>
          </div>
        )}

      </div>
    </>
  );
}

export default App;