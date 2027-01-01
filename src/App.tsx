import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Award,
  Check,
  Copy,
  FileDown,
  Github,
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
import {
  CERT_NAME_EN,
  PROJECT_EN,
  STACK_GROUP_EN,
  UI_COPY,
  type Lang,
} from './data/i18n';

const MODULE_IDS: ProjectModule[] = ['datos', 'fullstack', 'ia'];

const OVERVIEW_ICON_LIMIT = 4;

const STACK_ALIASES: Record<string, string[]> = {
  'AWS S3': ['Amazon S3', 'AWS S3'],
  'Docker Compose': ['Docker Compose', 'Docker'],
  Supabase: ['Supabase', 'Supabase Edge Functions'],
  'RAG & ChromaDB': ['ChromaDB', 'RAG'],
};

const STACK_EXTRA_PROJECTS: Record<string, string[]> = {
  'Medallion ELT': ['datos-olist'],
  'PL/pgSQL': ['fs-prisma'],
};

const PROJECT_SHORT_LABELS: Record<string, { es: string; en: string }> = {
  'datos-olist': { es: 'Olist AWS', en: 'Olist AWS' },
  'datos-ade': { es: 'Análisis de Datos Univ.', en: 'University Data Analytics' },
  'fs-prisma': { es: 'PRISMA CRM', en: 'PRISMA CRM' },
  'fs-inu': { es: 'INU', en: 'INU' },
  'ia-rag': { es: 'Agente RAG', en: 'RAG Agent' },
  'ia-workshop-aws': { es: 'Workshop AWS', en: 'AWS Workshop' },
};

function getProjectsForTech(
  tech: string,
  projects: ModuleProjectItem[],
  lang: Lang,
): string[] {
  const needles = STACK_ALIASES[tech] ?? [tech];
  const extraIds = STACK_EXTRA_PROJECTS[tech] ?? [];
  const matched = projects.filter(
    (p) =>
      extraIds.includes(p.id) ||
      p.stack.some((s) => needles.some((n) => s.toLowerCase() === n.toLowerCase())),
  );
  return matched.map((p) => PROJECT_SHORT_LABELS[p.id]?.[lang] ?? p.title);
}

function StackChipItem({
  name,
  kicker,
  projectList,
}: {
  name: string;
  kicker: string;
  projectList?: string;
}) {
  const [align, setAlign] = useState<'center' | 'left' | 'right'>('center');

  const updateAlign = (el: HTMLLIElement) => {
    const rect = el.getBoundingClientRect();
    const edgeMargin = 130;
    if (rect.left + rect.width / 2 < edgeMargin) {
      setAlign('left');
    } else if (window.innerWidth - (rect.left + rect.width / 2) < edgeMargin) {
      setAlign('right');
    } else {
      setAlign('center');
    }
  };

  return (
    <li
      className="stack-chip stack-chip--tooltip"
      tabIndex={0}
      onMouseEnter={(e) => updateAlign(e.currentTarget)}
      onFocus={(e) => updateAlign(e.currentTarget)}
    >
      <TechIcon name={name} size={13} />
      <span>{name}</span>
      <span
        className={`stack-tooltip stack-tooltip--${align}`}
        role="tooltip"
      >
        <span className="stack-tooltip__kicker">{kicker}</span>
        {projectList && <span className="stack-tooltip__list">{projectList}</span>}
      </span>
    </li>
  );
}

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('portfolio-lang');
    if (saved === 'en' || saved === 'es') return saved;
  } catch {
    /* ignore storage errors */
  }
  return 'es';
}

function localizeProject(project: ModuleProjectItem, lang: Lang): ModuleProjectItem {
  if (lang !== 'en') return project;
  const tr = PROJECT_EN[project.id];
  if (!tr) return project;
  return {
    ...project,
    context: tr.context ?? project.context,
    title: tr.title ?? project.title,
    status: tr.status ?? project.status,
    firstPlace: tr.firstPlace ?? project.firstPlace,
    summary: tr.summary,
    detailedDescription: tr.detailedDescription,
    challenge: tr.challenge,
    contributions: tr.contributions,
    myRole: tr.myRole,
    metric: tr.metric ?? project.metric,
  };
}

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

