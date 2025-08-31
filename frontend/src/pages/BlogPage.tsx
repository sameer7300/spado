import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getPageHero, getBlogPosts } from '../services/api';
import type { PageHero as PageHeroType, BlogPost } from '../types';
import PageHero from '../components/PageHero';
import './BlogPage.css';

const BlogPage: React.FC = () => {
  const [hero, setHero] = useState<PageHeroType | null>(null);
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState<string[]>([]);
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());
  const [viewCounts, setViewCounts] = useState<{[key: number]: number}>({});

  useEffect(() => {
    const fetchBlogData = async () => {
      try {
        setLoading(true);
        const [heroResponse, postsResponse] = await Promise.all([
          getPageHero('blog'),
          getBlogPosts()
        ]);
        
        if (heroResponse.data.length > 0) {
          setHero(heroResponse.data[0]);
        }
        
        setPosts(postsResponse.data);
        setFilteredPosts(postsResponse.data);
        
        // Extract unique categories
        const uniqueCategories = Array.from(
          new Set(postsResponse.data.map(post => post.category.name))
        );
        setCategories(uniqueCategories);
        
        // Initialize view counts (simulate random views for demo)
        const initialViews: {[key: number]: number} = {};
        postsResponse.data.forEach(post => {
          initialViews[post.id] = Math.floor(Math.random() * 500) + 50;
        });
        setViewCounts(initialViews);
        
      } catch (err) {
        console.error('Error fetching blog data:', err);
        setError('Failed to load blog data');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogData();
  }, []);

  useEffect(() => {
    filterPosts();
  }, [searchTerm, selectedCategory, posts]);

  const filterPosts = () => {
    let filtered = posts;

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.author.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category.name === selectedCategory);
    }

    setFilteredPosts(filtered);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const calculateReadingTime = (content: string) => {
    const wordCount = content.replace(/<[^>]*>/g, '').split(/\s+/).length;
    return Math.ceil(wordCount / 200);
  };

  const handleLike = (postId: number) => {
    setLikedPosts(prev => {
      const newLiked = new Set(prev);
      if (newLiked.has(postId)) {
        newLiked.delete(postId);
      } else {
        newLiked.add(postId);
      }
      return newLiked;
    });
  };

  const handleShare = (post: BlogPost) => {
    const shareData = {
      title: post.title,
      text: post.summary.replace(/<[^>]*>/g, '').substring(0, 100) + '...',
      url: `${window.location.origin}/blog/${post.slug}`
    };

    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareData.url).then(() => {
        // You could show a toast notification here
        console.log('Link copied to clipboard!');
      }).catch(console.error);
    }
  };

  const getLikeCount = (postId: number) => {
    const baseLikes = Math.floor(Math.random() * 50) + 5;
    return likedPosts.has(postId) ? baseLikes + 1 : baseLikes;
  };

  const truncateContent = (content: string, maxLength: number = 150) => {
    const cleanContent = content.replace(/<[^>]*>/g, '');
    if (cleanContent.length <= maxLength) return cleanContent;
    return cleanContent.substring(0, maxLength).trim() + '...';
  };

  if (loading) {
    return null;
  }

  if (error) {
    return (
      <div className="blog-page">
        <div className="error-container">
          <div className="error-content">
            <i className="fas fa-exclamation-triangle"></i>
            <h2>Unable to Load Blog Posts</h2>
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

  return (
    <div className="blog-page">
      {/* Hero Section */}
      {hero ? (
        <PageHero
          title={hero.title}
          backgroundImage={hero.background_image}
        />
      ) : (
        <section className="custom-hero">
          <div className="hero-background"></div>
          <div className="hero-overlay"></div>
          <div className="container">
            <div className="hero-content">
              <div className="hero-badge">
                <i className="fas fa-newspaper"></i>
                Latest Articles
              </div>
              <h1 className="hero-title">News & Insights</h1>
              <p className="hero-subtitle">
                Discover our latest thoughts, insights, and updates on industry trends, 
                best practices, and innovative solutions.
              </p>
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-number">{posts.length}</span>
                  <span className="stat-label">Articles</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="stat-number">{categories.length}</span>
                  <span className="stat-label">Categories</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Filter Section */}
      <section className="filter-section">
        <div className="container">
          <div className="filter-wrapper">
            {/* Search Bar */}
            <div className="search-container">
              <div className="search-input-wrapper">
                <i className="fas fa-search search-icon"></i>
                <input
                  type="text"
                  placeholder="Search articles, authors, or topics..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="search-input"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm('')}
                    className="clear-search"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter */}
            <div className="category-filter">
              <div className="filter-label">
                <i className="fas fa-filter"></i>
                Filter by Category:
              </div>
              <div className="category-buttons">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`category-btn ${selectedCategory === 'all' ? 'active' : ''}`}
                >
                  All Articles
                  <span className="category-count">{posts.length}</span>
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                  >
                    {category}
                    <span className="category-count">
                      {posts.filter(post => post.category.name === category).length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Summary */}
          <div className="results-summary">
            <p>
              {searchTerm || selectedCategory !== 'all' ? (
                <>
                  Showing <span className="highlight">{filteredPosts.length}</span> of {posts.length} articles
                  {searchTerm && <> for "<span className="highlight">{searchTerm}</span>"</>}
                  {selectedCategory !== 'all' && <> in <span className="highlight">{selectedCategory}</span></>}
                </>
              ) : (
                <>Showing all <span className="highlight">{posts.length}</span> articles</>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog-section">
        <div className="container">
          {filteredPosts.length > 0 ? (
            <div className="blog-grid">
              {filteredPosts.map((post, index) => (
                <article 
                  key={post.id}
                  className="blog-card"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="blog-image-wrapper">
                    <Link to={`/blog/${post.slug}`} className="image-link">
                      {post.featured_image ? (
                        <img 
                          src={post.featured_image.startsWith('http') 
                            ? post.featured_image 
                            : `http://127.0.0.1:8000${post.featured_image}`
                          }
                          alt={post.title}
                          className="blog-image"
                          onError={(e) => {
                            e.currentTarget.src = 'https://via.placeholder.com/400x250/01411C/ffffff?text=Blog+Post';
                          }}
                        />
                      ) : (
                        <div className="default-blog-image">
                          <i className="fas fa-newspaper"></i>
                        </div>
                      )}
                    </Link>
                    
                    {/* Category Badge */}
                    <div className="blog-category">
                      <span className="category-badge">
                        <i className="fas fa-tag"></i>
                        {post.category.name}
                      </span>
                    </div>

                    {/* Quick Actions */}
                    <div className="blog-actions">
                      <button 
                        className="action-btn share"
                        onClick={() => handleShare(post)}
                        title="Share Article"
                      >
                        <i className="fas fa-share-alt"></i>
                      </button>
                    </div>
                  </div>

                  <div className="blog-content">
                    {/* Meta Information */}
                    <div className="blog-meta">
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
                        <span>{calculateReadingTime(post.summary)} min read</span>
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="blog-title">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>

                    {/* Summary */}
                    <p className="blog-summary">
                      {truncateContent(post.summary)}
                    </p>

                    {/* Footer */}
                    <div className="blog-footer">
                      <Link to={`/blog/${post.slug}`} className="read-more-btn">
                        <span>Read Full Article</span>
                        <i className="fas fa-arrow-right"></i>
                      </Link>
                      
                      <div className="engagement-stats">
                        <span className="stat-item">
                          <i className="fas fa-eye"></i>
                          <span>{viewCounts[post.id] || 0}</span>
                        </span>
                        <button 
                          className={`stat-item like-btn ${likedPosts.has(post.id) ? 'liked' : ''}`}
                          onClick={() => handleLike(post.id)}
                          title={likedPosts.has(post.id) ? 'Unlike' : 'Like'}
                        >
                          <i className={`fas fa-heart ${likedPosts.has(post.id) ? 'liked' : ''}`}></i>
                          <span>{getLikeCount(post.id)}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-state-content">
                <div className="empty-state-icon">
                  <i className="fas fa-search"></i>
                </div>
                <h3 className="empty-state-title">
                  {searchTerm || selectedCategory !== 'all' ? 
                    'No Articles Found' : 
                    'No Articles Yet'
                  }
                </h3>
                <p className="empty-state-message">
                  {searchTerm || selectedCategory !== 'all' ? 
                    'Try adjusting your search or filter criteria to find more articles.' :
                    'We\'re working on creating amazing content for you. Please check back soon!'
                  }
                </p>
                {(searchTerm || selectedCategory !== 'all') && (
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('all');
                    }}
                    className="clear-filters-btn"
                  >
                    <i className="fas fa-times-circle"></i>
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Load More Section (if needed) */}
          {filteredPosts.length > 0 && (
            <div className="load-more-section">
              <div className="load-more-content">
                <p className="load-more-text">
                  Want to stay updated with our latest articles?
                </p>
                <div className="newsletter-signup">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="newsletter-input"
                  />
                  <button className="newsletter-btn">
                    <i className="fas fa-bell"></i>
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BlogPage;