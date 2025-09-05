import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './index.css';

const AnimatedBackground = () => {
  return (
    <div className="background">
      <div className="bg-gradient"></div>
      <div className="bg-circles"></div>
    </div>
  );
};

const Header = () => {
  return (
    <motion.header
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <h1>R&S Visuals</h1>
        <nav>
          <a href="#services">Services</a>
          <a href="#portfolio">Portfolio</a>
          <a href="#process">Process</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </motion.header>
  );
};

const Hero = () => {
  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        We Bring Your Vision Online
      </motion.h2>
      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
      >
        At R&S Visuals, we create websites that do more than look good. We create websites that work hard for your business. From modern design to seamless functionality, we build digital experiences that attract, engage, and convert your audience.
      </motion.p>
    </motion.section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Website Design",
      description: "Clean, modern, and responsive designs that reflect your brand identity."
    },
    {
      title: "Brand Identity",
      description: "Your brand is more than a logo; it is the story you tell. We create complete brand identities, from logos and color palettes to typography and visual storytelling, ensuring your business stands out and leaves a lasting impression on customers."
    },
    {
      title: "SEO Optimization",
      description: "A great website deserves to be seen. With SEO best practices built into every project, we help your business rank higher in search results and attract the right audience. From keyword strategy to site structure, we make sure your site gets noticed."
    }
  ];

  return (
    <section id="services">
      <motion.h3
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Our Services
      </motion.h3>
      {services.map((service, index) => (
        <motion.div
          key={index}
          className="service-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h4>{service.title}</h4>
          <p>{service.description}</p>
        </motion.div>
      ))}
    </section>
  );
};

const Portfolio = () => {
  const portfolioItems = [
    {
      title: "Juliet Rose Jewelers",
      image: "julietRoseBanner.JPG",
      link: "https://souheiljadallah.github.io/Juliet_Rose/home.html"
    },
    {
      title: "Builders Elite Contractors Inc.",
      image: "eliteContractors.JPG",
      link: "https://souheiljadallah.github.io/Builders-Elite-Contractors-inc./home"
    },
    {
      title: "Personal Website",
      image: "profolio.JPG",
      link: "https://souheiljadallah.github.io/Personal-website-/home"
    }
  ];

  return (
    <section id="portfolio">
      <motion.h3
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Selected Work
      </motion.h3>
      <div className="portfolio-grid">
        {portfolioItems.map((item, index) => (
          <motion.div
            key={index}
            className="portfolio-item"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.6 }}
            whileHover={{ scale: 1.02 }}
            viewport={{ once: true }}
          >
            <img src={item.image} alt={item.title} />
            <a href={item.link} target="_blank" rel="noopener noreferrer">
              <p>{item.title}</p>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Process = () => {
  const processSteps = [
    {
      step: "1. Discover",
      description: "We understand your brand, goals, and target audience."
    },
    {
      step: "2. Design",
      description: "We craft visuals and prototypes tailored to your needs."
    },
    {
      step: "3. Deliver",
      description: "We launch and support your site for long-term success."
    }
  ];

  return (
    <section id="process">
      <motion.h3
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Our Process
      </motion.h3>
      {processSteps.map((step, index) => (
        <motion.div
          key={index}
          className="process-item"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h4>{step.step}</h4>
          <p>{step.description}</p>
        </motion.div>
      ))}
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setIsSubmitting(true);
    setError(null);
    setSuccess(null);

    console.log('Form submitted:', formData);
    setTimeout(() => {
      setSuccess(`Hey ${formData.name}, your message has been sent! We'll get back to you soon!`);
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section id="contact">
      <motion.h3
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Get in Touch
      </motion.h3>
      <motion.div
        className="contact"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {success && <p className="text-[#0096a3] mb-4 font-semibold">{success}</p>}
        {error && <p className="text-red-400 mb-4 font-semibold">{error}</p>}
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
          />
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.05 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.95 }}
          >
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
};

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <p>© 2025 R&S Visuals. All rights reserved.</p>
    </motion.footer>
  );
};

const App = () => {
  return (
    <div className="relative">
      <AnimatedBackground />
      <Header />
      <Hero />
      <Services />
      <Portfolio />
      <Process />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;