export function App() {
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [activeModule, setActiveModule] = useState<ProjectModule>('datos');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [showStickyNav, setShowStickyNav] = useState(false);
  const [activeSection, setActiveSection] = useState('sobre-mi');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  const t = UI_COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('portfolio-lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const navSections = [
    { id: 'sobre-mi', label: t.nav.about },
    { id: 'proyectos', label: t.nav.projects },
    { id: 'certificaciones', label: t.nav.certs },
    { id: 'stack', label: t.nav.stack },
  ];

  const allProjects = [
    ...PROJECTS_BY_MODULE.datos,
    ...PROJECTS_BY_MODULE.fullstack,
    ...PROJECTS_BY_MODULE.ia,
  ];
  const rawSelectedProject = selectedProjectId
    ? allProjects.find((p) => p.id === selectedProjectId) ?? null
    : null;
  const selectedProject = rawSelectedProject
    ? localizeProject(rawSelectedProject, lang)
    : null;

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

  const currentProjects = PROJECTS_BY_MODULE[activeModule].map((p) => localizeProject(p, lang));

  return (
    <>
      <AnimatePresence>
        {showStickyNav && (
          <motion.nav
            className="sticky-nav-wrap"
            aria-label={lang === 'es' ? 'Navegación fija' : 'Sticky navigation'}
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
          >
            <div className="sticky-nav">
              {navSections.map((item) => (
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
                {t.nav.contact}
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showStickyNav && (
          <motion.aside
            className="side-rail"
            aria-label={lang === 'es' ? 'Accesos rápidos' : 'Quick links'}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
          >
            <div
              className="side-rail__lang"
              role="group"
              aria-label={lang === 'es' ? 'Idioma' : 'Language'}
            >
              <button
                type="button"
                className={`side-rail__lang-btn ${
                  lang === 'es' ? 'side-rail__lang-btn--active' : ''
                }`}
                onClick={() => setLang('es')}
                aria-pressed={lang === 'es'}
              >
                ES
              </button>
              <button
                type="button"
                className={`side-rail__lang-btn ${
                  lang === 'en' ? 'side-rail__lang-btn--active' : ''
                }`}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
              target="_blank"
              rel="noreferrer"
              className="side-rail__icon"
              aria-label={t.talkTitle}
              title={t.talkTitle}
            >
              <Mail size={26} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="side-rail__icon"
              aria-label="LinkedIn"
              title="LinkedIn"
            >
              <Linkedin size={26} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="side-rail__icon"
              aria-label="GitHub"
              title="GitHub"
            >
              <Github size={26} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <span className="side-rail__line" aria-hidden="true" />
          </motion.aside>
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

          <p className="hero__greeting">{t.greeting}</p>
          <h1 className="hero__name">{PROFILE.shortName}</h1>
          <p className="hero__roles">
            Data &amp; Cloud Engineer <span className="hero__role-dot" aria-hidden="true">●</span>{' '}
            {t.rolesRight}
          </p>

          <p className="hero__statement">{t.statement}</p>

          <div className="hero__pills">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
              target="_blank"
              rel="noreferrer"
              className="pill-btn pill-btn--navy"
              aria-label={t.talkTitle}
              title={t.talkTitle}
            >
              <Mail size={13} aria-hidden="true" />
              {t.talk}
            </a>
            <button
              type="button"
              className="pill-btn pill-btn--icon"
              onClick={handleCopyEmail}
              aria-label={t.copyEmailTitle}
              title={t.copyEmailTitle}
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
              aria-label={t.downloadPdfAria}
              title={t.downloadPdfAria}
            >
              <FileDown size={15} aria-hidden="true" />
            </a>
            <div
              className="lang-toggle"
              role="group"
              aria-label={lang === 'es' ? 'Idioma' : 'Language'}
            >
              <button
                type="button"
                className={`lang-toggle__btn ${lang === 'es' ? 'lang-toggle__btn--active' : ''}`}
                onClick={() => setLang('es')}
                aria-pressed={lang === 'es'}
              >
                ES
              </button>
              <button
                type="button"
                className={`lang-toggle__btn ${lang === 'en' ? 'lang-toggle__btn--active' : ''}`}
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
            </div>
          </div>

          <nav className="hero__nav" aria-label={lang === 'es' ? 'Secciones' : 'Sections'}>
            <a href="#sobre-mi">{t.nav.about}</a>
            <a href="#proyectos">{t.nav.projects}</a>
            <a href="#certificaciones">{t.nav.certsFull}</a>
            <a href="#stack">{t.nav.stack}</a>
            <a href="#contacto">{t.nav.contact}</a>
          </nav>
        </div>
      </header>

      <main className="container">
        <section id="sobre-mi" className="section about-section" aria-labelledby="sobre-mi-heading">
          <h2 id="sobre-mi-heading" className="section__title about-section__title">
            {t.about.title}
          </h2>

          <div className="about-pyramid">
            <article className="about-block">
              <h3 className="about-block__title about-block__title--bronze">{t.about.pastTitle}</h3>
              <p className="about-block__text">{t.about.pastText}</p>
            </article>

            <article className="about-block">
              <h3 className="about-block__title about-block__title--silver">{t.about.presentTitle}</h3>
              <p className="about-block__text">{t.about.presentText}</p>
            </article>

            <article className="about-block about-block--center">
              <h3 className="about-block__title about-block__title--gold">{t.about.futureTitle}</h3>
              <p className="about-block__text">{t.about.futureText}</p>
            </article>
          </div>
        </section>

        <section id="proyectos" className="section" aria-labelledby="proyectos-heading">
          <div className="section__head">
            <h2 id="proyectos-heading" className="section__title">
              {t.projects.title}
            </h2>

            <div className="module-tabs" role="tablist" aria-label={t.projects.modulesAria}>
              {MODULE_IDS.map((modId, index) => (
                <Fragment key={modId}>
                  {index > 0 && (
                    <span className="module-sep" aria-hidden="true">
                      |
                    </span>
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeModule === modId}
                    className={`module-tab ${activeModule === modId ? 'module-tab--active' : ''}`}
                    onClick={() => setActiveModule(modId)}
                  >
                    {t.projects.modules[modId]}
                  </button>
                </Fragment>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeModule}-${lang}`}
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
                    aria-label={`${t.projects.viewDetail}: ${project.title}`}
                    onClick={() => setSelectedProjectId(project.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProjectId(project.id);
                      }
                    }}
                  >
                    {project.firstPlace && <FirstPlaceMedal title={project.firstPlace} />}

                    <ProjectThumb
                      src={project.image}
                      alt={project.title}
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
                            setSelectedProjectId(project.id);
                          }}
                        >
                          {t.projects.viewDetail}
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-link text-link--muted"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {t.projects.demo}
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
                            {t.projects.github}
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </a>
                        )}
                      </div>

                      <div className="tags" aria-label={t.projects.mainTechAria}>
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

        <section id="recorrido" className="section timeline-section" aria-labelledby="recorrido-heading">
          <h2 id="recorrido-heading" className="section__title">
            {t.timeline.title}
          </h2>

          <ol className="timeline">
            {t.timeline.items.map((item) => (
              <li key={item.title} className="timeline__item">
                <span className="timeline__date">{item.date}</span>
                <div className="timeline__body">
                  <div className="timeline__head">
                    <h3 className="timeline__title">{item.title}</h3>
                    <span className="timeline__tag">{item.tag}</span>
                  </div>
                  <p className="timeline__detail">{item.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="certificaciones" className="section" aria-labelledby="certificaciones-heading">
          <h2 id="certificaciones-heading" className="section__title">
            {t.certs.title}
          </h2>

          <div className="ledger">
            <div className="ledger__row">
              <div className="ledger__badge">
                <img src="./badges/utn.svg" alt="UTN" loading="lazy" />
              </div>
              <div>
                <div className="ledger__name">{t.certs.degree}</div>
                <div className="ledger__issuer">{t.certs.degreeMeta}</div>
              </div>
            </div>

            {CERTIFICATIONS.map((cert) => {
              const displayName =
                lang === 'en' ? CERT_NAME_EN[cert.name] ?? cert.name : cert.name;
              const content = (
                <>
                  <div className={`ledger__badge ${cert.badgeImage ? '' : 'ledger__badge--icon'}`}>
                    {cert.badgeImage ? (
                      <img src={cert.badgeImage} alt={displayName} loading="lazy" />
                    ) : (
                      <Award size={20} strokeWidth={1.7} aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <div className="ledger__name">
                      {displayName}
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
            {t.stack.title}
          </h2>

          <div className="stack-grid">
            {STACK_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="stack-col__title">
                  {lang === 'en' ? STACK_GROUP_EN[group.title] ?? group.title : group.title}
                </h3>
                <ul className="stack-chips">
                  {group.items.map((item) => {
                    const usedProjects = getProjectsForTech(item, allProjects, lang);
                    const hasProjects = usedProjects.length > 0;

                    return (
                      <StackChipItem
                        key={item}
                        name={item}
                        kicker={hasProjects ? t.stack.usedIn : t.stack.generalUse}
                        projectList={hasProjects ? usedProjects.join(' · ') : undefined}
                      />
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <footer id="contacto" className="footer contact-section">
          <h2 className="section__title contact-section__title">{t.contact.title}</h2>

          <div className="about-pyramid">
            {t.contact.pillars.map((pillar) => (
              <article key={pillar.title} className="about-block">
                <h3 className="about-block__title">{pillar.title}</h3>
                <p className="about-block__text">{pillar.text}</p>
              </article>
            ))}
          </div>

          <div className="contact-links">
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}`}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              {t.contact.emailLabel}
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              LinkedIn
            </a>
            <a
              href="./CV-Gonzalo-Acosta.pdf"
              download="CV-Gonzalo-Exequiel-Acosta.pdf"
              className="contact-link"
            >
              {t.contact.pdfLabel}
            </a>
          </div>

          <p className="footer__meta">
            {PROFILE.email} · {PROFILE.phone} · {t.contact.location}
          </p>
        </footer>
      </main>

      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProjectId(null)}
      />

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
            {t.emailCopied}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
