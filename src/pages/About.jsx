import RootDivider from '../components/RootDivider.jsx'

const values = [
  { name: 'Integrity', copy: 'We conduct our business honestly, responsibly and transparently, building relationships founded on trust.' },
  { name: 'Quality', copy: 'Quality must be present at every stage — from product development and ingredients to production, packaging and the consumer experience.' },
  { name: 'Excellence', copy: 'We continuously raise our standards and strive to deliver products and experiences that we can be proud of.' },
  { name: 'Innovation', copy: 'We embrace fresh ideas, new approaches and thoughtful product development to create brands that stand apart.' },
  { name: 'Reliability', copy: 'Our consumers and business partners should be able to depend on us for consistency, professionalism and keeping our commitments.' },
  { name: 'Customer Focus', copy: 'We listen to the market and understand that successful brands begin with understanding the people who choose them.' },
  { name: 'Teamwork', copy: 'We believe great brands are built through collaboration — bringing together talented people, trusted partners and shared ambition.' },
]

export default function About() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">About Apex Dreams</span>
          <h1 style={{ maxWidth: '16ch' }}>A Nigerian beverage company, building on purpose</h1>
          <p className="lead" style={{ maxWidth: '60ch' }}>
            Apex Dreams Ltd is a Nigerian-owned beverage company committed to
            developing and building brands that combine quality products
            with strong commercial appeal.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="lead" style={{ maxWidth: '68ch' }}>
            We are passionate about creating beverages that are not only
            enjoyable to consume but are also thoughtfully developed,
            responsibly produced and presented to a high standard. Rather
            than simply following what is already available in the market,
            we look for opportunities to create products with their own
            identity — products that can stand out on the shelf, connect
            with consumers and build lasting brand loyalty.
          </p>
          <p style={{ maxWidth: '68ch' }}>
            RootMax Bitters is the beginning of that journey. Our ambition
            extends beyond a single product — we are building Apex Dreams
            into a beverage company with a growing portfolio of brands
            designed for the Nigerian market and, ultimately, wider markets.
          </p>
        </div>
      </section>

      <section className="section panel-dark">
        <div className="container two-col">
          <div>
            <span className="section-label">Our Mission</span>
            <h2 style={{ fontSize: 'var(--step-2)' }}>
              To develop and deliver distinctive, high-quality beverage
              brands that meet consumer expectations.
            </h2>
            <p>
              Through thoughtful product development, responsible
              production, innovation, integrity and a relentless commitment
              to excellence, we aim to create lasting value for consumers,
              distributors, retailers, business partners and other
              stakeholders — while building brands capable of growing
              sustainably in competitive markets.
            </p>
          </div>
          <div>
            <span className="section-label">Our Vision</span>
            <h2 style={{ fontSize: 'var(--step-2)' }}>
              A trusted and respected beverage company, recognised across
              local and international markets.
            </h2>
            <p>
              Our long-term ambition is to develop a diverse portfolio of
              successful beverage brands across alcoholic and
              non-alcoholic categories, creating products that earn a place
              in consumers' lives and markets beyond Nigeria.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <RootDivider className="root-divider--section" />
        </div>
        <div className="container">
          <span className="section-label">Our Core Values</span>
          <h2 style={{ maxWidth: '20ch' }}>What guides every brand we build</h2>
          <div className="values-list" style={{ marginTop: '2.5rem' }}>
            {values.map((v) => (
              <div className="value-row" key={v.name}>
                <h4>{v.name}</h4>
                <p>{v.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section panel-dark">
        <div className="container">
          <span className="section-label">Our Story</span>
          <h2 style={{ maxWidth: '22ch' }}>From an idea to a growing beverage company</h2>
          <div className="two-col" style={{ marginTop: '1.5rem' }}>
            <div>
              <p className="lead">
                Apex Dreams was founded with a simple ambition: to build
                value by creating products that people want and brands that
                can stand the test of time.
              </p>
              <p>
                We believe Nigeria has a dynamic and increasingly
                sophisticated consumer market with enormous potential for
                locally developed brands. Rather than simply competing on
                price, Apex Dreams aims to build products with identity,
                quality and purpose.
              </p>
            </div>
            <div>
              <p>
                Our first step into the beverage market is RootMax Bitters —
                a reflection of our belief that a product can draw
                inspiration from familiar African ingredients and traditions
                while being presented with a modern, distinctive and
                premium identity.
              </p>
              <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', color: 'var(--gold-300)' }}>
                RootMax is where the journey begins. The dream is much
                bigger.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <span className="section-label">Our Slogan</span>
          <h2>Building Value. Delivering Excellence.</h2>
          <div className="two-col" style={{ marginTop: '1.5rem', alignItems: 'start' }}>
            <div>
              <h4>Building Value</h4>
              <p>
                We are building more than products — we are building brands,
                relationships and long-term value. Every product we
                introduce is an opportunity to create something meaningful
                and sustainable.
              </p>
            </div>
            <div>
              <h4>Delivering Excellence</h4>
              <p>
                Excellence means paying attention to the details — from
                product development and ingredient selection to
                manufacturing, quality, packaging, distribution and the
                consumer experience.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
