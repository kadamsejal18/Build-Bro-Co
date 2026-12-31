import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PROJECT_CATEGORIES } from '../data/homeHelpers';
import { PROJECTS, ProjectCategory } from '../data/siteData';

export const ProjectsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All Projects' | ProjectCategory>(
    'All Projects'
  );

  const visibleProjects =
    selectedCategory === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <main>
      <PageHero
        eyebrow="OUR PORTFOLIO"
        title="ENGINEERED WORK ACROSS SECTORS."
        description="Explore documented completed & ongoing works from BUILD BRO CO. alongside clearly labeled sample sector showcases."
        image="/images/project-tower.jpg"
        breadcrumbLabel="Projects"
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* Category Filter Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#17191C]/12 pb-6 mb-10">
            <div className="flex flex-wrap gap-2">
              {PROJECT_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2.5 text-xs font-heading font-bold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F47721] text-white'
                        : 'bg-[#F5F5F2] text-[#17191C] hover:bg-[#17191C] hover:text-white'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#74777B]">
              Showing {visibleProjects.length} {visibleProjects.length === 1 ? 'Project' : 'Projects'}
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="group flex flex-col border border-[#17191C]/12 bg-[#F5F5F2] overflow-hidden"
              >
                <Link to={`/projects/${project.slug}`} className="relative overflow-hidden bg-[#17191C] block">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="bg-[#17191C]/90 px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.15em] text-white">
                      {project.category}
                    </span>
                    <span
                      className={`px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.15em] ${
                        project.isSample ? 'bg-[#F47721] text-white' : 'bg-white text-[#17191C]'
                      }`}
                    >
                      {project.isSample ? 'Sample Project' : project.status}
                    </span>
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-medium text-[#74777B] mb-2">
                      <MapPin className="h-3.5 w-3.5 text-[#F47721]" />
                      <span>{project.location}</span>
                    </div>
                    <h2 className="font-heading text-lg font-extrabold uppercase tracking-[0.02em] text-[#17191C] group-hover:text-[#F47721] transition-colors">
                      <Link to={`/projects/${project.slug}`}>{project.title}</Link>
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#55585C]">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#17191C]/10">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.15em] text-[#17191C] hover:text-[#F47721] transition-colors"
                    >
                      View Project Details
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
