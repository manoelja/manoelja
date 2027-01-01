import { useTranslation } from 'react-i18next';
import {
  Briefcase,
  Code2,
  FileText,
  GraduationCap,
  HeartHandshake,
  Rocket,
  Zap
} from 'lucide-react';
import { cvData } from '../../data/cvData';
import {
  journeyItems,
  type JourneyLocalizedText,
  type JourneyType
} from '../../data/journey';
import './Journey.css';

const TYPE_ICONS: Record<JourneyType, typeof GraduationCap> = {
  education: GraduationCap,
  experience: Briefcase,
  extension: HeartHandshake,
  publication: FileText
};

const SUPPORTED_LANGS = ['pt', 'en', 'es'] as const;

const pad = (value: number) => String(value).padStart(2, '0');

const splitSkill = (entry: string) => {
  const separator = entry.indexOf(':');
  if (separator === -1) return { label: entry, value: '' };
  return {
    label: entry.slice(0, separator).trim(),
    value: entry.slice(separator + 1).trim()
  };
};

const CornerMesh = ({ className }: { className: string }) => (
  <svg
    className={`journey-mesh ${className}`}
    viewBox="0 0 320 320"
    aria-hidden="true"
    focusable="false"
  >
    <g fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M320 26 L252 54 L288 120 L208 136 L242 200 L166 230 L200 288" />
      <path d="M252 54 L154 62 L132 114 L110 174 L68 248 L122 300 L200 288" />
      <path d="M132 114 L208 136 M110 174 L166 230 M110 174 L40 190 L68 248" />
      <path d="M154 62 L78 90 L132 114 M288 120 L320 186 M242 200 L296 244" />
      <path d="M166 230 L122 300 M78 90 L40 120 M296 244 L320 268" />
    </g>
    <g fill="currentColor">
      <circle cx="320" cy="26" r="2.6" />
      <circle cx="252" cy="54" r="2.2" />
      <circle cx="288" cy="120" r="2" />
      <circle cx="208" cy="136" r="2.5" />
      <circle cx="242" cy="200" r="2" />
      <circle cx="166" cy="230" r="2.2" />
      <circle cx="200" cy="288" r="2" />
      <circle cx="154" cy="62" r="2" />
      <circle cx="132" cy="114" r="2.2" />
      <circle cx="110" cy="174" r="1.8" />
      <circle cx="68" cy="248" r="2" />
      <circle cx="122" cy="300" r="2" />
      <circle cx="78" cy="90" r="1.8" />
      <circle cx="40" cy="190" r="1.8" />
      <circle cx="296" cy="244" r="1.8" />
      <circle cx="320" cy="186" r="1.8" />
      <circle cx="40" cy="120" r="1.6" />
      <circle cx="320" cy="268" r="1.6" />
    </g>
  </svg>
);

const Journey = () => {
  const { t, i18n } = useTranslation();
  const baseLang = i18n.language.split('-')[0];
  const lang = (SUPPORTED_LANGS as readonly string[]).includes(baseLang)
    ? (baseLang as keyof JourneyLocalizedText)
    : 'pt';

  const tx = (value: JourneyLocalizedText) => value[lang] || value.pt;

  const profile = cvData[lang] ?? cvData.pt;
  const impactItems = t('journey.impact_items', {
    returnObjects: true
  }) as string[];

  return (
    <section id="journey" className="journey">
      <div className="journey-bg" aria-hidden="true">
        <CornerMesh className="journey-mesh-tr" />
        <CornerMesh className="journey-mesh-bl" />
      </div>

      <div className="container">
        <div className="journey-shell">
          <header className="journey-header">
            <div className="journey-intro">
              <h2 className="journey-heading">{t('journey.title')}</h2>

              <p className="journey-subtitle">{t('journey.subtitle')}</p>
            </div>
          </header>

          <div className="journey-divider" aria-hidden="true" />

          <div className="journey-grid">
            <div className="journey-main">
              <div className="journey-col-head">
                <h3 className="journey-col-title">
                  {t('journey.timeline_heading')}
                </h3>
                <span className="journey-col-count" aria-hidden="true">
                  01 — {pad(journeyItems.length)}
                </span>
              </div>

              <ol
                className="journey-timeline"
                aria-label={t('journey.flow_label')}
              >
                {journeyItems.map((item, index) => {
                  const Icon = TYPE_ICONS[item.type];
                  const title = tx(item.title);
                  const organization = tx(item.organization);

                  return (
                    <li
                      key={item.id}
                      className={`journey-entry-item journey-node-${item.type}`}
                    >
                      <span className="journey-marker" aria-hidden="true">
                        {pad(index + 1)}
                      </span>

                      <div className="journey-entry">
                        <div className="journey-entry-head">
                          <span className="journey-entry-title">{title}</span>
                          <span className="journey-period">
                            {tx(item.period)}
                          </span>
                        </div>

                        <div className="journey-org">
                          <Icon
                            size={14}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                          <span>{organization}</span>
                        </div>

                        <p className="journey-desc">
                          {tx(item.description)}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <aside className="journey-sidebar">
              <div className="journey-panel journey-panel-summary">
                <div className="journey-panel-head">
                  <span className="journey-panel-icon" aria-hidden="true">
                    <FileText size={16} strokeWidth={1.8} />
                  </span>
                  <h3 className="journey-panel-title">
                    {t('journey.summary_heading')}
                  </h3>
                </div>
                <p className="journey-summary">{profile.summary}</p>
              </div>

              <div className="journey-panel journey-panel-skills">
                <div className="journey-panel-head">
                  <span className="journey-panel-icon" aria-hidden="true">
                    <Code2 size={16} strokeWidth={1.8} />
                  </span>
                  <h3 className="journey-panel-title">
                    {t('journey.skills_heading')}
                  </h3>
                </div>
                <ul className="journey-skills">
                  {Object.values(profile.skillsList).map((entry) => {
                    const skill = splitSkill(entry);
                    return (
                      <li key={entry} className="journey-skill">
                        <span className="journey-skill-label">
                          {skill.label}
                        </span>
                        {skill.value ? (
                          <span className="journey-skill-value">
                            {skill.value}
                          </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="journey-panel journey-panel-impact">
                <div className="journey-panel-head">
                  <span className="journey-panel-icon" aria-hidden="true">
                    <Rocket size={16} strokeWidth={1.8} />
                  </span>
                  <h3 className="journey-panel-title">
                    {t('journey.impact_heading')}
                  </h3>
                </div>
                <ul className="journey-impact">
                  {impactItems.map((impact) => (
                    <li key={impact}>{impact}</li>
                  ))}
                </ul>
              </div>

              <div className="journey-cta">
                <span className="journey-cta-icon" aria-hidden="true">
                  <Zap size={18} strokeWidth={1.8} />
                </span>
                <h3 className="journey-cta-title">
                  {t('journey.cta_heading')}
                </h3>
                <p className="journey-cta-text">{t('journey.cta_text')}</p>
                <span className="journey-cta-note">
                  {t('journey.cta_note')}
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Journey;
