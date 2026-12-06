import { resources } from '../content';

export default function Resources() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Where to go next</h1>
        <p className="muted mt-1 text-sm">
          Free outside resources for going deeper than this course does. Links open in a new tab; course platforms change
          their URLs, so search by name if one has moved.
        </p>
      </div>
      {resources.map((group) => (
        <section key={group.title} className="card">
          <h2 className="font-semibold">{group.title}</h2>
          <p className="muted mt-0.5 text-sm">{group.description}</p>
          <ul className="mt-3 space-y-3">
            {group.items.map((item) => (
              <li key={item.url}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="font-medium text-teal-700 underline underline-offset-2 dark:text-teal-300"
                >
                  {item.name}
                </a>
                <p className="mt-0.5 text-[15px] text-slate-700 dark:text-slate-300">{item.note}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
