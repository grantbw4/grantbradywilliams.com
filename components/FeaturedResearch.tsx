import Image from 'next/image'

const projects = [
  {
    repo: '2026-midterms-forecast',
    page: 'review.html',
    title: 'How did my 2026 midterms forecast do?',
    image: 'house-history.svg',
    alt: 'Median Democratic House seats and the 90% forecast interval over time',
    description: 'I simulated 470 races and compared my Election Day forecast with the results. My House estimate came within six seats. A closer look at district margins exposed a problem with how I measured partisan lean.',
    tools: 'Python · Bayesian forecasting · Backtesting',
  },
  {
    repo: 'texting-ban-did',
    page: '',
    title: 'Do handheld device bans save lives?',
    image: 'effects.png',
    alt: 'Traffic fatality estimates and simultaneous uncertainty bands by year from adoption',
    description: 'I compared 20 states that adopted primary enforcement laws with 26 that had no such law during the study. The estimated change in deaths per mile was small, with room for effects in either direction.',
    tools: 'Python · Difference-in-differences · Policy evaluation',
  },
  {
    repo: 'Regression_Discontinuity_RT',
    page: '',
    title: 'Is 60% on Rotten Tomatoes worth more than 59%?',
    image: 'films.png',
    alt: 'Opening weekend revenue around the 60% Fresh threshold',
    description: 'I matched box office receipts with movie ratings to look for a jump at the Fresh cutoff. Explore individual films and see how much the answer depends on when reviews arrive.',
    tools: 'Python · Regression discontinuity · Data matching',
  },
]

export default function FeaturedResearch() {
  return (
    <>
      {projects.map(project => {
        const url = 'https://grantbw4.github.io/' + project.repo + '/' + project.page
        return (
          <article key={project.repo} className="grid items-center gap-5 rounded-lg bg-surface p-5 sm:grid-cols-[32%_1fr] sm:p-6">
            <Image src={'/images/' + project.image} alt={project.alt} width={640} height={320}
              className="w-full rounded-md bg-white object-contain" unoptimized />
            <div>
              <h3 className="text-xl font-semibold leading-tight"><a href={url} className="hover:text-accent">{project.title}</a></h3>
              <p className="my-3 text-text-secondary">{project.description}</p>
              <p className="text-sm text-text-secondary">{project.tools}</p>
              <div className="mt-4 flex flex-wrap gap-5 text-sm font-semibold text-accent">
                <a href={url} className="hover:underline">Read analysis ↗</a>
                <a href={'https://github.com/grantbw4/' + project.repo} className="hover:underline">View code ↗</a>
              </div>
            </div>
          </article>
        )
      })}
    </>
  )
}
