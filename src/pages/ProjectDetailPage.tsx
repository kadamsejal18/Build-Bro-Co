import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, MapPin } from 'lucide-react';
import { PROJECTS } from '../data/siteData';

export const ProjectDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="bg-[#F4F6FA] pt-36 pb-28">
        <div className="mx-auto max-w-3xl px-5 text-center space-y-6">
          <h1 className="font-heading text-3xl font-extrabold uppercase text-[#141937]">
            Project Not Found
          </h1>
          <p className="text-[#4A5164]">
            The requested project record could not be located in our portfolio.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 bg-[#141937] px-7 py-4 text-xs font-heading font-bold uppercase tracking-[0.15em] text-white hover:bg-[#C8232C] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Projects
          </Link>
        </div>
      </main>
    );
  }

  const related = PROJECTS.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <main>
      {/* Hero */}
      <section className="relative bg-[#141937] pt-36 pb-20 lg:pt-44 lg:pb-24 overflow-hidden text-white">
        <div className="absolute inset-0">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141937] via-[#141937]/80 to-[#141937]/50" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-heading text-xs font-bold uppercase tracking-[0.16em] text-white/70 hover:text-[#C8232C] transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-5">
            <span className="bg-[#C8232C] px-3.5 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              {project.category}
            </span>
            <span className="border border-white/25 px-3.5 py-1 font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              {project.isSample ? 'Sample Portfolio Entry' : project.status}
            </span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-black uppercase tracking-[-0.02em] leading-[1.08] max-w-4xl">
            {project.title}
          </h1>

          <div className="mt-4 flex items-center gap-2 text-sm text-white/75">
            <MapPin className="h-4 w-4 text-[#C8232C]" />
            <span>{project.location}</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#F4F6FA] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8 space-y-8">
              <div className="border border-[#141937]/12 bg-[#141937] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>

              <div className="border border-[#141937]/12 bg-white p-8 sm:p-10 space-y-5">
                <h2 className="font-heading text-xl font-extrabold uppercase tracking-[0.04em] text-[#141937]">
                  Project Overview
                </h2>
                <p className="text-base leading-relaxed text-[#41495E]">{project.overview}</p>

                <div className="pt-6 border-t border-[#141937]/10">
                  <h3 className="font-heading text-sm font-extrabold uppercase tracking-[0.12em] text-[#141937] mb-4">
                    Executed Scope of Work
                  </h3>
                  <ul className="space-y-3">
                    {project.scopeOfWork.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-[#41495E]">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center bg-[#C8232C] text-white mt-0.5">
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Sidebar Specs */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="border border-[#141937]/12 bg-white p-8">
                <h2 className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#C8232C] mb-5">
                  Project Specifications
                </h2>
                <dl className="divide-y divide-[#141937]/10">
                  {project.specifications.map((spec) => (
                    <div key={spec.label} className="py-4">
                      <dt className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-[#626B80]">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-sm font-semibold text-[#141937]">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="bg-[#141937] p-8 text-white space-y-4">
                <p className="font-heading text-xs font-bold uppercase tracking-[0.18em] text-[#EC5D64]">
                  SIMILAR REQUIREMENT?
                </p>
                <h3 className="font-heading text-xl font-extrabold uppercase leading-snug">
                  REQUEST AN ESTIMATE FOR YOUR SITE.
                </h3>
                <p className="text-sm text-white/75 leading-relaxed">
                  Connect with our engineers to arrange an inspection and itemized scope estimate.
                </p>
                <Link
                  to="/contact#quote-form"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#C8232C] px-6 py-4 text-xs font-heading font-bold uppercase tracking-[0.15em] text-white hover:bg-[#A61B23] transition-colors"
                >
                  START YOUR PROJECT
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Related Projects */}
          <div className="mt-20 pt-14 border-t border-[#141937]/12">
            <h2 className="font-heading text-2xl font-extrabold uppercase tracking-tight text-[#141937] mb-8">
              MORE FROM OUR PORTFOLIO
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/projects/${rel.slug}`}
                  className="group border border-[#141937]/12 bg-white overflow-hidden"
                >
                  <img
                    src={rel.image}
                    alt={rel.title}
                    className="aspect-[16/10] w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="p-6">
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#C8232C]">
                      {rel.category}
                    </span>
                    <h3 className="mt-1 font-heading text-base font-extrabold uppercase text-[#141937] group-hover:text-[#C8232C] transition-colors">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
