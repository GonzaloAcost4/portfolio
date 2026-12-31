import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileDown,
  Github,
  GraduationCap,
  Image as ImageIcon,
  Linkedin,
  Mail,
} from 'lucide-react';
import { FirstPlaceMedal } from './components/FirstPlaceMedal';
import { ProjectModal } from './components/ProjectModal';
import { TechIcon } from './components/TechIcon';
import gonzaloPhoto from './assets/gonzalo.jpg';
import {
  CERTIFICATIONS,
  PROFILE,
  PROJECTS_BY_MODULE,
  STACK_GROUPS,
  type ModuleProjectItem,
  type ProjectModule,
} from './data/portfolio';

const MODULES: { id: ProjectModule; label: string }[] = [
  { id: 'datos', label: 'Datos' },
  { id: 'fullstack', label: 'FullStack' },
  { id: 'ia', label: 'IA' },
];

const OVERVIEW_ICON_LIMIT = 4;

function ProjectThumb({ src, alt, hint }: { src: string; alt: string; hint: string }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="entry__thumb">
      {!failed ? (
        <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <div className="entry__thumb-placeholder">
          <ImageIcon size={20} color="var(--gold)" strokeWidth={1.5} aria-hidden="true" />
          <span className="entry__thumb-hint">public/projects/{hint}</span>
        </div>
      )}
    </div>
  );
}

const NAV_SECTIONS = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'certificaciones', label: 'Certs' },
  { id: 'stack', label: 'Stack' },
];

