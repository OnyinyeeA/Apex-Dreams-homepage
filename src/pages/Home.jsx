import { Link } from 'react-router-dom'
import RootDivider from '../components/RootDivider.jsx'
import { IconLeaf, IconShield, IconStar, IconDiamond, IconBottle, IconUsers } from '../components/Icons.jsx'
import Carousel from '../components/carousel.jsx'

const slides = [
  "/images/bottle-pour.jpeg",
  "/images/firefly1.png",
  "/images/bottle-still.jpeg",
  "/images/hero1.png",
  "/images/bottle.png"
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-bg">
          <img src="/images/backdrop.jpeg" alt="backdrop" />
        </div>
        <div className="hero-flex">
          <div className="hero-content">
            <span className="hero-kicker">WELCOME TO</span>
            <h1>Apex Dreams Ltd</h1> <hr />
            <p className="tagline">Building Value. Delivering Excellence.</p>
            <p className="lead">
              Premium bitters crafted for the bold. RootMax Bitters is made
              from selected African botanical and root extracts, delivering a
              distinctive taste and exceptional character.
            </p>
            <div className="btn-row">
              <Link to="/our-bitters" className="btn btn-gold">Discover Our Bitters →</Link>
              <Link to="/contact" className="btn btn-outline">Contact Us</Link>
            </div>
          </div>
          <div className="hero-img">
            {/* Added leading slash for consistent pathing */}
            <img src="/images/hero1.png" alt="RootMax Bitters, 200ml, Alc 30%" />
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section-center">
            <span className="section-label">Premium Herbal Excellence</span>
            <h2>Quality in every drop</h2>
          </div>
          <div className="icon-feature-grid cols-3">
            <div className="icon-feature">
              <div className="icon-circle"><IconLeaf /></div>
              <h4>Quality Ingredients</h4>
              <p>We source selected roots, botanicals and extracts to create a rich and authentic taste.</p>
            </div>
            <div className="icon-feature">
              <div className="icon-circle"><IconShield /></div>
              <h4>Manufactured to High Standards</h4>
              <p>Produced under strict quality control, through carefully selected manufacturing partners.</p>
            </div>
            <div className="icon-feature">
              <div className="icon-circle"><IconStar /></div>
              <h4>Exceptional Taste</h4>
              <p>A blend of tradition and innovation that delivers a bold and unforgettable experience.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div>
          <div className="section-center">
            <h2>Gallery</h2>
          </div>
          <div className="carousel-grid-wrapper">
            <Carousel slides={slides} autoPlay={true} interval={4000} />
          </div>
        </div>
      </section>

      <section className="section panel-dark">
        <div className="container two-col">
          <div className="image-frame">
            <img src="/images/firefly1.png" alt="Selected roots and botanicals used in RootMax Bitters" />
          </div>
          <div className="section-about">
            <span className="section-label">Our Story</span>
            <h2>The story behind our bitters</h2> <hr />
            <p className="lead">
              Our bitters is more than a drink, it's a tribute to nature,
              craftsmanship, and excellence. Inspired by age-old recipes and
              perfected through modern innovation, RootMax is crafted to
              elevate your moments and enhance your lifestyle. <br /><br />
              At Apex Dreams Ltd, we are committed to quality, authenticity,
              and creating value in everything we do.
            </p>
            <Link to="/about" className="btn btn-outline btn-learn">Learn More About Apex</Link>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="section-center">
            <span className="section-label">Why Choose Us</span>
            <h2>Why choose our bitters?</h2>
          </div>
          <div className="icon-feature-grid cols-4 why-choose-grid">
            <div className="icon-feature">
              <div className="icon-circle"><IconDiamond /></div>
              <h4>Premium Quality</h4>
              <p>Made from carefully selected herbs, roots and premium ingredients.</p>
            </div>
            <div className="icon-feature">
              <div className="icon-circle"><IconBottle /></div>
              <h4>Carefully Crafted Recipe</h4>
              <p>A unique blend crafted with passion, expertise and precision.</p>
            </div>
            <div className="icon-feature">
              <div className="icon-circle"><IconShield /></div>
              <h4>Reliable Supply</h4>
              <p>We ensure consistent quality and reliable product availability.</p>
            </div>
            <div className="icon-feature">
              <div className="icon-circle"><IconUsers /></div>
              <h4>Exceptional Customer Satisfaction</h4>
              <p>Your satisfaction is our priority. We are here for you, always.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-banner">
        <div className="container cta-banner-content">
          <div className="cta-flex">
            <div className="cta-caption">
              <h3>Crafted with Excellence.</h3> <hr />
            </div>
            <div className="cta-bottle-wrap">
              <div className="cta-halo"></div>
              <img src="/images/bottle.png" alt="RootMax Bitters bottle" className="cta-bottle" />
              
              <div className="distribution-btn" style={{ justifyContent: 'center', marginTop: '2.2rem' }}>
                <Link to="/contact">Become a Distributor →</Link>
              </div>
            </div>
            <div className="cta-caption">
              <h3>Delivered with Pride.</h3> <hr />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}