import type { Topic } from '../data/mockTopics';

interface TopicCardProps {
  topic: Topic;
}

export function TopicCard({ topic }: TopicCardProps) {
  return (
    <article className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-base font-bold leading-snug text-slate-900">
          {topic.title}
        </h2>

        {topic.isPopular && (
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-semibold text-amber-700 ring-1 ring-amber-200/80">
            <span aria-hidden="true">★</span>
            Popular
          </span>
        )}
      </div>

      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
        {topic.summary}
      </p>

      <div className="mt-3 flex items-center gap-1.5 text-xs font-medium text-amber-800">
        <svg
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-amber-700"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 7v14" />
          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
        </svg>
        <span>{topic.lawReference}</span>
      </div>
    </article>
  );
}