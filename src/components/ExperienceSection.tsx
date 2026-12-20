import { jobs } from '../data/content';
import { TechLogo } from './TechLogo';

export function ExperienceSection() {
  return (
    <section id="experience" className="wrapper" aria-labelledby="workhead">
      <div className="section-head">
        <h2 id="workhead">Work experience</h2>
      </div>
      <div className="jobs">
        {jobs.map((job) => (
          <article className="job" key={job.company}>
            <div className="job-head">
              <a className="company company-link" href={job.url} target="_blank" rel="noopener noreferrer" aria-label={`${job.company} website`}>
                <span className={`company-mark ${job.mark}`}>
                  <img src={job.logo} alt={job.logoAlt} className="company-logo" loading="lazy" />
                </span>
                <h3>{job.company}</h3>
              </a>
              <span className="dates">{job.dates}</span>
            </div>
            <h4>{job.title}</h4>
            <p>{job.summary}</p>
            <details>
              <summary>
                <span className="more">View tech stack</span>
                <span className="less">Hide tech stack</span>
              </summary>
              <dl className="stack">
                {job.stack.map((group) => (
                  <div key={group.label}>
                    <dt>{group.label}</dt>
                    <dd>
                      {group.items.map((tech) => (
                        <TechLogo key={`${job.company}-${group.label}-${tech.id}`} tech={tech} />
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </details>
          </article>
        ))}
      </div>
    </section>
  );
}
