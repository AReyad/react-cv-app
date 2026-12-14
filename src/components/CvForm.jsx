import { Input } from './Input.jsx';
import { FormSection } from './FormSection.jsx';

export function CvForm({ onSubmit, sections, data}) {
  return(
    <form onSubmit={onSubmit}>

      <FormSection title={sections[0].title}>
        <Input type="text" name="full_name" placeholder="Full name" data={data}/>
        <Input type="email" name="email" placeholder="Email" data={data} />
        <Input type="tel" name="phone" placeholder="Phone number"  data={data}/>
      </FormSection>

      <FormSection title={sections[1].title}>
        <Input type="text" name="school_name" placeholder="School name"  data={data}/>
        <Input type="text" name="study_field" placeholder="Study field"  data={data}/>
        <Input type="date" name="school_start_date" placeholder="Start date"  data={data}/>
        <Input type="date" name="school_end_date" placeholder="Graduate date"  data={data}/>
      </FormSection>

      <FormSection title={sections[2].title}>
        <Input type="text" name="company_name" placeholder="Company name"  data={data}/>
        <Input type="text" name="position_title" placeholder="Position title"  data={data}/>
        <Input type="text" name="responsibilities" placeholder="Responsibilities"  data={data}/>
        <Input type="date" name="work_start_date" placeholder="Start date"  data={data}/>
        <Input type="date" name="work_end_date" placeholder="Graduate date"  data={data}/>
      </FormSection>

      <button>Submit</button>
    </form>
  )
};