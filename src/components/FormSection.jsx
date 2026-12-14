export function FormSection({title, children}) {
  return (
    <fieldset>
      <legend>{title}:</legend>
      {children}
    </fieldset>
  )
};