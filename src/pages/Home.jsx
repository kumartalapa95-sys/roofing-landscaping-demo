import { useEffect, useMemo, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import {
  Alert,
  Badge,
  Button,
  Card,
  Carousel,
  Col,
  Container,
  Form,
  InputGroup,
  Nav,
  Navbar,
  NavDropdown,
  Row,
  Spinner,
  Accordion,
} from 'react-bootstrap';
import {
  FaArrowRight,
  FaCheckCircle,
  FaClock,
  FaEnvelope,
  FaFacebookF,
  FaHammer,
  FaInstagram,
  FaLeaf,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaShieldAlt,
  FaStar,
  FaTools,
  FaTruck,
  FaWater,
  FaWind,
} from 'react-icons/fa';
import roofingHero from '../assets/roofing/hero.jpg';
import roof1 from '../assets/roofing/roof1.jpg';
import roof2 from '../assets/roofing/roof2.jpg';
import roof3 from '../assets/roofing/roof3.jpg';
import roofSide from '../assets/roofing/roofSide.jpg';

// import landscapingHero from '../assets/landscaping/hero.jpg';
// import landscapingGallery1 from '../assets/landscaping/land1.jpg';
// import landscapingGallery2 from '../assets/landscaping/land2.jpg';
// import landscapingGallery3 from '../assets/landscaping/land3.jpg';
import landscapeSide from '../assets/landscape/landscapeSide.jpg';

const image = (query, w = 1600, h = 1100) =>
  `https://source.unsplash.com/${w}x${h}/?${encodeURIComponent(query)}`;

const configMap = {
  roofing: {
    slug: 'roofing',
    businessName: 'Elite Roofing & Gutter Care',
    tagline: 'Roofing, Repairs & Gutter Protection',
    heroTitle: 'Protect Your Home With Premium Roofing & Gutter Services',
    heroSubtitle:
      'Fast inspections, reliable repairs, full replacements and seasonal gutter care designed for homeowners who want quality work done right the first time.',
    accent: '#d92d20',
    accent2: '#8a1f15',
    heroImage: roofingHero,
    logoMark: 'R',
    rating: '4.9',
    reviews: '184+',
    response: '24h',
    phone: '(905) 555-0184',
    phoneHref: 'tel:+19055550184',
    email: 'quotes@elitegutterroof.com',
    address: 'Serving Mississauga, Brampton, Oakville & Etobicoke',
    serviceArea: ['Mississauga', 'Brampton', 'Oakville', 'Etobicoke', 'Vaughan'],
    heroPills: ['Free Roof Inspection', 'Emergency Leak Repair', 'Licensed & Insured'],
    trustPoints: [
      'Local family-run team',
      'Fast quotes and on-site assessments',
      'Workmanship-focused, not sales-focused',
    ],
    stats: [
      { value: '15+', label: 'Years Experience' },
      { value: '500+', label: 'Roofs Serviced' },
      { value: '24/7', label: 'Storm Support' },
    ],
    services: [
      {
        title: 'Roof Repair',
        icon: <FaTools />,
        text: 'Fix missing shingles, water damage, flashing issues and storm wear before they get expensive.',
      },
      {
        title: 'Roof Replacement',
        icon: <FaShieldAlt />,
        text: 'Modern asphalt shingle, flat roof and full replacement solutions built for long-term protection.',
      },
      {
        title: 'Gutter Cleaning',
        icon: <FaWater />,
        text: 'Seasonal cleaning and debris removal to stop overflow, ice build-up and fascia damage.',
      },
      {
        title: 'Gutter Installation',
        icon: <FaWind />,
        text: 'Seamless gutter installs, downspouts and leaf guard upgrades to protect your home exterior.',
      },
    ],
    process: [
      {
        title: 'Request Inspection',
        text: 'Tell us what is happening and we will schedule a quick look.',
      },
      {
        title: 'Receive Estimate',
        text: 'Get a clear, easy-to-understand quote with no pressure.',
      },
      {
        title: 'Complete Work',
        text: 'We show up on time, protect your property and finish cleanly.',
      },
    ],
    gallery: [
      {
        src: roof1,
        title: 'New shingle replacement',
      },
      {
        src: roof2,
        title: 'Professional gutter maintenance',
      },
      {
        src: roof3,
        title: 'Leak repair and waterproofing',
      },
    ],
    testimonials: [
      {
        name: 'Michael R.',
        role: 'Homeowner',
        text: 'They inspected the roof quickly, explained the issue clearly and finished the repair without any hassle.',
      },
      {
        name: 'Sarah T.',
        role: 'Property Manager',
        text: 'The team handled multiple gutter issues across our properties and kept communication professional.',
      },
      {
        name: 'David K.',
        role: 'Homeowner',
        text: 'Excellent workmanship, clean site and fair pricing. This is exactly the kind of site that builds trust.',
      },
    ],
    faq: [
      {
        q: 'Do you offer free estimates?',
        a: 'Yes. The demo is built to make the estimate request process feel easy, fast and trustworthy.',
      },
      {
        q: 'Can you handle emergency leaks?',
        a: 'Yes. The layout includes an emergency-focused call-to-action that makes this obvious to homeowners.',
      },
      {
        q: 'Do you service nearby cities?',
        a: 'Yes. The service-area chips make the page feel local and search-friendly.',
      },
    ],
    contactIntro:
      'Use the form below for roof inspections, gutter cleanings and repair quotes.',
    formLabel: 'Roofing / Gutter Project Type',
    formOptions: ['Roof Repair', 'Roof Replacement', 'Gutter Cleaning', 'Gutter Installation'],
    ctaPrimary: 'Request Free Inspection',
    ctaSecondary: 'Call Now',
    secondaryImage: roofSide,
  },
  landscaping: {
    slug: 'landscaping',
    businessName: 'Premium Landscaping & Decking',
    tagline: 'Landscapes, Decks & Backyard Upgrades',
    heroTitle: 'Build a Backyard That Feels Like An Extension of Your Home',
    heroSubtitle:
      'Landscape design, lawn care, interlocking, deck construction and full outdoor transformations presented in a clean, high-end local-business style.',
    accent: '#2f7d32',
    accent2: '#1f4f25',
    heroImage: image('landscaping, backyard, garden design'),
    logoMark: 'L',
    rating: '5.0',
    reviews: '126+',
    response: 'Same-day',
    phone: '(905) 555-0218',
    phoneHref: 'tel:+19055550218',
    email: 'hello@premiumoutdoorliving.ca',
    address: 'Serving Mississauga, Oakville, Milton & Burlington',
    serviceArea: ['Mississauga', 'Oakville', 'Milton', 'Burlington', 'Etobicoke'],
    heroPills: ['Free On-Site Estimate', 'Backyard Makeovers', 'Clean Modern Design'],
    trustPoints: [
      'Outdoor living specialists',
      'Design-forward and detail-focused',
      'Reliable crews with clean job sites',
    ],
    stats: [
      { value: '12+', label: 'Years Experience' },
      { value: '300+', label: 'Yards Transformed' },
      { value: '100%', label: 'Custom Builds' },
    ],
    services: [
      {
        title: 'Landscape Design',
        icon: <FaLeaf />,
        text: 'Create a plan that combines curb appeal, function and a layout that fits your space.',
      },
      {
        title: 'Deck Construction',
        icon: <FaHammer />,
        text: 'Custom wood and composite decks built for entertaining, relaxing and everyday use.',
      },
      {
        title: 'Interlocking',
        icon: <FaTools />,
        text: 'Walkways, patios and drive edges that make the property feel complete and polished.',
      },
      {
        title: 'Lawn & Garden Care',
        icon: <FaTruck />,
        text: 'Weekly maintenance, seasonal cleanup and planting support to keep it looking fresh.',
      },
    ],
    process: [
      {
        title: 'Book Walkthrough',
        text: 'We see the space and understand your goals.',
      },
      {
        title: 'Choose Design',
        text: 'We map the project into a clear plan and estimate.',
      },
      {
        title: 'Build & Finish',
        text: 'Your yard gets transformed with a clean, organized process.',
      },
    ],
    gallery: [
      {
        src: image('landscaping, garden, backyard patio'),
        title: 'Elegant backyard transformation',
      },
      {
        src: image('deck builder, wooden deck, patio'),
        title: 'Custom deck construction',
      },
      {
        src: image('garden design, lawn care, outdoor living'),
        title: 'Lawn and planting refresh',
      },
    ],
    testimonials: [
      {
        name: 'Angela P.',
        role: 'Homeowner',
        text: 'The demo looks premium and makes the company feel far more established than a basic template site.',
      },
      {
        name: 'Jordan M.',
        role: 'Property Owner',
        text: 'Perfect layout for showing design quality, reviews and the request-an-estimate flow.',
      },
      {
        name: 'Priya S.',
        role: 'Homeowner',
        text: 'The outdoor photography and strong call-to-action sections instantly feel trustworthy.',
      },
    ],
    faq: [
      {
        q: 'Do you offer backyard makeovers?',
        a: 'Yes. The page is designed to sell full outdoor transformations, not just individual services.',
      },
      {
        q: 'Can I request a deck quote?',
        a: 'Yes. The form has an outdoor-project type selector for fast lead capture.',
      },
      {
        q: 'Do you work on small properties too?',
        a: 'Yes. The design is intentionally friendly for small local businesses and homeowners.',
      },
    ],
    contactIntro:
      'Use the form below for landscaping, decking and backyard project estimates.',
    formLabel: 'Outdoor Project Type',
    formOptions: ['Landscape Design', 'Deck Construction', 'Interlocking', 'Lawn & Garden Care'],
    ctaPrimary: 'Get Free Estimate',
    ctaSecondary: 'Call Now',
    secondaryImage: image('composite deck, backyard seating, landscaping'),
  },
};

function Home() {
  const slug = window.location.pathname.toLowerCase().includes('landscaping')
    ? 'landscaping'
    : 'roofing';

  const config = useMemo(() => configMap[slug], [slug]);
  const formRef = useRef(null);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: config.formOptions[0],
    message: '',
  });
  const [touched, setTouched] = useState({});
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  useEffect(() => {
    emailjs.init({
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      blockHeadless: true,
    });
  }, []);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      projectType: config.formOptions[0],
    }));
    setErrors({});
    setTouched({});
    setStatus({ type: '', text: '' });
  }, [config]);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!values.email.trim()) nextErrors.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = 'Please enter a valid email.';
    if (!values.phone.trim()) nextErrors.phone = 'Please enter your phone number.';
    if (!values.projectType) nextErrors.projectType = 'Please choose a project type.';
    if (!values.message.trim()) nextErrors.message = 'Please describe your project.';
    return nextErrors;
  };

  const markTouched = (field) => setTouched((prev) => ({ ...prev, [field]: true }));

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    markTouched(name);
    setErrors(validate({ ...form, [name]: form[name] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setTouched({
      name: true,
      email: true,
      phone: true,
      projectType: true,
      message: true,
    });
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus({ type: 'danger', text: 'Please fix the highlighted fields and try again.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        formRef.current
      );

      setStatus({ type: 'success', text: 'Thank you. Your request has been sent successfully.' });
      setForm({
        name: '',
        email: '',
        phone: '',
        projectType: config.formOptions[0],
        message: '',
      });
      setTouched({});
      setErrors({});
    } catch (error) {
      setStatus({ type: 'danger', text: 'Something went wrong while sending the request. Please try again.' });
      console.error('EmailJS error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      id="top"
      className={`demo-shell demo-${config.slug}`}
      style={{
        '--brand': config.accent,
        '--brand-2': config.accent2,
        '--hero-image': `url('${config.heroImage}')`,
      }}
    >
      {/* ===================== NAVBAR ===================== */}
      <Navbar expand="sm" variant="dark" sticky="top" className="site-navbar border-bottom border-white border-opacity-10" collapseOnSelect>
        <Container>
          <Navbar.Brand href="#top" className="brand-mark">
            <span className="brand-logo">{config.logoMark}</span>
            <span>{config.businessName}</span>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="demo-navbar" />
          <Navbar.Collapse id="demo-navbar">
            <Nav className="ms-auto align-items-lg-center gap-lg-1 mt-4 mt-lg-0 text-center text-lg-start">
              <Nav.Link href="#services">Services</Nav.Link>
              <Nav.Link href="#gallery">Gallery</Nav.Link>
              <Nav.Link href="#process">Process</Nav.Link>
              <Nav.Link href="#faq">FAQ</Nav.Link>
              <NavDropdown title="More" id="nav-more" className="mx-lg-2 text-center" menuVariant="dark">
                <NavDropdown.Item href="#reviews">Reviews</NavDropdown.Item>
                <NavDropdown.Item href="#coverage">Service Area</NavDropdown.Item>
                <NavDropdown.Item href="#contact">Contact</NavDropdown.Item>
              </NavDropdown>
              <Button href={config.phoneHref} variant="danger" className="mt-3 mt-lg-0 ms-lg-2 px-4 rounded-pill d-inline-flex align-items-center gap-2">
                <FaPhoneAlt />
                {config.ctaSecondary}
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* ===================== HERO ===================== */}
      <section className="hero-section">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={7}>
              <div className="hero-card">
                <Badge pill bg="light" text="dark" className="hero-badge">
                  {config.tagline}
                </Badge>
                <h1 className="hero-title mt-3">{config.heroTitle}</h1>
                <p className="hero-subtitle mt-3">{config.heroSubtitle}</p>
                <div className="d-flex flex-wrap gap-2 mt-4">
                  {config.heroPills.map((pill) => (
                    <Badge key={pill} pill className="feature-pill">{pill}</Badge>
                  ))}
                </div>
                <div className="d-flex flex-column flex-sm-row gap-3 mt-4">
                  <Button href="#contact" variant="light" size="lg" className="fw-semibold px-4 rounded-pill d-inline-flex align-items-center justify-content-center gap-2">
                    {config.ctaPrimary}
                    <FaArrowRight />
                  </Button>
                  <Button href={config.phoneHref} variant="outline-light" size="lg" className="fw-semibold px-4 rounded-pill d-inline-flex align-items-center justify-content-center gap-2">
                    <FaPhoneAlt />
                    {config.phone}
                  </Button>
                </div>
                <Row className="g-3 mt-4 pt-2">
                  {config.stats.map((stat) => (
                    <Col sm={4} key={stat.label}>
                      <div className="stat-card">
                        <div className="stat-value">{stat.value}</div>
                        <div className="stat-label">{stat.label}</div>
                      </div>
                    </Col>
                  ))}
                </Row>
              </div>
            </Col>
            <Col lg={5}>
              <div className="hero-side-card glass-card p-3 p-md-4">
                <div className="image-frame mb-3">
                  <img src={config.secondaryImage} alt={`${config.businessName} preview`} />
                </div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <div className="fw-semibold">Trusted Local Experts</div>
                  <Badge bg="success" className="rounded-pill">{config.rating} ★</Badge>
                </div>
                <p className="text-black-70 mb-3">
                  {config.response} response · {config.reviews} reviews · {config.phone}
                </p>
                <div className="d-grid gap-2">
                  <Button href="#contact" variant="danger" className="rounded-pill">Get A Fast Quote</Button>
                  <Button href="#gallery" variant="outline-light" className="rounded-pill">View Work</Button>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ===================== TRUST BAR ===================== */}
      <section className="trust-strip py-4">
        <Container>
          <Row className="g-3 text-center text-md-start">
            {config.trustPoints.map((item) => (
              <Col md={4} key={item}>
                <div className="trust-chip">
                  <FaCheckCircle />
                  <span>{item}</span>
                </div>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ===================== SERVICES ===================== */}
      <section id="services" className="section-block">
        <Container>
          <div className="section-heading text-center">
            <Badge bg="dark" className="section-kicker">What We Do</Badge>
            <h2 className="section-title mt-3">Services built to sell the business, not just describe it</h2>
            <p className="section-text mx-auto">
              This layout is designed to feel premium, local and trustworthy — the kind of website that turns a curious visitor into a phone call.
            </p>
          </div>
          <Row className="g-4 mt-2">
            {config.services.map((service) => (
              <Col lg={3} md={6} key={service.title}>
                <Card className="service-card h-100 glass-card border-0">
                  <Card.Body>
                    <div className="service-icon">{service.icon}</div>
                    <Card.Title className="mt-3 mb-2">{service.title}</Card.Title>
                    <Card.Text className="text-black-70 mb-0">{service.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ===================== GALLERY / PROJECTS ===================== */}
      <section id="gallery" className="section-block section-alt">
        <Container>
          <Row className="align-items-end g-4 mb-3">
            <Col lg={8}>
              <Badge bg="dark" className="section-kicker">Recent Work</Badge>
              <h2 className="section-title mt-3">Photo-led gallery that matches the service niche</h2>
              <p className="section-text mb-0">
                The photos are intentionally chosen to feel like real work examples for the niche you are demoing.
              </p>
            </Col>
            <Col lg={4} className="text-lg-end">
              <Button href="#contact" variant="outline-light" className="rounded-pill px-4">Request A Quote</Button>
            </Col>
          </Row>

          <Carousel indicators={true} controls={true} interval={5000} pause="hover" className="demo-carousel glass-card">
            {config.gallery.map((item, idx) => (
              <Carousel.Item key={item.title}>
                <div className="carousel-image-wrap">
                  <img className="d-block w-100" src={item.src} alt={item.title} />
                </div>
                <Carousel.Caption>
                  <div className="carousel-caption-panel">
                    <h3 className="mb-1">{item.title}</h3>
                    <p className="mb-0">Clean, bold and designed to show the quality of the work.</p>
                  </div>
                </Carousel.Caption>
              </Carousel.Item>
            ))}
          </Carousel>
        </Container>
      </section>

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="section-block">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <div className="image-frame large-frame mb-4 mb-lg-0">
                <img src={config.slug === 'roofing' ? roofSide : landscapeSide} alt="Team at work" />
              </div>
            </Col>
            <Col lg={6}>
              <Badge bg="dark" className="section-kicker">Why Choose Us</Badge>
              <h2 className="section-title mt-3">A premium local-business story, built into the layout</h2>
              <p className="section-text">
                The goal here is not to look like a generic template. The goal is to make the business feel established, polished and easy to trust within the first few seconds.
              </p>
              <Row className="g-3 mt-4">
                {[
                  ['Fast quotes', 'Clients can request an estimate in seconds.'],
                  ['Local service area', 'Clear nearby cities build trust and search relevance.'],
                  ['Professional presentation', 'The design feels like a premium service brand.'],
                  ['Mobile-first', 'Calls-to-action stay strong on smaller screens.'],
                ].map(([title, text]) => (
                  <Col md={6} key={title}>
                    <div className="why-card glass-card h-100">
                      <div className="why-icon"><FaCheckCircle /></div>
                      <h5 className="mb-2">{title}</h5>
                      <p className="mb-0 text-black-70">{text}</p>
                    </div>
                  </Col>
                ))}
              </Row>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ===================== PROCESS ===================== */}
      <section id="process" className="section-block section-alt">
        <Container>
          <div className="section-heading text-center">
            <Badge bg="dark" className="section-kicker">How It Works</Badge>
            <h2 className="section-title mt-3">Simple process, easy to understand</h2>
          </div>
          <Row className="g-4 mt-2">
            {config.process.map((step, index) => (
              <Col md={4} key={step.title}>
                <Card className="step-card glass-card border-0 h-100">
                  <Card.Body>
                    <div className="step-badge">0{index + 1}</div>
                    <Card.Title className="mt-3">{step.title}</Card.Title>
                    <Card.Text className="text-black-70 mb-0">{step.text}</Card.Text>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ===================== TESTIMONIALS ===================== */}
      <section id="reviews" className="section-block">
        <Container>
          <div className="section-heading text-center">
            <Badge bg="dark" className="section-kicker">Reviews</Badge>
            <h2 className="section-title mt-3">Social proof that feels real</h2>
            <p className="section-text mx-auto">Show reviews as part of the homepage so the business looks trusted before a visitor even gets to the contact form.</p>
          </div>
          <Row className="g-4 mt-2">
            {config.testimonials.map((item) => (
              <Col lg={4} md={6} key={item.name}>
                <Card className="testimonial-card glass-card h-100 border-0">
                  <Card.Body>
                    <div className="stars mb-3">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} />
                      ))}
                    </div>
                    <Card.Text className="mb-4">“{item.text}”</Card.Text>
                    <div className="fw-semibold">{item.name}</div>
                    <div className="text-black-70 small">{item.role}</div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* ===================== COVERAGE / SERVICE AREA ===================== */}
      <section id="coverage" className="section-block section-alt">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={6}>
              <Badge bg="dark" className="section-kicker">Service Area</Badge>
              <h2 className="section-title mt-3">Designed to feel local and specific</h2>
              <p className="section-text">
                Local businesses convert better when visitors instantly know the service area. These chips help the page feel grounded in the community.
              </p>
              <div className="d-flex flex-wrap gap-2 mt-4">
                {config.serviceArea.map((city) => (
                  <Badge key={city} pill className="location-pill">{city}</Badge>
                ))}
              </div>
            </Col>
            <Col lg={6}>
              <div className="glass-card p-4">
                <Row className="g-3">
                  <Col sm={6}>
                    <div className="contact-mini-card">
                      <FaClock />
                      <div>
                        <div className="fw-semibold">Fast response</div>
                        <div className="text-black-70 small">{config.response} quote response time</div>
                      </div>
                    </div>
                  </Col>
                  <Col sm={6}>
                    <div className="contact-mini-card">
                      <FaShieldAlt />
                      <div>
                        <div className="fw-semibold">Trusted quality</div>
                        <div className="text-black-70 small">Clear service and workmanship messaging</div>
                      </div>
                    </div>
                  </Col>
                  <Col sm={6}>
                    <div className="contact-mini-card">
                      <FaMapMarkerAlt />
                      <div>
                        <div className="fw-semibold">Local focus</div>
                        <div className="text-black-70 small">Nearby cities shown up front</div>
                      </div>
                    </div>
                  </Col>
                  <Col sm={6}>
                    <div className="contact-mini-card">
                      <FaEnvelope />
                      <div>
                        <div className="fw-semibold">Lead friendly</div>
                        <div className="text-black-70 small">Contact form captures project details</div>
                      </div>
                    </div>
                  </Col>
                </Row>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ===================== FAQ ===================== */}
      <section id="faq" className="section-block">
        <Container>
          <div className="section-heading text-center">
            <Badge bg="dark" className="section-kicker">FAQ</Badge>
            <h2 className="section-title mt-3">Frequently asked questions</h2>
          </div>
          <Row className="justify-content-center mt-3">
            <Col lg={10}>
              <Accordion className="faq-accordion">
                {config.faq.map((item, index) => (
                  <Accordion.Item eventKey={String(index)} key={item.q}>
                    <Accordion.Header>{item.q}</Accordion.Header>
                    <Accordion.Body>{item.a}</Accordion.Body>
                  </Accordion.Item>
                ))}
              </Accordion>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ===================== CONTACT / EMAILJS ===================== */}
      <section id="contact" className="section-block section-alt">
        <Container>
          <Row className="g-4 align-items-stretch">
            <Col lg={5}>
              <div className="contact-panel glass-card h-100 p-4 p-lg-5">
                <Badge bg="light" text="dark" className="section-kicker">Contact</Badge>
                <h2 className="section-title mt-3">{config.ctaPrimary}</h2>
                <p className="section-text mb-4">
                  {config.contactIntro}
                </p>

                <div className="contact-list">
                  <div className="contact-mini-card mb-3">
                    <FaPhoneAlt />
                    <div>
                      <div className="fw-semibold">Phone</div>
                      <a className="text-decoration-none text-black-70" href={config.phoneHref}>{config.phone}</a>
                    </div>
                  </div>
                  <div className="contact-mini-card mb-3">
                    <FaEnvelope />
                    <div>
                      <div className="fw-semibold">Email</div>
                      <div className="text-black-70">{config.email}</div>
                    </div>
                  </div>
                  <div className="contact-mini-card">
                    <FaMapMarkerAlt />
                    <div>
                      <div className="fw-semibold">Coverage</div>
                      <div className="text-black-70">{config.address}</div>
                    </div>
                  </div>
                </div>

                <div className="d-flex gap-3 mt-4 social-icons">
                  <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
                  <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
                  <a href={`mailto:${config.email}`} aria-label="Email"><FaEnvelope /></a>
                </div>
              </div>
            </Col>

            <Col lg={7}>
              <Card className="form-card glass-card border-0 h-100">
                <Card.Body className="p-4 p-lg-5">
                  <div className="d-flex flex-column flex-md-row justify-content-between gap-2 align-items-md-end mb-4">
                    <div>
                      <Badge bg="dark" className="section-kicker">Free Quote Form</Badge>
                      <h2 className="section-title mt-3 mb-0">Send a request in under a minute</h2>
                    </div>
                    <Badge bg="success" pill className="rounded-pill">EmailJS connected</Badge>
                  </div>

                  {status.text && (
                    <Alert variant={status.type} className="rounded-4">
                      {status.text}
                    </Alert>
                  )}

                  <Form ref={formRef} noValidate onSubmit={handleSubmit}>
                    <Row className="g-3">
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Name</Form.Label>
                          <Form.Control
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="Your name"
                            isInvalid={!!errors.name && touched.name}
                          />
                          <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            name="email"
                            type="email"
                            value={form.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="you@example.com"
                            isInvalid={!!errors.email && touched.email}
                          />
                          <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>Phone</Form.Label>
                          <Form.Control
                            name="phone"
                            value={form.phone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder="(905) 555-0000"
                            isInvalid={!!errors.phone && touched.phone}
                          />
                          <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col md={6}>
                        <Form.Group>
                          <Form.Label>{config.formLabel}</Form.Label>
                          <Form.Select
                            name="projectType"
                            value={form.projectType}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            isInvalid={!!errors.projectType && touched.projectType}
                          >
                            {config.formOptions.map((option) => (
                              <option key={option} value={option}>{option}</option>
                            ))}
                          </Form.Select>
                          <Form.Control.Feedback type="invalid">{errors.projectType}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <Form.Group>
                          <Form.Label>Project details</Form.Label>
                          <Form.Control
                            as="textarea"
                            rows={6}
                            name="message"
                            value={form.message}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            placeholder={config.slug === 'roofing'
                              ? 'Tell us about the roof or gutter issue, approximate property size and how soon you need help.'
                              : 'Tell us about the outdoor space, your style preference and the kind of transformation you want.'}
                            isInvalid={!!errors.message && touched.message}
                          />
                          <Form.Control.Feedback type="invalid">{errors.message}</Form.Control.Feedback>
                        </Form.Group>
                      </Col>
                      <Col xs={12}>
                        <div className="d-flex flex-column flex-sm-row gap-3 mt-2">
                          <Button
                            type="submit"
                            variant="danger"
                            size="lg"
                            className="rounded-pill px-4 d-inline-flex align-items-center justify-content-center gap-2"
                            disabled={submitting}
                          >
                            {submitting ? (
                              <>
                                <Spinner animation="border" size="sm" />
                                Sending...
                              </>
                            ) : (
                              <>
                                Submit Request
                                <FaArrowRight />
                              </>
                            )}
                          </Button>
                          <Button href={config.phoneHref} variant="outline-light" size="lg" className="rounded-pill px-4 d-inline-flex align-items-center justify-content-center gap-2">
                            <FaPhoneAlt />
                            Prefer Calling?
                          </Button>
                        </div>
                      </Col>
                    </Row>
                  </Form>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ===================== FOOTER ===================== */}
      <footer className="site-footer py-4">
        <Container>
          <Row className="align-items-center g-3">
            <Col md={6}>
              <div className="fw-semibold">{config.businessName}</div>
              <div className="text-black-70 small">High-end local service demo built for pitching and lead generation.</div>
            </Col>
            <Col md={6} className="text-md-end text-black-70 small">
              © 2025 {config.businessName}. Demo concept.
            </Col>
          </Row>
        </Container>
      </footer>

      {/* ===================== MOBILE FLOATING CTA ===================== */}
      <div className="mobile-cta-bar d-lg-none">
        <Button href={config.phoneHref} variant="danger" className="flex-fill rounded-pill py-3 fw-semibold d-inline-flex justify-content-center align-items-center gap-2">
          <FaPhoneAlt /> Call
        </Button>
        <Button href="#contact" variant="light" className="flex-fill rounded-pill py-3 fw-semibold d-inline-flex justify-content-center align-items-center gap-2">
          <FaEnvelope /> Quote
        </Button>
      </div>
    </div>
  );
}

export default Home;