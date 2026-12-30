import { useTranslation } from 'react-i18next';
import { GraduationCap } from 'lucide-react';
import './ExtensionsCard.css';

interface Extension {
  id: string;
  name: string;
  image: string;
  institution: string;
}

const extensions: Extension[] = [
  {
    id: 'hype-data-ai',
    name: 'Hype Data AI',
    image: '/extensao/hype-data-ai.webp',
    institution: 'Data Science Academy'
  },
  {
    id: 'pet-saude',
    name: 'Pet Saúde',
    image: '/extensao/pet-saude.webp',
    institution: 'UniCerrado'
  }
];

const ExtensionsCard = () => {
  const { t } = useTranslation();

  return (
    <div className="extensions-card" role="group" aria-labelledby="extensions-card-title">
      <div className="extensions-card-header">
        <div className="extensions-icon-wrap" aria-hidden="true">
          <GraduationCap size={22} />
        </div>
        <h3 id="extensions-card-title" className="extensions-card-title">
          {t('about.extensions_title')}
        </h3>
      </div>

      <div className="extensions-grid">
        {extensions.map((extension) => (
          <article key={extension.id} className="extension-item">
            <div className="extension-media">
              <img
                src={extension.image}
                alt={`${extension.name} — ${extension.institution}`}
                className="extension-image"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="extension-caption">
              <h4 className="extension-name">{extension.name}</h4>
              <p className="extension-institution">{extension.institution}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default ExtensionsCard;
