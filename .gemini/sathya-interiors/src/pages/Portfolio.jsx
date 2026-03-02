import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const realProjects = [
  { id: 'anoop', title: 'Anoop and Family', cat: 'Residential Interior', thumb: '/09112025 -CD-Anoop and family/1.jpg', thumbRotation: 90 },
  { id: 'shubra', title: 'Ms Shubra Project', cat: 'Residential Interior', thumb: '/804 Ms Shubra final 2d drawing/1.jpg' },
  { id: 'tanu', title: 'Tanu Interior Designs', cat: 'Commercial & Design', thumb: '/Tanu Interior Designs (1)/1.jpg' }
]

const Portfolio = () => {
  return (
    <div style={{ background: 'var(--black)', minHeight: '100vh' }}>
      {/* Hero Section */}
      <section className="portfolio-hero">
        <div className="container" style={{ textAlign: 'center' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--gold)', fontSize: '0.9rem', marginBottom: '20px', transition: 'all 0.3s' }}>
            <ArrowLeft size={18} /> Back to Home
          </Link>
          <span className="label-caps">OUR PORTFOLIO</span>
          <h1 className="portfolio-hero-title">Crafted With Passion, Built to Last</h1>
          <p className="portfolio-hero-subtitle">Explore our collection of beautifully designed spaces that tell unique stories.</p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section style={{ padding: '100px 0', background: 'var(--black)' }}>
        <div className="container">
          <div className="portfolio-grid">
            {realProjects.map((p, i) => (
              <Link to={`/portfolio/${p.id}`} key={i} className="portfolio-card-link">
                <div className="portfolio-card-image" style={{ backgroundImage: `url("${p.thumb}")`, transform: p.thumbRotation ? `rotate(${p.thumbRotation}deg)` : 'none' }}>
                  <div className="portfolio-card-overlay">
                    <span className="portfolio-card-cat">{p.cat}</span>
                    <h3 className="portfolio-card-title">{p.title}</h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      <style jsx>{`
        .portfolio-hero {
          padding: 150px 0 100px;
          background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%);
        }
        
        .portfolio-hero-title {
          font-size: 56px;
          color: var(--white);
          font-family: var(--font-heading);
          font-weight: 700;
          margin-bottom: 20px;
        }
        
        .portfolio-hero-subtitle {
          font-size: 1.2rem;
          color: var(--gray);
          max-width: 700px;
          margin: 0 auto;
          font-family: var(--font-body);
        }
        
        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }
        
        .portfolio-card-link {
          position: relative;
          height: 400px;
          border-radius: 12px;
          overflow: hidden;
          display: block;
          text-decoration: none;
        }
        
        .portfolio-card-image {
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          transition: transform 0.6s;
        }
        
        .portfolio-card-link:hover .portfolio-card-image {
          transform: scale(1.05) !important;
        }
        
        .portfolio-card-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.9), transparent);
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 30px;
          opacity: 0;
          transition: opacity 0.4s;
        }
        
        .portfolio-card-link:hover .portfolio-card-overlay {
          opacity: 1;
        }
        
        .portfolio-card-cat {
          color: var(--gold);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 3px;
          font-family: var(--font-label);
          margin-bottom: 8px;
        }
        
        .portfolio-card-title {
          color: var(--white);
          font-size: 1.5rem;
          font-family: var(--font-heading);
          font-weight: 600;
        }
        
        @media (max-width: 992px) {
          .portfolio-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          
          .portfolio-card-link {
            height: 300px;
          }
          
          .portfolio-hero {
            padding: 120px 0 80px;
          }
          
          .portfolio-hero-title {
            font-size: 2.5rem;
          }
        }
        
        @media (max-width: 768px) {
          .portfolio-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          
          .portfolio-card-link {
            height: 280px;
          }
          
          .portfolio-hero {
            padding: 100px 0 60px;
          }
          
          .portfolio-hero-title {
            font-size: 2rem;
          }
          
          .portfolio-hero-subtitle {
            font-size: 1rem;
          }
          
          .portfolio-card-overlay {
            opacity: 1;
            background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
            padding: 20px;
          }
          
          .portfolio-card-title {
            font-size: 1.2rem;
          }
          
          .portfolio-card-cat {
            font-size: 0.65rem;
          }
        }
      `}</style>
    </div>
  )
}

export default Portfolio
