import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button, Section } from '../components/ui';
import ReviewForm from '../components/ReviewForm';
import { db } from '../lib/db';
import { SiteSettings, Service, Testimonial, WhatIDoItem, Project } from '../types';

export default function Home() {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [services, setServices] = useState<Service[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [whatIDo, setWhatIDo] = useState<WhatIDoItem[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    db.getSettings().then(setSettings);
    db.getServices().then(data => setServices(data.slice(0, 3)));
    db.getTestimonials().then(setTestimonials);
    db.getWhatIDo().then(setWhatIDo);
    db.getPortfolio().then(setProjects);
  }, []);

  const whatsappLink = settings?.whatsapp 
    ? `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}` 
    : '#';

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-24 pb-12 md:pt-32 md:pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 to-white/80 dark:from-black dark:via-black/95 dark:to-black/80 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
            alt="Digital Creativity Background" 
            fetchPriority="high"
            className="w-full h-full object-cover opacity-30"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full py-12 lg:py-0">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="lg:col-span-5"
            >
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight text-gray-900 dark:text-white">
                {settings?.heroHeadline || 'Transforming Ideas Into Stunning Designs & AI Websites'}
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl leading-relaxed">
                {settings?.heroSubheadline || 'We help businesses, brands, and entrepreneurs stand out through professional graphics design, modern websites, branding, and digital innovation.'}
              </p>
              <div className="flex flex-wrap gap-4">
                <Button as="a" href={`${whatsappLink}?text=Hello,%20I%20would%20like%20to%20hire%20you%20for%20a%20project.`} target="_blank" rel="noreferrer">
                  Hire Me
                </Button>
                <Button as="a" href={whatsappLink} target="_blank" rel="noreferrer" variant="outline">
                  Chat on WhatsApp
                </Button>
                <Button as={Link} to="/training" variant="secondary">
                  Learn AI Web Design
                </Button>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative mt-12 lg:mt-0 w-full lg:col-span-7"
            >
              <div className="absolute inset-0 bg-red-600/20 blur-3xl rounded-full" />
              <img 
                src="https://i.ibb.co/Z6hQdsFZ/20260623-172115.jpg" 
                alt="Creative Professional Workspace" 
                fetchPriority="high"
                className="relative z-10 rounded-2xl shadow-2xl border border-white/10 w-full object-cover min-h-[500px] md:min-h-[600px] lg:min-h-[700px]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio Preview */}
      <Section id="portfolio-preview" className="bg-white dark:bg-black border-t border-b border-gray-200 dark:border-white/5">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Our Portfolio</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Explore some of our best work and success stories.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {projects.slice(0, 6).map(project => (
            <div key={project.id} className="bg-gray-50 dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden group hover:border-red-600/30 transition-all shadow-sm dark:shadow-none">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Link to={`/portfolio?category=${encodeURIComponent(project.category)}`} className="bg-white text-black px-4 py-2 rounded-full font-medium text-sm hover:bg-gray-200 transition-colors">
                    View Project
                  </Link>
                </div>
              </div>
              <div className="p-5">
                <span className="text-xs font-semibold text-red-600 uppercase tracking-wider mb-2 block">{project.category}</span>
                <h3 className="font-bold text-xl text-gray-900 dark:text-white">{project.title}</h3>
                {project.description && (
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">{project.description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center">
          <Button as={Link} to="/portfolio" variant="outline" className="group">
            View Complete Portfolio 
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </Section>

      {/* What I Do Section */}
      <Section id="what-i-do" className="bg-gray-50 dark:bg-[#080808] border-t border-b border-gray-200 dark:border-white/5">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">What I Do</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            From graphics, branding, and logo design to photography, videography, video edits, AI web design, and specialized project writing for medical students.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {whatIDo.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5, type: 'spring', stiffness: 100 }}
              className="bg-white dark:bg-[#0f0f0f] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden flex flex-col group hover:border-red-600/40 dark:hover:border-red-600/40 transition-all duration-300 shadow-lg"
            >
              <Link to={`/portfolio?category=${encodeURIComponent(item.title)}`} className="block relative h-56 overflow-hidden bg-gray-200 dark:bg-black cursor-pointer">
                <motion.img 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  src={item.imageUrl} 
                  alt={item.title} 
                  loading="lazy"
                  className="w-full h-full object-cover" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-[#0f0f0f] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium border border-gray-200 dark:border-white/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center space-x-1 text-gray-900 dark:text-white">
                  <span>View Portfolio</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <Link to={`/portfolio?category=${encodeURIComponent(item.title)}`} className="block">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-red-600 transition-colors">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm mb-6">
                    {item.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-gray-200 dark:border-white/5 mt-auto">
                  <a
                    href={settings?.whatsapp ? `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi Uni9ja Media, I am interested in hiring you for ${item.title}.`)}` : '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full block"
                  >
                    <Button variant="outline" className="w-full border-gray-300 dark:border-white/10 text-gray-700 dark:text-white hover:border-red-600 hover:text-white hover:bg-red-600 dark:hover:border-red-500 dark:hover:text-red-500 dark:hover:bg-red-500/10 group/btn transition-all duration-300">
                      Hire Me
                    </Button>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Services Preview */}
      <Section id="services-preview" className="bg-gray-100 dark:bg-[#050505]">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Our Premium Services</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Elevate your brand with our comprehensive digital solutions.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
              className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/5 p-8 rounded-2xl hover:border-red-600/30 transition-all group shadow-sm dark:shadow-none"
            >
              <h3 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white group-hover:text-red-600 dark:group-hover:text-red-500 transition-colors">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 min-h-[48px]">{service.description}</p>
              
              <div className="mb-8">
                {service.promoEnabled && service.promoPrice ? (
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{service.promoPrice}</span>
                    <span className="text-sm text-gray-500 line-through">{service.originalPrice}</span>
                  </div>
                ) : (
                  <span className="text-2xl font-bold text-gray-900 dark:text-white">{service.originalPrice}</span>
                )}
              </div>
              
              <Button 
                as="a" 
                href={`${whatsappLink}?text=Hello,%20I%20am%20interested%20in%20your%20${encodeURIComponent(service.title)}%20service.`}
                target="_blank"
                rel="noreferrer"
                variant="outline" 
                className="w-full group-hover:bg-red-600 group-hover:text-white group-hover:border-red-600"
              >
                Request Service
              </Button>
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Button as={Link} to="/services" variant="secondary" className="group">
            View All Services 
            <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </Section>

      {/* Why Choose Us */}
      <Section id="why-choose-us" className="bg-white dark:bg-black">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6 text-gray-900 dark:text-white">Why Choose BENNY GRACE CREATIVES?</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
              We don't just design; we create digital experiences that resonate with your audience and drive measurable growth for your business.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {['Professional Delivery', 'Creative Solutions', 'Affordable Pricing', 'Fast Turnaround', 'Modern Technology', 'Dedicated Support'].map((feature, i) => (
                <div key={i} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-red-600 w-6 h-6 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent blur-3xl rounded-full" />
            <img 
              src={settings?.whyChooseUsImage === 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80' ? 'https://i.ibb.co/GfnZRNW8/20260623-172216.jpg' : (settings?.whyChooseUsImage || "https://i.ibb.co/GfnZRNW8/20260623-172216.jpg")} 
              alt="Team Collaboration" 
              loading="lazy"
              className="relative z-10 rounded-2xl border border-gray-200 dark:border-white/10 w-full object-cover aspect-[4/3] shadow-lg dark:shadow-none"
            />
          </div>
        </div>
      </Section>

      {/* Testimonials */}
      <Section id="testimonials" className="bg-gray-50 dark:bg-[#050505]">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">Client Success Stories</h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Hear from brands that have transformed their digital presence with us.</p>
        </div>
        
        {testimonials.filter(t => t.status === 'approved' || !t.status).length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {testimonials.filter(t => t.status === 'approved' || !t.status).map((test, index) => (
              <motion.div
                key={test.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white dark:bg-black border border-gray-200 dark:border-white/10 p-8 rounded-2xl relative shadow-sm dark:shadow-none flex flex-col"
              >
                <div className="text-red-600 mb-6 text-4xl font-serif">"</div>
                <p className="text-gray-700 dark:text-gray-300 mb-8 text-lg italic relative z-10 flex-1">{test.text}</p>
                <div className="flex items-center space-x-4 mt-auto">
                  {test.imageUrl ? (
                    <img src={test.imageUrl} alt={test.name} loading="lazy" className="w-12 h-12 rounded-full object-cover border border-gray-200 dark:border-white/10" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 flex items-center justify-center">
                      <span className="text-xl font-bold text-gray-500">{test.name.charAt(0)}</span>
                    </div>
                  )}
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{test.name}</h4>
                    <p className="text-sm text-red-600 dark:text-red-500">
                      {test.role}
                      {test.company && <span> @ {test.company}</span>}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 mb-12">
            <p className="text-gray-500">No reviews yet.</p>
          </div>
        )}

        <div className="max-w-2xl mx-auto mt-8">
          <ReviewForm />
        </div>
      </Section>

      {/* CTA Section */}
      <Section id="cta" className="relative text-center bg-white dark:bg-black">
        <div className="absolute inset-0 bg-red-600/5 blur-[100px]" />
        <div className="relative z-10 max-w-3xl mx-auto bg-gradient-to-b from-gray-50 to-gray-100 dark:from-[#111] dark:to-black border border-gray-200 dark:border-white/10 p-12 md:p-20 rounded-3xl shadow-xl dark:shadow-none">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900 dark:text-white">Ready To Elevate Your Brand?</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10">
            Let's collaborate to build something extraordinary. Your vision, our expertise.
          </p>
          <Button 
            size="lg" 
            as="a" 
            href={`${whatsappLink}?text=Hello,%20I%20am%20ready%20to%20start%20my%20project.`}
            target="_blank"
            rel="noreferrer"
          >
            Start Your Project
          </Button>
        </div>
      </Section>
    </div>
  );
}
