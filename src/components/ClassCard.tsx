import type { ClassBatch } from "@/content/classes";

type ClassCardProps = {
  classBatch: ClassBatch;
};

export default function ClassCard({ classBatch }: ClassCardProps) {
  return (
    <article className="bg-surface-container-lowest rounded-2xl border border-outline-variant/30 sacred-glow p-stack-md flex flex-col gap-4">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-label-sm uppercase tracking-widest text-secondary mb-2">
            {classBatch.status}
          </p>
          <h3 className="font-headline-md text-headline-md text-on-background">
            {classBatch.title}
          </h3>
        </div>
        <span className="material-symbols-outlined text-secondary text-3xl">
          school
        </span>
      </div>
      <p className="text-on-surface-variant">{classBatch.description}</p>
      <div className="grid sm:grid-cols-3 gap-3">
        <div className="rounded-xl bg-surface-container p-4">
          <p className="font-label-sm uppercase text-outline mb-1">Schedule</p>
          <p className="text-sm text-on-surface">{classBatch.schedule}</p>
        </div>
        <div className="rounded-xl bg-surface-container p-4">
          <p className="font-label-sm uppercase text-outline mb-1">Mode</p>
          <p className="text-sm text-on-surface">{classBatch.mode}</p>
        </div>
        <div className="rounded-xl bg-surface-container p-4">
          <p className="font-label-sm uppercase text-outline mb-1">Focus</p>
          <p className="text-sm text-on-surface">{classBatch.focus}</p>
        </div>
      </div>
    </article>
  );
}
