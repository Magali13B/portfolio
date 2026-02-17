import React, { useState, useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { Mail, Github, Linkedin, ExternalLink, ChevronRight, ArrowRight, Sparkles, Code2, Database, Globe, Server } from 'lucide-react';
import './Portfolio.css'
import magali from '../assets/img/magali.png'

interface MousePosition {
  x: number;
  y: number;
}

interface Project {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  stats: {
    team: string;
    duration: string;
    methodology: string;
  };
}

interface Experience {
  period: string;
  role: string;
  company: string;
  location: string;
  type: string;
  description: string;
  tags: string[];
}

interface SkillGroup {
  category: string;
  icon: React.ReactNode;
  items: string[];
  color: string;
}

interface WithDelay extends CSSProperties {
  '--delay'?: string;
  '--card-delay'?: string;
  '--tag-delay'?: string;
  '--pill-delay'?: string;
  '--char-delay'?: string;
  '--word-delay'?: string;
  '--card-index'?: number;
  '--icon-color'?: string;
  '--dot-color'?: string;
  '--digit-index'?: number;
  '--word-index'?: number;
  '--item-index'?: number;
}

const Portfolio = () => {
  const [mousePosition, setMousePosition] = useState<MousePosition>({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [activeProject, setActiveProject] = useState<number | null>(null);
  const heroTitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearTimeout(timer);
    };
  }, []);

  // Effet de texte qui suit la souris
  useEffect(() => {
    if (!heroTitleRef.current) return;

    const letters = heroTitleRef.current.querySelectorAll<HTMLSpanElement>('.letter');
    
    letters.forEach((letter) => {
      const rect = letter.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const distanceX = mousePosition.x - centerX;
      const distanceY = mousePosition.y - centerY;
      const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
      
      const maxDistance = 200;
      const influence = Math.max(0, 1 - distance / maxDistance);
      
      const moveX = distance !== 0 ? (distanceX / distance) * influence * 20 : 0;
      const moveY = distance !== 0 ? (distanceY / distance) * influence * 20 : 0;
      
      letter.style.transform = `translate(${moveX}px, ${moveY}px) scale(${1 + influence * 0.3})`;
    });
  }, [mousePosition]);

  const projects: Project[] = [
    {
      id: 1,
      title: "School Management System",
      subtitle: "Digitalisation & Gestion Financière",
      description: "Réalisation d’une application web de gestion scolaire permettant d’administrer les inscriptions des élèves, le suivi des paiements entrants et sortants, ainsi que la gestion transparente des écolages. Le projet visait à digitaliser le processus de gestion d’un établissement pour gagner en efficacité et en fiabilité.",
      tech: ["Angular", "Symfony", "MariaDB"],
      stats: { 
        team: "2 collaborateurs", 
        duration: "1 mois", 
        methodology: "Scrum" 
      }
    },
    {
        id: 2,
        title: "Christian Community Platform",
        subtitle: "Foi, Connexion & Engagement",
        description: "Développement d’une plateforme communautaire chrétienne favorisant l’interconnexion entre fidèles, églises et organisations. La solution permet le partage d’enseignements, de prières et d’événements, tout en intégrant un suivi personnalisé de la progression spirituelle et un espace sécurisé de dons en ligne.",
        tech: ["React", "Node.js", "Express.js", "MongoDB"],
        stats: { 
            team: "2 collaborateurs", 
            duration: "2 mois", 
            methodology: "Scrum" 
  }
    },
    {
        id: 3,
        title: "AuraCall",
        subtitle: "Voyance Interactive & IA",
        description: "Conception et développement from scratch d’une application mobile de voyance interactive permettant aux utilisateurs d’échanger avec un avatar virtuel et de recevoir des prédictions personnalisées. L’application intègre un chatbot IA, un parcours utilisateur gamifié et un système de monétisation par abonnement.",
        tech: ["React Native", "TypeScript", "Node.js", "Express.js", "MongoDB", "OpenAI", "RevenueCat"],
        stats: { 
            team: "1 collaborateurs", 
            duration: "1 mois", 
            methodology: "Scrum" 
        }
    },
  ];

  const experiences: Experience[] = [
    {
        period: "Octobre 2025 – Présent",
        role: "Développeur React Native / iOS",
        company: "La Bonne Allure",
        location: "France",
        type: "CDI",
        description: "Conception et développement de l’application mobile de La Bonne Allure à partir de la plateforme web existante. Implémentation des fonctionnalités clés (réservation, suivi, parcours utilisateur), intégration API, optimisation des performances et maintenance évolutive.",
        tags: ["React Native", "Firebase", "Google API", "Xcode", "Git"],
    },
    {
        period: "Janvier 2024 – Octobre 2025",
        role: "Développeur Fullstack",
        company: "WipWork Sarl",
        location: "Madagascar",
        type: "CDI",
        description: "Développement et maintenance de la plateforme web et mobile WipWork, dédiée à la mise en relation entre candidats et entreprises. Implémentation de nouvelles fonctionnalités, code review, gestion CI/CD, optimisation des performances et collaboration en méthodologie Agile.",
        tags: ["React", "React Native", "Node.js", "Express.js", "MongoDB", "Git", "CI/CD"],
    },
    {
        period: "Juillet 2023 – Septembre 2023",
        role: "Apprentie Architecte Web",
        company: "Talent Bridge Outsourcing",
        location: "Madagascar",
        type: "Alternance",
        description: "Maintenance et évolution d’une application web de gestion des appels entrants et sortants. Développement de nouvelles fonctionnalités, optimisation des performances, tests unitaires et fonctionnels, support technique et participation aux rituels Agile.",
        tags: ["WordPress", "PHP", "MariaDB", "Agile"],
    },
   {
        period: "Septembre 2022 – Avril 2023",
        role: "Stagiaire Développeur",
        company: "Star SA MADAGASCAR",
        location: "Madagascar",
        type: "Stage",
        description: "Développement d’applications web internes : plateforme de jeu pour la Coupe du Monde, système dynamique de KPI avec Power BI et application événementielle 'Roue de la Fortune'. Conception frontend/backend, gestion base de données, intégration temps réel, tests et collaboration en équipe agile.",
        tags: ["PHP", "Jelix", "MySQL", "Angular", "Power BI", "Git", "CI/CD"],
    },


  ];

 const skills: SkillGroup[] = [
  { 
    category: "Langages", 
    icon: <Code2 size={28} />,
    items: [
      "PHP",
      "Java",
      "C++",
      "C#",
      "Python",
      "JavaScript",
      "HTML5",
      "CSS3"
    ],
    color: "#53161D"
  },
  { 
    category: "Frameworks & Technologies", 
    icon: <Server size={28} />,
    items: [
      "Symfony",
      "CodeIgniter",
      "Jelix",
      "Spring",
      "Spring Boot",
      "Angular",
      "React.js",
      "React Native",
      "Node.js",
      ".NET",
      "Unity"
    ],
    color: "#8B2635"
  },
  { 
    category: "Bases de données", 
    icon: <Database size={28} />,
    items: [
      "MySQL",
      "Oracle",
      "Microsoft SQL Server",
      "PostgreSQL",
      "NoSQL"
    ],
    color: "#A03445"
  },
  { 
    category: "DevOps & Outils", 
    icon: <Globe size={28} />,
    items: [
      "Git",
      "Docker",
      "CI/CD",
      "Power BI",
      "Moodle",
      "Microsoft Teams",
      "Canva",
      "OpenAI API"
    ],
    color: "#B54255"
  }
];


  const splitText = (text: string): React.ReactNode[] => {
    return text.split('').map((char, index) => (
      <span key={index} className="letter" style={{ '--char-index': index } as React.CSSProperties}>
        {char === ' ' ? '\u00A0' : char}
      </span>
    ));
  };

  return (
    <div className="portfolio-spectacular">
      {/* Navigation */}
      <nav className={`nav-spectacular ${isLoaded ? 'nav-visible' : ''}`}>
        <div className="nav-content">
          <div className="nav-logo">
            <div className="logo-circle-animated">
              <div className="circle-inner"></div>
            </div>
            <div className="logo-text">
              <span className="logo-name">Magali Aline</span>
              <span className="logo-tagline">Fullstack Developer</span>
            </div>
          </div>
          
          <div className="nav-links">
            {['Accueil', 'Projets', 'Expérience', 'Expertise', 'Contact'].map((item, idx) => (
              <a 
                key={item}
                href={`#${item.toLowerCase().replace('é','e').replace('è','e')}`}
                className="nav-link"
                style={{ '--delay': `${idx * 0.1}s` } as WithDelay}
              >
                <span className="link-text">{item}</span>
                <span className="link-underline"></span>
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-cta">
            <span className="cta-text">Collaborons</span>
            <Sparkles className="cta-icon" size={16} />
          </a>
        </div>
      </nav>

      {/* Hero Section avec animations spectaculaires */}
      <section 
        id="accueil" 
        className={`hero-spectacular ${isLoaded ? 'hero-visible' : ''}`}
      >
        <div className="hero-content">
          {/* Photo et Nom */}
          <div className="hero-identity">
            <div className="profile-photo">
              <img 
                src={magali} 
                alt="magali" 
                className="photo-img"
              />
              <div className="photo-ring ring-1"></div>
              <div className="photo-ring ring-2"></div>
              <div className="photo-ring ring-3"></div>
            </div>
            <h2 className="hero-name">
              <span className="name-first">Magali ALine</span>
              <span className="name-last">RAKOTONANDRASANA</span>
            </h2>
          </div>

          <div className="hero-badge">
            <Sparkles size={14} />
            <span className="badge-text">Développeuse Fullstack</span>
          </div>

          <h1 className="hero-title" ref={heroTitleRef}>
            <div className="title-line">
              {splitText('Créatrice')}
            </div>
            <div className="title-line">
              {splitText("d'expériences")}
            </div>
            <div className="title-line title-gradient">
              {splitText('digitales')}
            </div>
          </h1>

          <p className="hero-description">
            <span className="description-word" style={{ '--word-delay': '0s' } as WithDelay}>Architecte</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.05s' } as WithDelay}>d'applications</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.1s' } as WithDelay}>web</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.15s' } as WithDelay}>sophistiquées</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.2s' } as WithDelay}>où</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.25s' } as WithDelay}>design</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.3s' } as WithDelay}>élégant</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.35s' } as WithDelay}>et</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.4s' } as WithDelay}>performance</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.45s' } as WithDelay}>technique</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.5s' } as WithDelay}>se</span>{' '}
            <span className="description-word" style={{ '--word-delay': '0.55s' } as WithDelay}>rencontrent.</span>
          </p>

          <div className="hero-actions">
            <a href="#projets" className="btn-primary">
              <span className="btn-text">Découvrir mon travail</span>
              <ChevronRight className="btn-icon" size={20} />
            </a>
            <a href="#contact" className="btn-secondary">
              <span className="btn-text">Prendre contact</span>
              <ArrowRight className="btn-icon" size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Section Projets */}
      <section id="projets" className="projects-section">
        <div className="section-header">
          <div className="section-badge">
            <div className="badge-dot"></div>
            <span>Portfolio Sélectionné</span>
          </div>
          <h2 className="section-title">
            <span className="title-word" style={{ '--word-index': 0 } as WithDelay}>Projets</span>{' '}
            <span className="title-word" style={{ '--word-index': 1 } as WithDelay}>qui</span>{' '}
            <span className="title-word" style={{ '--word-index': 2 } as WithDelay}>redéfinissent</span>
            <br />
            <span className="title-word" style={{ '--word-index': 3 } as WithDelay}>l'excellence</span>{' '}
            <span className="title-word title-accent" style={{ '--word-index': 4 } as WithDelay}>digitale</span>
          </h2>
        </div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <div 
              key={project.id}
              className={`project-card ${activeProject === project.id ? 'active' : ''}`}
              style={{ '--card-index': idx } as WithDelay}
              onMouseEnter={() => setActiveProject(project.id)}
              onMouseLeave={() => setActiveProject(null)}
            >
              <div className="project-number">0{idx + 1}</div>
              
              <div className="project-header">
                <h3 className="project-title">
                  {project.title.split('').map((char, i) => (
                    <span key={i} className="title-char" style={{ '--char-delay': `${i * 0.03}s` } as WithDelay}>
                      {char}
                    </span>
                  ))}
                </h3>
                <span className="project-subtitle">{project.subtitle}</span>
              </div>

              <p className="project-description">{project.description}</p>

              <div className="project-stats">
                <div className="stat">
                  <span className="stat-value">{project.stats.team}</span>
                </div>
                <div className="stat">
                  <span className="stat-value">{project.stats.duration}</span>
                </div>
              </div>

              <div className="project-tech">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-pill" style={{ '--pill-delay': `${i * 0.05}s` } as WithDelay}>
                    {tech}
                  </span>
                ))}
              </div>

              <a href="#" className="project-link">
                <span className="link-text">Explorer le projet</span>
                <ExternalLink className="link-icon" size={18} />
              </a>

              <div className="card-glow"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Section Expériences Professionnelles */}
      <section id="experience" className="experience-section">
        <div className="section-header">
          <div className="section-badge">
            <div className="badge-dot"></div>
            <span>Parcours Professionnel</span>
          </div>
          <h2 className="section-title">
            <span className="title-word" style={{ '--word-index': 0 } as WithDelay}>Expériences</span>{' '}
            <span className="title-word title-accent" style={{ '--word-index': 1 } as WithDelay}>qui façonnent</span>
            <br />
            <span className="title-word" style={{ '--word-index': 2 } as WithDelay}>l'excellence</span>
          </h2>
        </div>

        <div className="timeline">
          <div className="timeline-line">
            <div className="timeline-line-fill"></div>
          </div>

          {experiences.map((exp, idx) => (
            <div
              key={idx}
              className={`timeline-item ${idx % 2 === 0 ? 'timeline-left' : 'timeline-right'}`}
              style={{ '--item-index': idx } as WithDelay}
            >
              <div className="timeline-card">
                <div className="exp-header">
                  <div className="exp-period">
                    <span className="period-text">{exp.period}</span>
                    <span className={`exp-type ${exp.type === 'Freelance' ? 'type-freelance' : 'type-cdi'}`}>
                      {exp.type}
                    </span>
                  </div>
                  <div className="exp-location">📍 {exp.location}</div>
                </div>

                <h3 className="exp-role">
                  {exp.role.split('').map((char, i) => (
                    <span
                      key={i}
                      className="role-char"
                      style={{ '--char-delay': `${idx * 0.1 + i * 0.02}s` } as WithDelay}
                    >
                      {char === ' ' ? '\u00A0' : char}
                    </span>
                  ))}
                </h3>

                <div className="exp-company">
                  <span className="company-dash">—</span>
                  <span className="company-name">{exp.company}</span>
                </div>

                <p className="exp-description">{exp.description}</p>

                <div className="exp-tags">
                  {exp.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="exp-tag"
                      style={{ '--tag-delay': `${idx * 0.1 + i * 0.05}s` } as WithDelay}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section Compétences */}
      <section id="expertise" className="skills-section">
        <div className="section-header">
          <div className="section-badge">
            <div className="badge-dot"></div>
            <span>Stack Technologique</span>
          </div>
          <h2 className="section-title">
            <span className="title-word" style={{ '--word-index': 0 } as WithDelay}>Maîtrise</span>{' '}
            <span className="title-word title-accent" style={{ '--word-index': 1 } as WithDelay}>complète</span>
            <br />
            <span className="title-word" style={{ '--word-index': 2 } as WithDelay}>du</span>{' '}
            <span className="title-word" style={{ '--word-index': 3 } as WithDelay}>développement</span>{' '}
            <span className="title-word" style={{ '--word-index': 4 } as WithDelay}>moderne</span>
          </h2>
        </div>

        <div className="skills-grid">
          {skills.map((skillGroup, idx) => (
            <div 
              key={idx}
              className="skill-card"
              style={{ '--card-delay': `${idx * 0.1}s` } as WithDelay}
            >
              <div className="skill-icon" style={{ '--icon-color': skillGroup.color } as WithDelay}>
                {skillGroup.icon}
              </div>

              <h3 className="skill-category">
                {skillGroup.category.split('').map((char, i) => (
                  <span key={i} className="category-char" style={{ '--char-delay': `${i * 0.02}s` } as WithDelay}>
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </h3>

              <div className="skill-list">
                {skillGroup.items.map((skill, i) => (
                  <div 
                    key={i}
                    className="skill-tag"
                    style={{ '--tag-delay': `${i * 0.05}s` } as WithDelay}
                  >
                    <span className="skill-dot" style={{ '--dot-color': skillGroup.color } as WithDelay}></span>
                    <span className="skill-name">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

     {/* Section Contact */}
    <section id="contact" className="contact-section">
    <div className="contact-content">
        <div className="section-badge">
        <div className="badge-dot"></div>
        <span>Prenons Contact</span>
        </div>

        <h2 className="section-title">
        <span className="title-word" style={{ '--word-index': 0 } as WithDelay}>Créons</span>{' '}
        <span className="title-word" style={{ '--word-index': 1 } as WithDelay}>ensemble</span>{' '}
        <span className="title-word" style={{ '--word-index': 2 } as WithDelay}>votre</span>
        <br />
        <span className="title-word title-accent" style={{ '--word-index': 3 } as WithDelay}>prochain</span>{' '}
        <span className="title-word title-accent" style={{ '--word-index': 4 } as WithDelay}>chef-d'œuvre</span>
        </h2>

        <p className="contact-description">
        Un projet ambitieux en tête ? Discutons de la façon dont 
        je peux transformer votre vision en une réalité digitale 
        exceptionnelle qui dépasse toutes les attentes.
        </p>

        <div className="contact-methods">
        <a href="mailto:magalialine954@gmail.com" className="contact-item">
            <div className="contact-icon">
            <Mail size={24} />
            </div>
            <div className="contact-details">
            <span className="contact-label">Email</span>
            <span className="contact-value">magalialine954@gmail.com</span>
            </div>
            <ExternalLink className="contact-arrow" size={20} />
        </a>

        <a href="https://github.com/Magali13B" target="_blank" rel="noopener noreferrer" className="contact-item">
            <div className="contact-icon">
            <Github size={24} />
            </div>
            <div className="contact-details">
            <span className="contact-label">GitHub</span>
            <span className="contact-value">@Magali13B</span>
            </div>
            <ExternalLink className="contact-arrow" size={20} />
        </a>

        <a href="https://www.linkedin.com/in/magali-aline-rakotonandrasana-12aa6a243" target="_blank" rel="noopener noreferrer" className="contact-item">
            <div className="contact-icon">
            <Linkedin size={24} />
            </div>
            <div className="contact-details">
            <span className="contact-label">LinkedIn</span>
            <span className="contact-value">Magali Aline</span>
            </div>
            <ExternalLink className="contact-arrow" size={20} />
        </a>
        </div>

        <a href="mailto:magalialine954@gmail.com" className="btn-primary btn-large">
        <span className="btn-text">Envoyer un message</span>
        <ArrowRight className="btn-icon" size={20} />
        </a>
    </div>
    </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-left">
            <div className="footer-logo">
              <div className="logo-circle-footer"></div>
              <span>Développeuse Fullstack</span>
            </div>
            <p className="footer-tagline">
              Créatrice d'expériences digitales exceptionnelles
            </p>
          </div>

          <div className="footer-right">
            <div className="footer-links">
              <a href="#accueil">Accueil</a>
              <a href="#projets">Projets</a>
              <a href="#experience">Expérience</a>
              <a href="#expertise">Expertise</a>
              <a href="#contact">Contact</a>
            </div>
            <p className="footer-copyright">
              © 2026 • Conçu et développé avec passion
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;