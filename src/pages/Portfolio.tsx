import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Section, Button } from '../components/ui';
import { db } from '../lib/db';
import { Project, SiteSettings, WhatIDoItem } from '../types';
import SEO from '../components/SEO';

export default function Portfolio() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<WhatIDoItem[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  
  const currentCategory = searchParams.get('category') || 'All';

  useEffect(() => {
    db.getPortfolio().then(setProjects);
    db.getSettings().then(setSettings);
    db.getWhatIDo().then(setCategories);
  }, []);

  const whatsappLink = settings?.whatsapp 
    ? `https://wa.me/${settings.whatsapp.replace(/\D/g, '')}` 
    : '#';

  const filteredProjects = currentCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === currentCategory);

  return (
    <div>
      <SEO 
        title="Portfolio" 
        description="Explore some of our best work and success stories in our portfolio."
      />
      <div className="bg-gray-50 dark:bg-[#050505] py-16 border-b border-gray-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6 text-gray-900 dark:text-white">Our Portfolio</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Explore some of our best work and success stories.
          </p>
        </div>
      </div>

      <Section>
        {/* Categories Filter */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          <button
            onClick={() => setSearchParams({})}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              currentCategory === 'All'
                ? 'bg-red-600 text-white'
                : 'bg-black/5 dark:bg-white/5 text-gray-700 dark:text-gray-400 hover:bg-black/10 dark:hover:bg-white/10 hover:text-black dark:hover:text-white'
            }`}
          >
            All Projects
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSearchParams({ category: cat.title })}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                currentCategory === cat.title
                  ? 'bg-red-600 text-white'
                  : 'bg-black/5 dark:bg-white/5 text-gray-700 dark:text-gray-400 hover:bg-black/10 dark:hover:bg-white/10 hover:text-black dark:hover:text-white'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-600 dark:text-gray-400 text-lg">No projects added yet for this category. Check back soon!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 rounded-2xl overflow-hidden group shadow-sm dark:shadow-none">
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-white/40 dark:bg-black/40 group-hover:bg-transparent transition-colors z-10" />
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8">
                  <span className="text-sm font-medium text-red-600 dark:text-red-500 mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900 dark:text-white">{project.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">{project.description}</p>
                  
                  <div className="flex space-x-4">
                    <Button 
                      as="a" 
                      href={`${whatsappLink}?text=Hello,%20I%20love%20your%20project:%20${encodeURIComponent(project.title)}.%20I%20would%20like%20to%20hire%20you.`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1"
                    >
                      Hire Me
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </Section>
    </div>
  );
}
