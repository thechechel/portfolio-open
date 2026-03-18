import { useState, Fragment } from 'react';

interface Job {
  role: string;
  period: string;
  company: string;
  companyUrl?: string;
  description?: string;
  companyLogo?: string;
  iconColor?: string;
}

interface Props {
  jobs: Job[];
}

const fallbackColors = [
  'var(--p-brand-1)',
  'var(--p-brand-2)',
  'var(--p-brand-3)',
];

export function WorkHistory({ jobs }: Props) {
  const [expandedIndex, setExpandedIndex] = useState(0);

  return (
    <div className="flex h-fit flex-col rounded-xl bg-surface-neutral p-6">
      <div className="flex flex-col gap-6">
        {jobs.map((job, index) => {
          const isExpanded = expandedIndex === index;
          const color = job.iconColor || fallbackColors[index % fallbackColors.length];
          const isLast = index === jobs.length - 1;

          return (
            <Fragment key={index}>
              <div className="flex flex-col gap-4 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setExpandedIndex(isExpanded ? -1 : index)}
                  className="flex shrink-0 w-full items-start gap-4 text-left"
                >
                  {job.companyLogo ? (
                    <img
                      src={job.companyLogo}
                      alt={job.company}
                      width={40}
                      height={40}
                      className="h-10 w-10 shrink-0 rounded-lg object-cover"
                    />
                  ) : (
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
                      style={{ backgroundColor: color }}
                    >
                      <span className="text-[10px] font-bold text-fg-inverse">
                        {job.company.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <p className="text-base text-fg-neutral">{job.role}</p>
                    <div className="flex items-center gap-2 text-[13px]">
                      <span className="text-fg-neutral-subtle">{job.period}</span>
                      <span className="text-fg-link">•</span>
                      {job.companyUrl ? (
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-fg-link hover:underline"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {job.company}
                        </a>
                      ) : (
                        <span className="text-fg-link">{job.company}</span>
                      )}
                    </div>
                  </div>
                  <svg
                    className={`h-6 w-6 shrink-0 text-icon-neutral-subtle transition-transform ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                {job.description && (
                  <div
                    className={`overflow-hidden text-sm leading-5 text-fg-neutral-subtle whitespace-pre-line transition-all duration-500 ${
                      isExpanded
                        ? 'max-h-[500px] opacity-100'
                        : 'max-h-0 opacity-0'
                    }`}
                  >
                    {job.description}
                  </div>
                )}
              </div>
              {!isLast && <div className="h-px shrink-0 bg-edge-neutral" />}
            </Fragment>
          );
        })}
      </div>
    </div>
  );
}
