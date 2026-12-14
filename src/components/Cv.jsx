import { CvSection } from '../CvSection.jsx';

export function Cv({ sections, data, onClick }) {
  const generalInfo = sectionInfo(0);
  const educationInfo = sectionInfo(1);
  const workInfo = sectionInfo(2);

  function sectionInfo(sectionIdx) {
    const section = sections[sectionIdx];
    return section.fields.map(field =>
      <div key={field} className="cv-field">
        <h3>{(field.charAt(0).toUpperCase() + field.slice(1)).replaceAll("_", " ")}: </h3>
        <p>{data[field]}</p>
      </div>
    );
  };

  return (
    <div>
      <h1>Your Cv</h1>
      <CvSection title={sections[0].title}>
        {generalInfo}
      </CvSection>
      <hr />
      <CvSection title={sections[1].title}>
        {educationInfo}
      </CvSection>
      <hr />
      <CvSection title={sections[2].title}>
        {workInfo}
      </CvSection>
      <button onClick={onClick}>Edit</button>
    </div>
  );
};