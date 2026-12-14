export function Input({type, name, placeholder, section, data, required = true}) {

  return (
    <>
    <div>
      <label htmlFor={name}>{placeholder}: </label>
      <input id={name} name={name} type={type} placeholder={placeholder} data-section={section} defaultValue={data[name]} required={required}/>
    </div>
    </>
  )
};