export function App() {
  const [activeModule, setActiveModule] = useState<ProjectModule>('datos');
  const [selectedProject, setSelectedProject] = useState<ModuleProjectItem | null>(null);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [activeSection, setActiveSection] = useState('sobre-mi');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      /* ignore clipboard error */
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const heroBottom = heroRef.current?.getBoundingClientRect().bottom ?? 0;
      setShowStickyNav(heroBottom <= 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    const ids = ['sobre-mi', 'proyectos', 'certificaciones', 'stack', 'contacto'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentProjects = PROJECTS_BY_MODULE[activeModule];

  return (
    <>
      <AnimatePresence>
        {showStickyNav && (
          <motion.nav
            className="sticky-nav-wrap"
            aria-label="Navegación fija"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
          >
            <div className="sticky-nav">
              {NAV_SECTIONS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`sticky-nav__link ${
                    activeSection === item.id ? 'sticky-nav__link--active' : ''
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contacto"
                className={`sticky-nav__cta ${
                  activeSection === 'contacto' ? 'sticky-nav__cta--active' : ''
                }`}
              >
                Contacto
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <header ref={heroRef} className="hero-band">
        <div className="hero-band__inner">
          <div className="hero__avatar">
            <img
              src={gonzaloPhoto}
              alt={PROFILE.name}
              className="hero__avatar-img"
            />
          </div>

          <p className="hero__greeting">Hola, soy</p>
          <h1 className="hero__name">{PROFILE.shortName}</h1>
          <p className="hero__roles">
            Data &amp; Cloud Engineer <span className="hero__role-dot" aria-hidden="true">●</span> FullStack &amp; IA
          </p>

          <p className="hero__statement">
            Vivo en Resistencia, Chaco, y estoy en 5.º año de Ingeniería en Sistemas en la UTN
            FRRe. Construyo pipelines de datos, aplicaciones web y soluciones con IA pensadas para
            funcionar bien y durar.
          </p>

          <div className="hero__pills">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-btn--navy"
              aria-label="Escribir correo en Gmail"
              title="Escribir correo en Gmail"
            >
              <Mail size={13} aria-hidden="true" />
              Hablemos
            </a>
            <button
              type="button"
              className="pill-btn pill-btn--icon"
              onClick={handleCopyEmail}
              aria-label="Copiar dirección de correo"
              title="Copiar dirección de correo"
            >
              {copiedEmail ? (
                <Check size={14} color="var(--gold)" aria-hidden="true" />
              ) : (
                <Copy size={14} aria-hidden="true" />
              )}
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-btn--icon"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={15} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-btn--icon"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={15} aria-hidden="true" />
            </a>
            <a
              href="./CV-Gonzalo-Acosta.pdf"
              download="CV-Gonzalo-Exequiel-Acosta.pdf"
              className="pill-btn pill-btn--icon"
              aria-label="Descargar CV en PDF"
              title="Descargar CV (PDF)"
            >
              <FileDown size={15} aria-hidden="true" />
            </a>
          </div>

          <nav className="hero__nav" aria-label="Secciones">
            <a href="#sobre-mi">Sobre mí</a>
            <a href="#proyectos">Proyectos</a>
            <a href="#certificaciones">Certificaciones</a>
            <a href="#stack">Stack</a>
            <a href="#contacto">Contacto</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <section id="sobre-mi" className="section about-section" aria-labelledby="sobre-mi-heading">
          <h2 id="sobre-mi-heading" className="section__title about-section__title">
            Sobre mí
          </h2>

          <div className="about-pyramid">
            <article className="about-block">
              <h3 className="about-block__title">Pasado</h3>
              <p className="about-block__text">
                Empecé Ingeniería en Sistemas en la UTN FRRe queriendo entender cómo funcionan las
                cosas por dentro: bases de datos, servidores y código útil. Esa curiosidad me llevó
                a enfocarme en datos e infraestructura.
              </p>
            </article>

            <article className="about-block">
              <h3 className="about-block__title">Presente</h3>
              <p className="about-block__text">
                Curso 5.º año y cuento con certificaciones en AWS Cloud y AI. Combino desarrollo
                con Python, SQL, AWS y Next.js con la misma constancia que aplico fuera de la
                pantalla: entrenar, medir avances y mejorar de a poco.
              </p>
            </article>

            <article className="about-block about-block--center">
              <h3 className="about-block__title">Futuro</h3>
              <p className="about-block__text">
                Quiero integrarme a un equipo donde pueda trabajar en proyectos reales de Data y
                Cloud, aprender de gente con más recorrido y construir sistemas claros, mantenibles
                y que aporten valor.
              </p>
            </article>
          </div>
        </section>

        <section id="proyectos" className="section" aria-labelledby="proyectos-heading">
          <div className="section__head">
            <h2 id="proyectos-heading" className="section__title">
              Proyectos
            </h2>

            <div className="module-tabs" role="tablist" aria-label="Módulos de proyectos">
              {MODULES.map((mod, index) => (
                <Fragment key={mod.id}>
                  {index > 0 && (
                    <span className="module-sep" aria-hidden="true">
                      |
                    </span>
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeModule === mod.id}
                    className={`module-tab ${activeModule === mod.id ? 'module-tab--active' : ''}`}
                    onClick={() => setActiveModule(mod.id)}
                  >
                    {mod.label}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              className="entry-list"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -3 }}
              transition={{ duration: 0.16 }}
            >
              {currentProjects.map((project) => {
                const visibleStack = project.stack.slice(0, OVERVIEW_ICON_LIMIT);
                const hiddenCount = project.stack.length - visibleStack.length;

                return (
                  <article
                    key={project.id}
                    className={`entry ${project.firstPlace ? 'entry--award' : ''}`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Ver detalle de ${project.title}`}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                  >
                    {project.firstPlace && <FirstPlaceMedal title={project.firstPlace} />}

                    <ProjectThumb
                      src={project.image}
                      alt={`Vista de ${project.title}`}
                      hint={project.imageHint}
                    />

                    <div>
                      <div className="entry__context">{project.context}</div>
                      <div className="entry__title-row">
                        <h3 className="entry__title">{project.title}</h3>
                        <span className="entry__note">{project.status}</span>
                      </div>

                      <p className="entry__desc">{project.summary}</p>
                      {project.metric && <p className="entry__metric">{project.metric}</p>}

                      <div className="entry__links">
                        <button
                          type="button"
                          className="text-link"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                        >
                          Ver detalle
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-link text-link--muted"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Demo
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}

                        {project.repoUrl && (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-link text-link--muted"
                            onClick={(e) => e.stopPropagation()}
                          >
                            GitHub
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <div className="tags" aria-label="Tecnologías principales">
                        {visibleStack.map((tech) => (
                          <span key={tech} className="tag">
                            <TechIcon name={tech} size={12} />
                            <span>{tech}</span>
                          </span>
                        ))}
                        {hiddenCount > 0 && (
                          <span className="tag tag--more">+{hiddenCount}</span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </section>

        <section id="certificaciones" className="section" aria-labelledby="certificaciones-heading">
          <h2 id="certificaciones-heading" className="section__title">
            Certificaciones y formación
          </h2>

          <div className="ledger">
            <div className="ledger__row">
              <div className="ledger__badge ledger__badge--icon" aria-hidden="true">
                <GraduationCap size={20} strokeWidth={1.7} />
              </div>
              <div>
                <div className="ledger__name">Ingeniería en Sistemas de Información</div>
                <div className="ledger__issuer">UTN FRRe · 5.º año · 2020 — Act.</div>
              </div>
            </div>

            {CERTIFICATIONS.map((cert) => {
              const content = (
                <>
                  <div className={`ledger__badge ${cert.badgeImage ? '' : 'ledger__badge--icon'}`}>
                    {cert.badgeImage ? (
                      <img src={cert.badgeImage} alt={`Badge de ${cert.name}`} loading="lazy" />
                    ) : (
                      <Award size={20} strokeWidth={1.7} aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <div className="ledger__name">
                      {cert.name}
                      {cert.credentialUrl && (
                        <ArrowUpRight size={13} className="ledger__arrow" aria-hidden="true" />
                      )}
                    </div>
                    <div className="ledger__issuer">
                      {cert.issuer} · {cert.code}
                    </div>
                  </div>
                </>
              );

              return cert.credentialUrl ? (
                <a
                  key={cert.name}
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ledger__row ledger__row--link"
                >
                  {content}
                </a>
              ) : (
                <div key={cert.name} className="ledger__row">
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        <section id="stack" className="section" aria-labelledby="stack-heading">
          <h2 id="stack-heading" className="section__title">
            Stack
          </h2>

          <div className="stack-grid">
            {STACK_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="stack-col__title">{group.title}</h3>
                <ul className="stack-chips">
                  {group.items.map((item) => (
                    <li key={item} className="stack-chip">
                      <TechIcon name={item} size={13} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <footer id="contacto" className="footer">
          <div className="footer__contact">
            <span className="footer__note">
              {PROFILE.phone} · Resistencia, Chaco
            </span>

            <div className="entry__links" style={{ marginTop: 0 }}>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
                target="_blank"
                rel="noreferrer"
                className="text-link"
              >
                {PROFILE.email}
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-link text-link--muted"
              >
                LinkedIn
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="text-link text-link--muted"
              >
                GitHub
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>
        </footer>
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <AnimatePresence>
        {copiedEmail && (
          <motion.div
            className="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18 }}
          >
            <Check size={14} aria-hidden="true" />
            Correo copiado
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
