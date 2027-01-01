import { Fragment, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Image as ImageIcon,
  Network,
  X,
} from 'lucide-react';
import { FLAGSHIP_PROJECTS, type ModuleProjectItem } from '../data/portfolio';
import { PIPELINE_EN, UI_COPY, type Lang } from '../data/i18n';
import { TechIcon } from './TechIcon';

interface ProjectModalProps {
  project: ModuleProjectItem | null;
  lang: Lang;
  onClose: () => void;
}

export function ProjectModal({ project, lang, onClose }: ProjectModalProps) {
  const [stageIndex, setStageIndex] = useState(0);
  const [mediaView, setMediaView] = useState<'preview' | 'diagram'>('preview');
  const [copied, setCopied] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const t = UI_COPY[lang].modal;

  const flagship = project?.flagshipId
    ? FLAGSHIP_PROJECTS.find((p) => p.id === project.flagshipId) ?? null
    : null;

  const stages = flagship
    ? flagship.pipeline.map((node) => {
        if (lang !== 'en') return node;
        const tr = PIPELINE_EN[node.id];
        if (!tr) return node;
        return {
          ...node,
          stage: tr.stage,
          label: tr.label,
          sublabel: tr.sublabel,
          detail: tr.detail,
        };
      })
    : [];

  const activeStage = stages[stageIndex] ?? stages[0] ?? null;

  useEffect(() => {
    setStageIndex(0);
    setMediaView('preview');
    setCopied(false);
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    setCopied(false);
  }, [stageIndex]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  const handleCopy = async () => {
    if (!activeStage) return;
    try {
      await navigator.clipboard.writeText(activeStage.snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            className="modal"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ type: 'spring', bounce: 0, duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal__head">
              <div>
                <div className="modal__kicker">
                  {project.context} · {project.status}
                  {project.firstPlace ? ` · ${project.firstPlace}` : ''}
                </div>
                <h2 className="modal__title">{project.title}</h2>
              </div>
              <button
                type="button"
                className="modal__close"
                onClick={onClose}
                aria-label={t.closeAria}
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="modal__body">
              <div className="modal__media-wrap">
                {stages.length > 0 && (
                  <div className="modal__view-tabs" role="tablist" aria-label="Media view">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mediaView === 'preview'}
                      className={`modal__view-tab ${
                        mediaView === 'preview' ? 'modal__view-tab--active' : ''
                      }`}
                      onClick={() => setMediaView('preview')}
                    >
                      <ImageIcon size={13} aria-hidden="true" />
                      {t.tabPreview}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={mediaView === 'diagram'}
                      className={`modal__view-tab ${
                        mediaView === 'diagram' ? 'modal__view-tab--active' : ''
                      }`}
                      onClick={() => setMediaView('diagram')}
                    >
                      <Network size={13} aria-hidden="true" />
                      {t.tabDiagram}
                    </button>
                  </div>
                )}

                {mediaView === 'preview' || stages.length === 0 ? (
                  <div className="modal__media">
                    {!imgFailed ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        onError={() => setImgFailed(true)}
                      />
                    ) : (
                      <div className="entry__thumb-placeholder">
                        <ImageIcon
                          size={26}
                          color="var(--gold)"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span className="entry__thumb-hint">
                          public/projects/{project.imageHint}
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="arch-diagram" aria-label={t.archTitle}>
                    <div className="arch-diagram__track">
                      {stages.map((node, index) => (
                        <Fragment key={node.id}>
                          {index > 0 && (
                            <ArrowRight
                              size={16}
                              className="arch-diagram__arrow"
                              aria-hidden="true"
                            />
                          )}
                          <button
                            type="button"
                            className={`arch-node ${
                              index === stageIndex ? 'arch-node--active' : ''
                            }`}
                            onClick={() => setStageIndex(index)}
                          >
                            <span className="arch-node__step">{node.stage}</span>
                            <span className="arch-node__label">{node.label}</span>
                            <span className="arch-node__sub">{node.sublabel}</span>
                          </button>
                        </Fragment>
                      ))}
                    </div>
                    <p className="arch-diagram__hint">{t.diagramHint}</p>
                  </div>
                )}
              </div>

              <div>
                <h3 className="modal__block-title">{t.descriptionTitle}</h3>
                <p className="modal__prose">{project.detailedDescription}</p>
              </div>

              <div>
                <h3 className="modal__block-title">{t.challengeTitle}</h3>
                <p className="modal__prose">{project.challenge}</p>
              </div>

              <div>
                <h3 className="modal__block-title">{t.builtTitle}</h3>
                <ul className="modal__bullets">
                  {project.contributions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {stages.length > 0 && activeStage && (
                <div>
                  <h3 className="modal__block-title">{t.archTitle}</h3>
                  <div className="modal__stages" role="listbox" aria-label={t.stagesAria}>
                    {stages.map((node, index) => (
                      <button
                        key={node.id}
                        type="button"
                        role="option"
                        aria-selected={index === stageIndex}
                        className={`stage-tab ${index === stageIndex ? 'stage-tab--active' : ''}`}
                        onClick={() => setStageIndex(index)}
                      >
                        <span className="stage-tab__step">{node.stage}</span>
                        <span className="stage-tab__label">{node.label}</span>
                      </button>
                    ))}
                  </div>

                  <p className="modal__prose" style={{ marginTop: '0.75rem' }}>
                    {activeStage.detail}
                  </p>

                  <div className="modal__code" style={{ marginTop: '0.75rem' }}>
                    <div className="modal__code-bar">
                      <span>{activeStage.snippetTitle}</span>
                      <button type="button" className="modal__code-copy" onClick={handleCopy}>
                        {copied ? <Check size={11} /> : <Copy size={11} />}
                        {copied ? t.copied : t.copy}
                      </button>
                    </div>
                    <pre className="modal__pre">
                      <code>{activeStage.snippet}</code>
                    </pre>
                  </div>
                </div>
              )}

              <div className="modal__role">
                <h3 className="modal__block-title">{t.roleTitle}</h3>
                <p className="modal__prose" style={{ color: 'var(--navy)' }}>
                  {project.myRole}
                </p>
              </div>

              <div>
                <h3 className="modal__block-title">{t.stackTitle(project.stack.length)}</h3>
                <ul className="stack-chips">
                  {project.stack.map((tech) => (
                    <li key={tech} className="stack-chip">
                      <TechIcon name={tech} size={13} />
                      <span>{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {(project.liveUrl || project.repoUrl || project.presentationUrl) && (
              <div className="modal__foot">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn pill-btn--navy"
                  >
                    {t.liveDemo}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn"
                  >
                    {t.viewCode}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                {project.presentationUrl && (
                  <a
                    href={project.presentationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn"
                  >
                    {t.presentation}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
