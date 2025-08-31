import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getDynamicPage } from '../services/api';
import type { DynamicPage as DynamicPageType } from '../types';

const DynamicPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [page, setPage] = useState<DynamicPageType | null>(null);

  useEffect(() => {
    if (slug) {
      getDynamicPage(slug)
        .then(res => {
          setPage(res.data);
        })
        .catch(err => console.error('Error fetching page:', err));
    }
  }, [slug]);

  if (!page) {
    return <div>Loading...</div>;
  }

  return (
    <div className="dynamic-page">
      {page.hero_image && (
        <div className="hero-section">
          <img src={page.hero_image} alt={page.hero_title} className="hero-image" />
          <div className="hero-text">
            <h1>{page.hero_title}</h1>
            <p>{page.hero_subtitle}</p>
          </div>
        </div>
      )}
      {!page.hero_image && <h1>{page.title}</h1>}

      {page.content && <div className="page-content" dangerouslySetInnerHTML={{ __html: page.content }} />}

      {page.sections && page.sections.map((section: any) => (
        <div key={section.order} className="content-section">
          <h2>{section.title}</h2>
          <div dangerouslySetInnerHTML={{ __html: section.content }} />
        </div>
      ))}

      {page.images && (
        <div className="image-gallery">
          {page.images.map((image: any, index: number) => (
            <figure key={index}>
              <img src={image.image} alt={image.caption} />
              <figcaption>{image.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      {/* Note: A proper slider/carousel component would be needed for 'page.sliders' */}
    </div>
  );
};

export default DynamicPage;
