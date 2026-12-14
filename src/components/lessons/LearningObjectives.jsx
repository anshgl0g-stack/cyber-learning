const LearningObjectives = ({ objectives }) => {
  return (
    <section className="learning-objectives mb-8 p-6 rounded-xl bg-[var(--color-accent-primary-light)] border border-[var(--color-accent-primary)]/30" aria-labelledby="objectives-title">
      <h2 id="objectives-title" className="flex items-center gap-2 text-[var(--color-accent-primary)] text-xl font-semibold mb-4">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
        أهداف التعلم
      </h2>
      <ul className="space-y-2" role="list">
        {objectives.map((objective, index) => (
          <li key={index} className="flex items-start gap-3">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[var(--color-accent-primary)]/20 flex items-center justify-center text-[var(--color-accent-primary)] text-sm font-medium">
              {index + 1}
            </span>
            <span className="text-[var(--color-text-secondary)]">{objective}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default LearningObjectives;