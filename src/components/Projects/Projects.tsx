import { useState, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import './Projects.css';
import { projects, type Project } from '../../data/projects';
import { Github, ExternalLink, ChevronDown, ChevronUp, Clock } from 'lucide-react';

type ClickStep = 0 | 1 | 2;

interface ProjectCardProps {
  project: Project;
  isExpanded: boolean;
  clickStep: ClickStep;
  onToggle: () => void;
  setClickStep: (step: ClickStep) => void;
}

const INITIAL_VISIBLE = 6;
const MIN_COLLAPSED_PROJECTS = 4;

const ProjectCard = ({
  project,
  isExpanded,
  clickStep,
  onToggle,
  setClickStep
}: ProjectCardProps) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.split('-')[0];

  const [svgError, setSvgError] = useState(false);
  const [pngError, setPngError] = useState(false);

  const title = project.title[currentLang] || project.title['pt'];
  const category = project.category[currentLang] || project.category['pt'];

  if (project.comingSoon) {
    return (
      <div className="project-card coming-soon">
        <div className="coming-soon-content">
          <div className="coming-soon-icon">
            <Clock size={32} />
          </div>
          <span className="coming-soon-text">{title}</span>
          <span className="coming-soon-sub">{t('projects.coming_soon')}</span>
        </div>
      </div>
    );
  }

  const hasSvg = Boolean(project.image) && !svgError;
  // Fluxo antigo: 1º clique troca SVG pelo print (PNG), 2º clique abre o resumo.
  const showPng = Boolean(project.hasPngStep && clickStep >= 1 && !pngError);

  const handleCardClick = () => {
    if (project.hasPngStep && !isExpanded) {
      if (clickStep === 0) {
        setClickStep(1);
      } else {
        setClickStep(2);
        onToggle();
      }
    } else {
      onToggle();
    }
  };

  return (
    <article className={`project-card ${isExpanded ? 'expanded' : ''}`}>
      {/* Fundo do card: SVG, print (PNG por tema) ou fallback gerado */}
      <div className="project-card-bg">
        {showPng ? (
          <div className="project-bg-png-wrapper">
            {/* As duas variantes ficam no DOM; o CSS mostra só a do tema atual */}
            {project.imageDark && (
              <img
                src={project.imageDark}
                alt=""
                className="project-bg-image project-bg-png project-bg-png-dark"
                loading="lazy"
                decoding="async"
                onError={() => setPngError(true)}
              />
            )}
            {project.imageLight && (
              <img
                src={project.imageLight}
                alt=""
                className="project-bg-image project-bg-png project-bg-png-light"
                loading="lazy"
                decoding="async"
                onError={() => setPngError(true)}
              />
            )}
          </div>
        ) : hasSvg ? (
          <img
            src={project.image}
            alt=""
            className="project-bg-image"
            loading="lazy"
            decoding="async"
            onError={() => setSvgError(true)}
          />
        ) : (
          <div className="project-bg-fallback" aria-hidden="true">
            <span className="project-bg-fallback-title">{title}</span>
          </div>
        )}
        <div className="project-bg-overlay"></div>
      </div>

      {/* Botões sobrepostos no topo */}
      <div className="project-overlay-buttons">
        {project.githubUrl && project.githubUrl !== '#' && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('projects.view_code')}
            title={t('projects.view_code')}
            className="overlay-btn github-btn"
          >
            <Github size={20} />
          </a>
        )}

        {project.caseStudyUrl && project.caseStudyUrl !== '#' && (
          <a
            href={project.caseStudyUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('projects.view_site')}
            title={t('projects.view_site')}
            className="overlay-btn link-btn"
          >
            <ExternalLink size={18} />
          </a>
        )}
      </div>

      {/* Gatilho de clique do card */}
      <button
        type="button"
        className="project-card-trigger"
        onClick={handleCardClick}
        aria-expanded={isExpanded}
        aria-controls={`project-details-${project.id}`}
        aria-label={`${t('projects.view_details')}: ${title}`}
      />

      {/* Conteúdo inferior - categoria, título e seta */}
      <div className="project-card-footer">
        <div className="project-card-footer-info">
          <span className="project-category-badge">{category}</span>
          <span className="project-card-title">{title}</span>
        </div>
        <div className="expand-indicator" aria-hidden="true">
          <ChevronDown size={22} />
        </div>
      </div>

      {/* Resumo expandido */}
      {isExpanded && (
        <div
          id={`project-details-${project.id}`}
          className="project-expanded-content"
        >
          <div className="project-details-inner">
            <div className="project-expanded-header">
              <h3 className="project-title-expanded">{title}</h3>
              <button
                type="button"
                className="project-collapse-btn"
                onClick={onToggle}
                aria-label={t('projects.close_details')}
                title={t('projects.close_details')}
              >
                <ChevronUp size={18} />
              </button>
            </div>

            <p className="project-desc-expanded">
              {project.description[currentLang] || project.description['pt']}
            </p>
            <div className="project-details-grid">
              <div className="detail-block">
                <span className="detail-label">{t('projects.challenge')}</span>
                <span className="detail-value">
                  {project.problem[currentLang] || project.problem['pt']}
                </span>
              </div>
              <div className="detail-block highlight-block">
                <span className="detail-label">{t('projects.impact')}</span>
                <span className="detail-value highlight">
                  {project.result[currentLang] || project.result['pt']}
                </span>
              </div>
            </div>
            <div className="project-tags-expanded">
              {project.tags.map(tag => (
                <span key={tag} className="tag-expanded">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
};

const Projects = () => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language.split('-')[0];
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [clickSteps, setClickSteps] = useState<Record<number, ClickStep>>({});
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [showAll, setShowAll] = useState(false);

  const toggleProject = (id: number) => {
    setClickSteps(prev => {
      const next = { ...prev };
      Object.keys(next).forEach(key => {
        if (Number(key) !== id) next[Number(key)] = 0;
      });
      // Ao recolher, o card volta para o SVG (passo 0).
      if (expandedId === id) next[id] = 0;
      return next;
    });
    setExpandedId(prev => (prev === id ? null : id));
  };

  // Projetos em destaque primeiro, mantendo a ordem original dentro de cada grupo.
  const orderedProjects = useMemo(() => {
    const featured = projects.filter(p => p.featured);
    const rest = projects.filter(p => !p.featured);
    return [...featured, ...rest];
  }, []);

  // Categorias únicas no idioma atual, na ordem em que aparecem.
  const categories = useMemo(() => {
    const unique = new Set<string>();
    projects.forEach(p => {
      if (p.comingSoon) return;
      const cat = p.category[currentLang] || p.category['pt'];
      if (cat) unique.add(cat);
    });
    return Array.from(unique);
  }, [currentLang]);

  const effectiveCategory =
    activeCategory && categories.includes(activeCategory) ? activeCategory : null;

  const filteredProjects = useMemo(() => {
    if (!effectiveCategory) return orderedProjects;
    return orderedProjects.filter(
      p => (p.category[currentLang] || p.category['pt']) === effectiveCategory
    );
  }, [orderedProjects, effectiveCategory, currentLang]);

  const featuredCount = orderedProjects.filter(p => p.featured).length;
  const collapsedCount =
    featuredCount > 0
      ? Math.min(orderedProjects.length, Math.max(featuredCount, MIN_COLLAPSED_PROJECTS))
      : Math.min(INITIAL_VISIBLE, orderedProjects.length);

  const visibleProjects = effectiveCategory
    ? filteredProjects
    : showAll
      ? orderedProjects
      : orderedProjects.slice(0, collapsedCount);

  const hasMore = !effectiveCategory && orderedProjects.length > collapsedCount;

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">{t('projects.title')}</h2>

        {categories.length > 1 && (
          <div
            className="projects-filters"
            role="group"
            aria-label={t('projects.filter_label')}
          >
            <button
              type="button"
              className={`filter-chip ${!effectiveCategory ? 'active' : ''}`}
              aria-pressed={!effectiveCategory}
              onClick={() => {
                setActiveCategory(null);
                setExpandedId(null);
                setClickSteps({});
              }}
            >
              {t('projects.all')}
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                type="button"
                className={`filter-chip ${effectiveCategory === cat ? 'active' : ''}`}
                aria-pressed={effectiveCategory === cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setExpandedId(null);
                  setClickSteps({});
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {visibleProjects.length > 0 ? (
          <div className="projects-grid">
            {visibleProjects.map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                isExpanded={expandedId === project.id}
                clickStep={clickSteps[project.id] || 0}
                onToggle={() => toggleProject(project.id)}
                setClickStep={(step: ClickStep) =>
                  setClickSteps(prev => ({ ...prev, [project.id]: step }))
                }
              />
            ))}
          </div>
        ) : (
          <p className="projects-empty">{t('projects.empty')}</p>
        )}

        {hasMore && (
          <div className="projects-show-more">
            <button
              type="button"
              className="show-more-btn"
              aria-expanded={showAll}
              onClick={() => {
                setShowAll(v => !v);
                setExpandedId(null);
                setClickSteps({});
              }}
            >
              {showAll
                ? t('projects.show_less')
                : t('projects.show_all', { count: orderedProjects.length })}
              <ChevronDown
                size={18}
                style={{ transform: showAll ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
