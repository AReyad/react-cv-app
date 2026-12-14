export function CvSection({title, children}) {
  return (
    <section className="cv-section">
      <h2>{title}:</h2>
      {children}
    </section>
  )
};