import { useState } from 'react';
import './ImprovedGovernancePage.css';

const images = [
    '/media/education/projects/1.png',
    '/media/education/projects/2.png',
    '/media/education/projects/3.png',
    '/media/education/projects/4.png',
    '/media/education/projects/5.png',
    '/media/education/projects/6.png',
];

const ImprovedGovernancePage = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
    };

    return (
        <div className="governance-page">
            <div className="hero-section-governance">
                <div className="hero-overlay-governance"></div>
                <div className="hero-content-governance">
                    <h1>Improved Governance for Peacebuilding in KPK</h1>
                    <p>Fostering transparent, accountable, and inclusive governance to promote peace and stability.</p>
                </div>
            </div>

            <div className="governance-container">
                <div className="governance-content">
                    <div className="text-column">
                        <h2>Project Overview</h2>
                        <p>
                            The "Improved Governance for Peacebuilding in Khyber Pakhtunkhwa (KPK)" project aims to strengthen local governance structures, enhance public service delivery, and promote social cohesion. By working with local communities, government bodies, and civil society organizations, we seek to create an environment where peace can flourish through transparent, accountable, and inclusive governance.
                        </p>
                        
                        <h3>Our Objectives</h3>
                        <ul>
                            <li>To build the capacity of local government officials and community leaders.</li>
                            <li>To improve the delivery of essential public services.</li>
                            <li>To foster dialogue and collaboration between citizens and local authorities.</li>
                            <li>To empower marginalized groups, including women and youth, to participate in decision-making processes.</li>
                        </ul>

                        <h3>Key Activities</h3>
                        <ol>
                            <li>Conducting training workshops on good governance and conflict resolution.</li>
                            <li>Establishing community monitoring groups to oversee public projects.</li>
                            <li>Organizing public forums and dialogue sessions.</li>
                            <li>Providing grants for small-scale community development projects.</li>
                        </ol>
                    </div>
                    <div className="slider-column">
                        <div className="slider-governance">
                            <div className="slide-governance" style={{ backgroundImage: `url(${images[currentIndex]})` }}></div>
                            <button className="prev-governance" onClick={prevSlide}>&#10094;</button>
                            <button className="next-governance" onClick={nextSlide}>&#10095;</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImprovedGovernancePage;
