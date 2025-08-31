import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import type { BlogPost } from '../types';
import { getBlogPost } from '../services/api';
import './BlogPostPage.css';

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [readingTime, setReadingTime] = useState<number>(0);

  useEffect(() => {
    const fetchData = async () => {
      if (!slug) {
        setError('No blog post slug provided');
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const postData = await getBlogPost(slug);
        setPost(postData.data);
        
        // Calculate reading time
        if (postData.data?.content) {
          const wordCount = postData.data.content.replace(/<[^>]*>/g, '').split(/\s+/).length;
          setReadingTime(Math.ceil(wordCount / 200)); // Average reading speed: 200 words per minute
        }
      } catch (err) {
        setError('Failed to load blog post');
        console.error('Error fetching blog post:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      // You could add a toast notification here
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };


  if (error) {
    return (
      <div className="blog-post-page">
        <div className="error-container">
          <div className="error-content">
            <i className="fas fa-exclamation-triangle"></i>
            <h2>Unable to Load Blog Post</h2>
            <p>{error}</p>
            <button onClick={() => window.location.reload()} className="retry-btn">
              <i className="fas fa-redo"></i>
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return null;
  }

  if (!post) {
    return (
      <div className="blog-post-page">
        <div className="error-container">
          <div className="error-icon">
            <i className="fas fa-search"></i>
          </div>
          <h2 className="error-title">Article Not Found</h2>
          <p className="error-message">The article you're looking for doesn't exist or has been moved.</p>
          <Link to="/blog" className="back-to-blog-btn">
            <i className="fas fa-arrow-left"></i>
            Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="blog-post-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-overlay"></div>
        {post.featured_image && (
          <div className="hero-background">
            <img 
              src={post.featured_image.startsWith('http') 
                ? post.featured_image 
                : `http://127.0.0.1:8000${post.featured_image}`
              }
              alt={post.title}
              className="hero-image"
            />
          </div>
        )}
        <div className="container">
          <div className="hero-content">
            {/* Breadcrumb */}
            <nav className="breadcrumb">
              <Link to="/" className="breadcrumb-item">
                <i className="fas fa-home"></i>
                Home
              </Link>
              <span className="breadcrumb-separator">
                <i className="fas fa-chevron-right"></i>
              </span>
              <Link to="/blog" className="breadcrumb-item">Blog</Link>
              <span className="breadcrumb-separator">
                <i className="fas fa-chevron-right"></i>
              </span>
              <span className="breadcrumb-current">{post.title}</span>
            </nav>

            {/* Category Badge */}
            <div className="category-badge">
              <i className="fas fa-tag"></i>
              {post.category.name}
            </div>

            {/* Post Title */}
            <h1 className="hero-title">{post.title}</h1>

            {/* Post Meta */}
            <div className="hero-meta">
              <div className="meta-item">
                <i className="fas fa-calendar-alt"></i>
                <span>{formatDate(post.published_date)}</span>
              </div>
              <div className="meta-item">
                <i className="fas fa-user-circle"></i>
                <span>{post.author}</span>
              </div>
              <div className="meta-item">
                <i className="fas fa-clock"></i>
                <span>{readingTime} min read</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="main-content-section">
        <div className="container">
          <div className="content-layout">
            {/* Article Content */}
            <article className="article-content">
              <div className="article-wrapper">
                {/* Reading Progress Bar */}
                <div className="reading-progress">
                  <div className="progress-bar"></div>
                </div>

                {/* Content Body */}
                <div 
                  className="content-body"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Article Footer */}
                <footer className="article-footer">
                  <div className="footer-content">
                    <div className="author-info">
                      <div className="author-avatar">
                        <i className="fas fa-user-circle"></i>
                      </div>
                      <div className="author-details">
                        <h3 className="author-name">{post.author}</h3>
                        <p className="author-title">Content Writer</p>
                      </div>
                    </div>

                    <div className="article-actions">
                      <div className="share-section">
                        <h4 className="share-title">Share this article</h4>
                        <div className="share-buttons">
                          <button 
                            className="share-btn facebook"
                            onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`, '_blank')}
                            title="Share on Facebook"
                          >
                            <i className="fab fa-facebook-f"></i>
                          </button>
                          <button 
                            className="share-btn twitter"
                            onClick={() => window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(window.location.href)}&text=${encodeURIComponent(post.title)}`, '_blank')}
                            title="Share on Twitter"
                          >
                            <i className="fab fa-twitter"></i>
                          </button>
                          <button 
                            className="share-btn linkedin"
                            onClick={() => window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`, '_blank')}
                            title="Share on LinkedIn"
                          >
                            <i className="fab fa-linkedin-in"></i>
                          </button>
                          <button 
                            className="share-btn whatsapp"
                            onClick={() => window.open(`https://wa.me/?text=${encodeURIComponent(`${post.title} ${window.location.href}`)}`, '_blank')}
                            title="Share on WhatsApp"
                          >
                            <i className="fab fa-whatsapp"></i>
                          </button>
                          <button 
                            className="share-btn copy"
                            onClick={copyToClipboard}
                            title="Copy Link"
                          >
                            <i className="fas fa-link"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </footer>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="sidebar">
              <div className="sidebar-sticky">
                {/* Table of Contents */}
                <div className="sidebar-widget">
                  <h3 className="widget-title">
                    <i className="fas fa-list"></i>
                    Table of Contents
                  </h3>
                  <div className="toc-container">
                    <p className="toc-placeholder">Navigate through sections</p>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="sidebar-widget">
                  <h3 className="widget-title">
                    <i className="fas fa-bolt"></i>
                    Quick Actions
                  </h3>
                  <div className="quick-actions">
                    <button 
                      className="action-btn print"
                      onClick={() => window.print()}
                      title="Print Article"
                    >
                      <i className="fas fa-print"></i>
                      Print
                    </button>
                    <button 
                      className="action-btn bookmark"
                      title="Bookmark Article"
                    >
                      <i className="fas fa-bookmark"></i>
                      Save
                    </button>
                  </div>
                </div>

                {/* Back to Top */}
                <button 
                  className="back-to-top"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  title="Back to Top"
                >
                  <i className="fas fa-chevron-up"></i>
                </button>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Bottom Navigation */}
      <section className="bottom-nav-section">
        <div className="container">
          <div className="bottom-nav">
            <Link to="/blog" className="nav-btn back-btn">
              <i className="fas fa-arrow-left"></i>
              <span>Back to All Articles</span>
            </Link>
            <div className="nav-actions">
              <button className="nav-btn action-btn-small">
                <i className="fas fa-thumbs-up"></i>
              </button>
              <button className="nav-btn action-btn-small">
                <i className="fas fa-share"></i>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPostPage;