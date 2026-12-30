import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Calendar, ChevronDown, User, Target, Globe, ExternalLink, BookOpen } from 'lucide-react';
import './About.css';
import { useLongPress } from '../../hooks/useLongPress';
import CertificatesCard from './CertificatesCard';
import ExtensionsCard from './ExtensionsCard';

const ARTICLE_URL = 'https://ojs.focopublicacoes.com.br/foco/article/view/10668';

const PublishedArticleCard = () => {
  const { t } = useTranslation();

  return (
    <motion.article
      className="published-article-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      <div className="article-card-header">
        <div className="article-icon-wrap">
          <BookOpen size={22} />
        </div>
        <h3 className="article-card-title">{t('about.published_article.title')}</h3>
      </div>

      <h4 className="article-subtitle">{t('about.published_article.article_title')}</h4>

      <div className="article-summary">
        <p>{t('about.published_article.summary')}</p>
      </div>

      <a
        href={ARTICLE_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="article-read-btn"
      >
        <ExternalLink size={16} />
        {t('about.published_article.read_article')}
      </a>
    </motion.article>
  );
};

const About = () => {
  const { t } = useTranslation();
  const [expandedEdu, setExpandedEdu] = useState<string | null>(null);
  const [isMainExpanded, setIsMainExpanded] = useState(false);
  const [showBirthDate, setShowBirthDate] = useState(false);
  const [showNaturality, setShowNaturality] = useState(false);

  const calculateAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const age = calculateAge('2005-03-27');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const toggleEdu = (id: string) => {
    setExpandedEdu(expandedEdu === id ? null : id);
  };

  const mainCardLongPress = useLongPress({
    onClick: () => setIsMainExpanded(!isMainExpanded),
    delay: 500
  });

  const ufgCardLongPress = useLongPress({
    onClick: () => toggleEdu('ufg'),
    delay: 500
  });

  const uniCardLongPress = useLongPress({
    onClick: () => toggleEdu('uni'),
    delay: 500
  });

  return (
    <section id="about" className="about">
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          {t('about.title')}
        </motion.h2>

        <motion.div
          className="about-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="about-info">
            <div
              className="about-card-main"
              style={{ cursor: 'pointer' }}
              {...mainCardLongPress}
            >
              <div className="about-card-header">
                <User size={24} className="header-icon" opacity={0.4} />
              </div>

              <div className="about-content-wrapper">
                <AnimatePresence mode="wait">
                  {!isMainExpanded ? (
                    <motion.p
                      key="description"
                      className="about-text"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      {t('about.description')}
                    </motion.p>
                  ) : (
                    <motion.div
                      key="detailed"
                      className="about-details-expanded"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p className="deep-text">{t('about.detailed_profile')}</p>
                      <div className="mission-box">
                        <div className="mission-header">
                          <Target size={18} color="var(--accent-color)" />
                          <span>{t('about.mission_label')}</span>
                        </div>
                        <p>{t('about.mission_text')}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="about-details-list">
                <div
                  className="detail-item-modern"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowBirthDate(!showBirthDate);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="detail-icon-wrap">
                    <Calendar size={20} />
                  </div>
                  <div className="detail-info-wrap">
                    <span className="detail-label">{t('about.age_label')}</span>
                    <span className="detail-value">
                      {showBirthDate ? '27/03/2005' : t('about.age', { count: age })}
                    </span>
                  </div>
                </div>
                <div
                  className="detail-item-modern"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowNaturality(!showNaturality);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="detail-icon-wrap">
                    <Globe size={20} />
                  </div>
                  <div className="detail-info-wrap">
                    <span className="detail-label">{showNaturality ? t('about.naturality_label') : t('about.nationality_label')}</span>
                    <span className="detail-value">
                      {showNaturality ? 'Goiatuba-Goiás' : 'Brasil'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Certificates */}
            <CertificatesCard />
          </div>

          <div className="about-education">
            {/* Pós-Graduação UFG */}
            <div
              className={`edu-card-modern ${expandedEdu === 'ufg' ? 'expanded' : ''}`}
              style={{ cursor: 'pointer' }}
              {...ufgCardLongPress}
            >
              <div className="edu-card-glow"></div>
              <div className="edu-header-row">
                <div className="edu-icon-container ufg-theme">
                  <img src="/svg/UFG_logo.svg.webp" alt="UFG Logo" className="edu-logo-img" />
                </div>
                <div className="edu-content">
                  <span className="edu-type">{t('about.postgrad_label')}</span>
                  <AnimatePresence mode="wait">
                    <motion.h3
                      key={expandedEdu === 'ufg' ? 'inst' : 'title'}
                      className="edu-title"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      {expandedEdu === 'ufg' ? 'UFG - Universidade Federal de Goiás' : t('about.postgrad_title')}
                    </motion.h3>
                  </AnimatePresence>
                </div>
                <motion.div
                  className="expand-arrow"
                  animate={{ rotate: expandedEdu === 'ufg' ? 180 : 0 }}
                >
                  <ChevronDown size={20} opacity={0.5} />
                </motion.div>
              </div>

              {!expandedEdu && <div className="edu-badge">UFG</div>}
            </div>

            {/* Graduação UniCerrado */}
            <div
              className={`edu-card-modern ${expandedEdu === 'uni' ? 'expanded' : ''}`}
              style={{ cursor: 'pointer' }}
              {...uniCardLongPress}
            >
              <div className="edu-card-glow"></div>
              <div className="edu-header-row">
                <div className="edu-icon-container uni-theme">
                  <img src="/svg/unicerrado_logo.webp" alt="UniCerrado Logo" className="edu-logo-img" />
                </div>
                <div className="edu-content">
                  <span className="edu-type">{t('about.graduation_label')}</span>
                  <AnimatePresence mode="wait">
                    <motion.h3
                      key={expandedEdu === 'uni' ? 'inst' : 'title'}
                      className="edu-title"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      {expandedEdu === 'uni' ? 'Centro Universitário de Goiatuba - UniCerrado' : t('about.graduation_title')}
                    </motion.h3>
                  </AnimatePresence>
                </div>
                <motion.div
                  className="expand-arrow"
                  animate={{ rotate: expandedEdu === 'uni' ? 180 : 0 }}
                >
                  <ChevronDown size={20} opacity={0.5} />
                </motion.div>
              </div>

              {!expandedEdu && <div className="edu-badge">Uni</div>}
            </div>

            {/* Published Article */}
            <PublishedArticleCard />

            {/* Extensions */}
            <ExtensionsCard />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

