import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  getHomePageSliders, 
  getWelcomeSection, 
  getLatestEvents, 
  getThematicAreas, 
  getCampaigns 
} from '../services/api';
import type { 
  HomePageSlider, 
  WelcomeSection, 
  LatestEvent, 
  ThematicArea, 
  Campaign 
} from '../types';
import './HomePage.css';

const HomePage = () => {
  const [sliders, setSliders] = useState<HomePageSlider[]>([]);
  const [welcomeSection, setWelcomeSection] = useState<WelcomeSection | null>(null);
  const [latestEvents, setLatestEvents] = useState<LatestEvent[]>([]);
  const [thematicAreas, setThematicAreas] = useState<ThematicArea[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [testimonials, setTestimonials] = useState<any[]>([]);

  const welcomeTexts = [
    'A world free from the menace of weapons of mass destruction.',
    'For sustainable peace and development where our future generations are secured.',
    'For sustainable development where our climate and planet is protected for us and our future generations'
  ];

  // Group testimonials into slides (3 per slide)
  const testimonialsPerSlide = 3;
  const totalSlides = Math.ceil(testimonials.length / testimonialsPerSlide);
  const getCurrentSlideTestimonials = () => {
    const startIndex = currentTestimonial * testimonialsPerSlide;
    return testimonials.slice(startIndex, startIndex + testimonialsPerSlide);
  };

  useEffect(() => {
    if (sliders.length > 0) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % sliders.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [sliders.length]);

  useEffect(() => {
    const textInterval = setInterval(() => {
      setCurrentTextIndex(prevIndex => (prevIndex + 1) % welcomeTexts.length);
    }, 3000); // Change text every 3 seconds

    return () => clearInterval(textInterval);
  }, [welcomeTexts.length]);

  useEffect(() => {
    const testimonialInterval = setInterval(() => {
      setCurrentTestimonial(prevIndex => (prevIndex + 1) % totalSlides);
    }, 4000); // Change testimonial slide every 4 seconds

    return () => clearInterval(testimonialInterval);
  }, [totalSlides]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [slidersRes, welcomeRes, eventsRes, thematicRes, campaignsRes, testimonialsRes] = await Promise.all([
          axios.get('/api/core/home-sliders/'),
          axios.get('/api/core/welcome-section/'),
          axios.get('/api/core/events/'),
          axios.get('/api/core/thematic-areas/'),
          axios.get('/api/core/campaigns/'),
          axios.get('/api/core/testimonials/')
        ]);

        setSliders(slidersRes.data.results || slidersRes.data);
        setWelcomeSection(welcomeRes.data.results?.[0] || welcomeRes.data[0]);
        setLatestEvents(eventsRes.data.results || eventsRes.data);
        setThematicAreas(thematicRes.data.results || thematicRes.data);
        setCampaigns(campaignsRes.data.results || campaignsRes.data);
        setTestimonials(testimonialsRes.data.results || testimonialsRes.data);
      } catch (error) {
        console.error('Error fetching homepage data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="loading-spinner">
        <div className="spinner"></div>
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div id='home' className="site-wrapper-reveal">
      {/* Hero Slider - Exact Django Template Structure */}
      <div className="slider-area-main">
        <div className="resolutions-hero-slider position-relative">
          <div className="swiper-container hero-slider__container">
            <div className="swiper-wrapper">
              {sliders.length > 0 ? (
                sliders.map((slider, index) => (
                  <div
                    key={slider.id}
                    className={`swiper-slide ${index === currentSlide ? 'active' : ''}`}
                    style={{ backgroundImage: `url('${slider.background_image}')` }}
                  >
                    <div className="machine-learning-hero-text text-center pb-5">
                      <h2 className="text-white mb-15">{slider.title}</h2>
                      {slider.subtitle && <h3 className="text-white">{slider.subtitle}</h3>}
                      {slider.link_url && slider.link_text && (
                        <a href={slider.link_url} className="ht-btn ht-btn-md">
                          {slider.link_text}
                        </a>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="swiper-slide active" style={{ backgroundImage: "url('/static/assets/images/slider1.jpg')" }}>
                  <div className="machine-learning-hero-text text-center pb-5">
                    <h2 className="text-white mb-15">No Sliders Configured</h2>
                    <h3 className="text-white">Please add slides in the admin panel.</h3>
                  </div>
                </div>
              )}
            </div>
            <div className="swiper-pagination">
              {sliders.map((_, index) => (
                <span
                  key={index}
                  className={`swiper-pagination-bullet ${index === currentSlide ? 'swiper-pagination-bullet-active' : ''}`}
                  onClick={() => setCurrentSlide(index)}
                />
              ))}
            </div>
            <div className="swiper-button-next" onClick={() => setCurrentSlide((prev) => (prev + 1) % sliders.length)}></div>
            <div className="swiper-button-prev" onClick={() => setCurrentSlide((prev) => (prev - 1 + sliders.length) % sliders.length)}></div>
          </div>
        </div>
      </div>

      {/* Welcome Section - Exact Django Template Structure */}
      <div className="pt-lg-5 pt-4 pb-lg-5 pb-4 infotechno-section-bg-01">
        <div className="our-experience-wrapper">
          <div className="container">
            <h3 className="heading animated-text-container"><span className="animated-text">{welcomeTexts[currentTextIndex]}</span></h3>
            {welcomeSection && (
              <div className="row align-items-center">
                <div className="col-12">
                  <div className="h1-title position-relative wow fadeInLeft">
                    <h6 className="section-sub-title text-success mb-10 d-inline-block pe-3" style={{background: '#eff6fa'}}>
                      <span>{welcomeSection.section_title}</span>
                    </h6>
                  </div>
                </div>
                <div className="col-lg-7 m-auto me-auto order-lg-2 wow animated">
                  <div className="row">
                    <div className="col-lg-7 d-none d-lg-block wow fadeInDown" data-wow-duration="0.5s" data-wow-delay=".3s">
                      <figure className="mt-4 img-cut1">
                        <img src={welcomeSection.left_image} className="img-fluid rounded" alt="Welcome Image 1" />
                      </figure>
                    </div>
                    <div className="col-lg-5 col-8 wow fadeInUp" data-wow-duration="0.7s" data-wow-delay=".5s">
                      <figure className="mt-4 img-cut1">
                        <img src={welcomeSection.right_image} className="img-fluid rounded" alt="Welcome Image 2" />
                      </figure>
                    </div>
                  </div>
                </div>
                <div className="col-lg-5 me-auto mt-30 wow fadeInUp" data-wow-duration="0.9s" data-wow-delay=".7s">
                  <div className="machine-learning-about-content">
                    <div className="section-title mb-20">
                      <div className="section-title-wrap text-left section-space--mb_30">
                        <h2 className="heading">{welcomeSection.main_title}</h2>
                      </div>
                      <p className="dec-text mt-20" dangerouslySetInnerHTML={{ __html: welcomeSection.description_1 || '' }} />
                      <p dangerouslySetInnerHTML={{ __html: welcomeSection.description_2 || '' }} />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Latest Events - Exact Django Template Structure */}
      <div className="section-space--ptb_60 bg-white infotechno-section-bg-03">
        <div className="our-experience-wrapper">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-11 ms-auto wow fadeInRight">
                <div className="col-12">
                  <div className="h1-title position-relative wow fadeInRight">
                    <h6 className="section-sub-title text-success mb-10 d-inline-block pe-3" style={{background: '#f5fcf8'}}>
                      <span>Events</span>
                    </h6>
                  </div>
                </div>
                <h2 className="pb-1">Latest Events & Updates</h2>
              </div>
              <div className="col-12">
                <div className="feature-images__five resolutions-hero-bottom">
                  <div className="row row--30">
                    {latestEvents.length > 0 ? (
                      latestEvents.map((event) => (
                        <div key={event.id} className="col-lg-4 col-md-6 mt-30 wow fadeInUp" data-wow-duration="0.5s" data-wow-delay=".3s">
                          <a href={event.link_url} className="box-large-image__wrap">
                            <div className="box-large-image__box">
                              <div className="box-large-image__midea">
                                <div className="images-midea responsive-images75">
                                  <img src={event.image} className="img-fluid" alt={event.title} />
                                  <div className="button-wrapper">
                                    <div className="btn tm-button">
                                      <span className="button-text">Learn more</span>
                                    </div>
                                  </div>
                                  <div className="heading-wrap">
                                    <h5 className="heading">{event.title}</h5>
                                  </div>
                                </div>
                              </div>
                              <div className="box-large-image__content mt-30 text-center">
                                <p>{event.description}</p>
                              </div>
                            </div>
                          </a>
                        </div>
                      ))
                    ) : (
                      <p className="text-center">No recent events. Please check back later.</p>
                    )}
                  </div>
                </div>
                <div className="section-under-heading text-center section-space--mt_80">
                  <div className="col-lg-10 m-auto">
                    <h3>A culture of Peace, Justice, Empowerment and Development based on the human values of ethics</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Thematic Areas - Exact Django Template Structure */}
      <div className="contact-us-section-wrappaer processing-contact-us-bg section-space--ptb_80 position-relative">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-9 text-center m-auto">
              <h6 className="section-sub-title text-black">
                <span><span className="text-black">Our</span> Thematic Areas</span>
              </h6>
              <h4 className="heading text-white mt-4">
                We aim to empower communities through quality education, promote healthier lifestyles with accessible healthcare services, and advocate for sustainable practices to protect the environment for future generations.
              </h4>
            </div>
          </div>
          <div className="row mt-2">
            <div className="col-12">
              <div className="row small-mt__30">
                {thematicAreas.length > 0 ? (
                  thematicAreas.map((area) => {
                    const imageUrl = area.background_image || area.image || '/static/assets/images/default-thematic.jpg';
                    
                    return (
                      <div key={area.id} className={`${area.column_size || 'col-lg-4'} col-md-6 mt-30 wow fadeInUp`} data-wow-duration="0.5s" data-wow-delay=".3s">
                        <a href={area.link_url} className="thematic-image-container">
                          <div className="thematic-image-wrapper">
                            <img 
                              src={imageUrl} 
                              alt={area.title}
                              className="thematic-image"
                            />
                            <div className="thematic-title-overlay">
                              <h5 className="thematic-title">{area.title}</h5>
                            </div>
                            <div className="thematic-description-overlay">
                              <div className="description-content">
                                <h5 className="overlay-title">{area.title}</h5>
                                <p className="overlay-description">{area.description}</p>
                              </div>
                            </div>
                          </div>
                        </a>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-center text-white">Thematic areas will be listed here soon.</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Campaigns - Exact Django Template Structure */}
      {campaigns.length > 0 && (
        <div className="feature-large-images-wrapper pt-lg-5 pb-lg-5 pb-4">
          <div className="container">
            <section className="one clearfix">
              <div className="right mt-lg-5 pt-5">
                <div className="col-lg-7 col-md-12">
                  <div className="section-title-wrap-two text-left">
                    <h6 className="section-sub-title mb-20">Our Campaigns</h6>
                    <h3 className="heading">We are actively working on several campaigns to bring about positive change.</h3>
                  </div>
                </div>
              </div>
              <div className="left">
                {campaigns.map((campaign) => (
                  <div key={campaign.id} className="season">
                    <a href={campaign.link_url}>
                      <h4 className="mb-1 ms-3 text-white">{campaign.title}</h4>
                      <hr />
                      <div className="row">
                        <div className="col-sm-8">
                          <p>{campaign.description}</p>
                        </div>
                        <div className="col-sm-4">
                          <figure className="img-cut2">
                            <img src={campaign.image} className="img-fluid" alt={campaign.title} />
                          </figure>
                        </div>
                      </div>
                    </a>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* Youth CTA Section - Exact Django Template Structure */}
      <div className="cta-image-area_one section-space--ptb_80 cta-bg-image_two">
        <div className="container">
          <div className="row">
            <div className="col-lg-9 ms-auto">
              <h6 className="section-sub-title mb-2 text-white">
                <span><span className="text-black">Join</span> Our</span>
              </h6>
              <h2 className="heading text-white">Growing and Talented Youth</h2>
            </div>
            <div className="col-12">
              <div className="our-history-wrapper section-space--pt_40">
                <div className="ht-timeline style-01">
                  <ul className="tm-timeline-list ht-animation-queue">
                    <li className="line"></li>
                    <li className="item animate">
                      <div className="dots">
                        <div className="middle-dot"></div>
                      </div>
                      <div className="row align-items-center">
                        <div className="col-md-6 timeline-col timeline-feature">
                          <div className="inner">
                            <div className="photo">
                              <img src="src/assets/images/mission2.jpg" alt="timeline-image-01" className="img-fluid" />
                            </div>
                          </div>
                        </div>
                        <div className="col-md-6 timeline-col timeline-info">
                          <div className="inner">
                            <div className="content-wrap">
                              <div className="content-body">
                                <div className="contact-form-wrap">
                                  <form className="contact-form" id="contact-form-2" action="#" method="post">
                                    <div className="contact-form__two">
                                      <div className="contact-input">
                                        <div className="contact-inner">
                                          <input name="con_name" type="text" placeholder="Name *" />
                                        </div>
                                        <div className="contact-inner">
                                          <input name="con_name" type="text" placeholder="Age *" />
                                        </div>
                                        <div className="contact-inner">
                                          <input name="phone" type="email" placeholder="03XXXXXXXXXX *" />
                                        </div>
                                        <div className="contact-inner">
                                          <input name="con_email" type="email" placeholder="Email *" />
                                        </div>
                                      </div>
                                      <div className="contact-inner contact-message">
                                        <textarea name="con_message" placeholder="Please describe what you need."></textarea>
                                      </div>
                                      <div className="comment-submit-btn">
                                        <button className="ht-btn ht-btn-md" type="submit">Submit Now</button>
                                        <p className="form-messege-2"></p>
                                      </div>
                                    </div>
                                  </form>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials - Exact Django Template Structure */}
      <div className="testimonial-slider-area section-space--ptb_60 bg-gray-3">
        <div className="container-fluid container-fluid--cp-80">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-wrap text-center section-space--mb_60">
                <h6 className="section-sub-title mb-2 text-success">
                  <span>Testimonials</span>
                </h6>
                <h2 className="heading">What People Says About Us</h2>
              </div>
              <div className="testimonial-slider">
                <div className="testimonial-slider__container-two">
                  <div className="testimonial-slider__wrapper">
                    {getCurrentSlideTestimonials().map((testimonial) => (
                      <div key={testimonial.id} className="testimonial-slider__single">
                        <div className="testimonial-slider__text">
                          "{testimonial.message}"
                        </div>
                        <div className="author-info">
                          <div className="testimonial-slider__media">
                            {testimonial.image_url ? (
                              <img src={`http://127.0.0.1:8000${testimonial.image_url}`} className="img-fluid" alt={testimonial.full_name} />
                            ) : (
                              <div className="default-avatar">
                                <span>{testimonial.full_name.charAt(0)}</span>
                              </div>
                            )}
                          </div>
                          <div className="testimonial-slider__author">
                            <h6 className="name">{testimonial.full_name}</h6>
                            <span className="rating">
                              {Array.from({ length: testimonial.rating }, (_, i) => (
                                <span key={i} className="star">★</span>
                              ))}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Navigation dots */}
                  <div className="swiper-pagination swiper-pagination-t0">
                    {Array.from({ length: totalSlides }, (_, index) => (
                      <span
                        key={index}
                        className={`swiper-pagination-bullet ${index === currentTestimonial ? 'swiper-pagination-bullet-active' : ''}`}
                        onClick={() => setCurrentTestimonial(index)}
                        style={{ cursor: 'pointer' }}
                      />
                    ))}
                  </div>
                  
                  {/* Navigation arrows */}
                  <div className="testimonial-nav">
                    <button 
                      className="testimonial-nav-btn prev"
                      onClick={() => setCurrentTestimonial((prev) => (prev - 1 + totalSlides) % totalSlides)}
                    >
                      &#8249;
                    </button>
                    <button 
                      className="testimonial-nav-btn next"
                      onClick={() => setCurrentTestimonial((prev) => (prev + 1) % totalSlides)}
                    >
                      &#8250;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
