import EnquiryForm from "@/components/EnquiryForm";
import { packages, projects } from "@/lib/content";

const process = [
  [
    "01",
    "Discover",
    "We review your room, budget and the pieces you would like to keep.",
  ],
  [
    "02",
    "Design",
    "I create the layout, moodboard, renders and shopping direction.",
  ],
  [
    "03",
    "Transform",
    "Bring your new space to life with support throughout the process.",
  ],
];

const includedServices = [
  {
    number: "01",
    title: "Layout Design",
    text: "Furniture placement designed around your room and the way you live.",
  },
  {
    number: "02",
    title: "Photorealistic Renders",
    text: "See the final atmosphere and composition before making any changes.",
  },
  {
    number: "03",
    title: "Moodboard",
    text: "A cohesive visual direction for colours, materials, furniture and styling.",
  },
  {
    number: "04",
    title: "Shopping Guide",
    text: "Carefully selected furniture, lighting and décor suited to your budget.",
  },
  {
    number: "05",
    title: "Lighting Direction",
    text: "Recommendations that help your room feel warmer, balanced and complete.",
  },
  {
    number: "06",
    title: "Ongoing Support",
    text: "Guidance while choosing products and bringing the final design to life.",
  },
];

export default function HomePage() {
  return (
    <main>
      <header className="header">
        <div className="site-container header-inner">
          <a href="#top" className="brand">
            <span>Ana Viernes </span>
            <em>interiors</em>
          </a>

          <nav>
            <a href="#about">About</a>
            <a href="#process">Process</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#pricing">Services</a>
          </nav>

          <a className="header-cta" href="#enquiry">
            Tell me about your home
          </a>
        </div>
      </header>

      <section id="top" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Interior Metamorphosis</p>

          <h1>
            Your home already <em>has potential.</em>
          </h1>

          <p className="lead">
            You don’t need to replace everything to create a space that feels
            calm, beautiful and completely yours.
          </p>

          <p className="lead">
            I improve your layout, lighting, furniture and styling—working with
            what you already have and the budget you want to spend.
          </p>

          <a className="button" href="#enquiry">
            Tell me about your home
          </a>
        </div>

        <div
          className="hero-image"
          role="img"
          aria-label="Warm neutral interior design"
        >
          <div className="hero-note">
            <strong>A different way to redesign</strong>
            <span>
              Keeping the character, improving the function and changing only
              what truly matters.
            </span>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="text-container intro">
          <p className="eyebrow">Thoughtful transformation</p>

          <h2>Beautiful interiors without starting from scratch.</h2>

          <p>
            Sometimes a better layout, warmer lighting and a few carefully
            chosen pieces are enough to change how an entire apartment feels.
          </p>
        </div>
      </section>

      <section id="process" className="process-section">
        <div className="content-container process-grid">
          {process.map(([number, title, text]) => (
            <article key={number} className="process-card">
              <span className="process-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section included-section">
        <div className="content-container">
          <div className="included-heading">
            <p className="eyebrow">What’s included</p>

            <h2>Everything you need to confidently transform your room.</h2>
          </div>

          <div className="included-editorial-grid">
            {includedServices.map((service) => (
              <article key={service.number} className="included-item">
                <span className="included-number">{service.number}</span>

                <div>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio" className="section">
        <div className="content-container">
          <div className="section-header">
            <div>
              <p className="eyebrow">Selected transformations</p>
              <h2>Portfolio</h2>
            </div>

            <p>
              Thoughtful changes created around real rooms, existing furniture
              and realistic budgets.
            </p>
          </div>

          <div className="portfolio-grid">
            <Project project={projects[0]} />

            <div className="portfolio-side">
              <Project project={projects[1]} />
              <Project project={projects[2]} />
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="section">
        <div className="content-container">
          <div className="pricing-header">
            <p className="eyebrow">Ways to work together</p>

            <h2>Choose the level of support your home needs.</h2>

            <p className="lead">
              Start with a consultation or choose a complete room package.
              Founding-client prices are available for a limited number of first
              projects.
            </p>
          </div>

          <div className="pricing-grid">
            {packages.map((item) => (
              <article
                key={item.name}
                className={`price-card ${item.featured ? "featured" : ""}`}
              >
                {item.featured && (
                  <span className="badge">Most popular</span>
                )}

                <p className="package-kicker">{item.kicker}</p>
                <h3>{item.name}</h3>
                <p className="price">{item.price}</p>
                <p className="price-euro">{item.euro}</p>
                <p className="best-for">{item.bestFor}</p>

                <ul>
                  {item.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <a className="button button-card" href="#enquiry">
                  {item.cta}
                </a>
              </article>
            ))}
          </div>

          <div className="extras">
            <Extra title="Shopping Consultation" price="From 249 PLN">
              Help comparing furniture, lighting, colours and products before
              you buy.
            </Extra>

            <Extra title="Layout Only" price="From 249 PLN">
              Two functional layout options with recommended furniture
              dimensions.
            </Extra>

            <Extra title="Curated Shopping List" price="From 299 PLN">
              A cohesive product selection with links and affordable
              alternatives.
            </Extra>
          </div>
        </div>
      </section>

      <section id="enquiry" className="section enquiry-section">
        <div className="enquiry-container">
          <p className="eyebrow">Let’s discover your home’s potential</p>

          <h2>Tell me about your home.</h2>

          <p className="lead">
            Share a few details. I’ll personally review your project and suggest
            the most suitable way to work together.
          </p>

          <EnquiryForm />
        </div>
      </section>

      <footer>
        <div className="site-container footer-inner">
          <div>
            <p className="footer-brand">Ana Viernes Interiors</p>

            <p>
              Thoughtful interior metamorphoses for real homes, real lives and
              realistic budgets.
            </p>
          </div>

          <div className="footer-links">
            <a href="#">Instagram</a>
            <a href="#">Pinterest</a>
            <a href="mailto:anaviernesstudio@gmail.com">Email</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

function Project({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <article
      className={`project ${project.className}`}
      style={{
        backgroundImage: `linear-gradient(180deg, transparent 55%, rgba(20, 15, 12, 0.25)), url(${project.image})`,
      }}
    >
      <div className="project-label">
        <strong>{project.title}</strong>
        <span>{project.details}</span>
      </div>
    </article>
  );
}

function Extra({
  title,
  price,
  children,
}: {
  title: string;
  price: string;
  children: React.ReactNode;
}) {
  return (
    <article className="extra">
      <h3>{title}</h3>
      <p>{children}</p>
      <strong>{price}</strong>
    </article>
  );
}