import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import './CertificatesCard.css';

interface Certificate {
  id: string;
  nameKey: string;
  image: string;
}

const certificates: Certificate[] = [
  {
    id: 'data-science-ia',
    nameKey: 'about.certificates.data-science-ia',
    image: 'certificate fundamentos de data science e inteligencia artificial 66bd6436f1588081cb08a019_page-0001.webp'
  },
  {
    id: 'eng-dados',
    nameKey: 'about.certificates.eng-dados',
    image: 'certificate fundamentos de engenharia de dados 6400288ed95562f1e20b5169_page-0001.webp'
  },
  {
    id: 'python',
    nameKey: 'about.certificates.python',
    image: 'certificate fundamentos de linguagem python do basico a aplicacoes de ia 68f6fc1a9f4ceb0a650689b4_page-0001.webp'
  },
  {
    id: 'power-bi',
    nameKey: 'about.certificates.power-bi',
    image: 'certificate microsoft power bi para business intelligence e data science 6462fe1b2bb04988150abc99_page-0001.webp'
  },
  {
    id: 'python-2',
    nameKey: 'about.certificates.python-2',
    image: 'certificate-fundamentos-de-linguagem-python-do-basico-a-aplicacoes-de-ia-691bd6233a89051b69065cba (1)_page-0001.webp'
  }
];

const getUrl = (file: string) => `/certificados-dsa/${encodeURIComponent(file)}`;

const CertificatesCard = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const currentIndexRef = useRef(0);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const goTo = useCallback((index: number) => {
    const total = certificates.length;
    const next = ((index % total) + total) % total;
    if (next === currentIndexRef.current) return;
    currentIndexRef.current = next;
    setCurrentIndex(next);
    setImgLoaded(false);
  }, []);

  const changeSlide = useCallback(
    (delta: number) => {
      goTo(currentIndexRef.current + delta);
    },
    [goTo]
  );

  const goNext = useCallback(() => changeSlide(1), [changeSlide]);
  const goPrev = useCallback(() => changeSlide(-1), [changeSlide]);

  const closeLightbox = useCallback(() => setIsLightboxOpen(false), []);

  const openLightbox = () => {
    setIsLightboxOpen(true);
  };

  // Bloqueia o scroll da página, fecha com Escape/backdrop e devolve o foco ao botão de origem.
  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    const trigger = openButtonRef.current ?? (document.activeElement as HTMLElement | null);
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goNext();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goPrev();
        return;
      }
      if (event.key === 'Tab') {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>('button:not([disabled])')
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (!dialog.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      trigger?.focus();
    };
  }, [isLightboxOpen, closeLightbox, goNext, goPrev]);

  const current = certificates[currentIndex];
  const imageUrl = getUrl(current.image);
  const imageAlt = t(current.nameKey);
  const counterLabel = t('about.certificate_counter', {
    current: currentIndex + 1,
    total: certificates.length
  });

  const handleLightboxClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    // Cliques na imagem ou em controles não fecham; qualquer área fora da imagem fecha.
    if (target.closest('.cert-lightbox-image-frame') || target.closest('button')) return;
    closeLightbox();
  };

  const renderPagination = () => (
    <div className="cert-pagination" role="group" aria-label={t('about.certificate_pagination')}>
      {certificates.map((certificate, index) => (
        <button
          key={certificate.id}
          type="button"
          className={`cert-page-btn${index === currentIndex ? ' active' : ''}`}
          onClick={() => goTo(index)}
          aria-label={t('about.certificate_go_to', { index: index + 1 })}
          aria-current={index === currentIndex ? 'true' : undefined}
        >
          {index + 1}
        </button>
      ))}
    </div>
  );

  return (
    <div className="certificates-card" role="group" aria-labelledby="certificates-card-title">
      <div className="certificates-header">
        <div className="certificates-logo">
          <img
            src="/svg/Data-Science-Academy.svg"
            alt="Data Science Academy"
            className="certificates-logo-img"
          />
        </div>
        <h3 id="certificates-card-title" className="certificates-title">
          {t('about.certificates_title')}
        </h3>
      </div>

      <div className="cert-viewer">
        <div className="cert-viewport-shell">
          <div className="cert-viewport">
            {!imgLoaded && <span className="cert-image-loading" aria-hidden="true" />}
            <img
              key={current.id}
              src={imageUrl}
              alt={imageAlt}
              className={`cert-image${imgLoaded ? ' loaded' : ''}`}
              onLoad={() => setImgLoaded(true)}
              loading="lazy"
              decoding="async"
              draggable={false}
            />
          </div>

          <button
            type="button"
            className="cert-nav-btn cert-nav-prev"
            onClick={goPrev}
            aria-label={t('about.certificate_prev')}
            title={t('about.certificate_prev')}
          >
            <ChevronLeft size={22} />
          </button>
          <button
            type="button"
            className="cert-nav-btn cert-nav-next"
            onClick={goNext}
            aria-label={t('about.certificate_next')}
            title={t('about.certificate_next')}
          >
            <ChevronRight size={22} />
          </button>
        </div>

        <div className="cert-meta">
          <div className="cert-meta-info" aria-live="polite" aria-atomic="true">
            <span className="cert-counter">{counterLabel}</span>
            <h4 className="cert-name">{imageAlt}</h4>
          </div>

          <div className="cert-toolbar">
            <button
              ref={openButtonRef}
              type="button"
              className="cert-icon-btn"
              onClick={openLightbox}
              aria-label={t('about.open_certificate')}
              title={t('about.open_certificate')}
              aria-haspopup="dialog"
            >
              <Maximize2 size={18} />
            </button>
          </div>
        </div>

        {renderPagination()}
      </div>

      {isLightboxOpen &&
        createPortal(
          <div
            className="cert-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={t('about.certificate_viewer_label')}
            onClick={handleLightboxClick}
          >
            <div ref={dialogRef} className="cert-lightbox-dialog">
              <div className="cert-lightbox-top">
                <div className="cert-lightbox-heading" aria-live="polite" aria-atomic="true">
                  <span className="cert-counter">{counterLabel}</span>
                  <h4 className="cert-name cert-lightbox-name">{imageAlt}</h4>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="cert-icon-btn cert-lightbox-close"
                  onClick={closeLightbox}
                  aria-label={t('about.close_certificate')}
                  title={t('about.close_certificate')}
                >
                  <X size={20} />
                </button>
              </div>

              <div className="cert-lightbox-stage">
                <div className="cert-lightbox-image-frame">
                  {!imgLoaded && <span className="cert-image-loading" aria-hidden="true" />}
                  <img
                    key={current.id}
                    src={imageUrl}
                    alt={imageAlt}
                    className={`cert-lightbox-image${imgLoaded ? ' loaded' : ''}`}
                    onLoad={() => setImgLoaded(true)}
                    decoding="async"
                    draggable={false}
                  />

                  <button
                    type="button"
                    className="cert-nav-btn cert-nav-prev"
                    onClick={goPrev}
                    aria-label={t('about.certificate_prev')}
                    title={t('about.certificate_prev')}
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    className="cert-nav-btn cert-nav-next"
                    onClick={goNext}
                    aria-label={t('about.certificate_next')}
                    title={t('about.certificate_next')}
                  >
                    <ChevronRight size={22} />
                  </button>
                </div>
              </div>

              <div className="cert-lightbox-bottom">{renderPagination()}</div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default CertificatesCard;
