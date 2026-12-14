import './App.css';
import { CvForm } from './components/CvForm.jsx';
import { Cv } from './components/Cv.jsx';
import { sections } from './components/CvSectionsData.jsx';
import { useState } from 'react';

function App() {
  const [ isSubmited, setIsSubmited ] = useState(false);
  const [ formData, setFormData ] = useState({});

  function handleSubmission(e) {
    e.preventDefault();
    setFormData(Object.fromEntries(new FormData(e.currentTarget)));
    setIsSubmited(true);
  };

  return (
    <>
    {isSubmited ? <Cv data={formData} sections={sections} onClick={() => setIsSubmited(false)} />
    : <CvForm onSubmit={handleSubmission} data={formData} sections={sections}/>
    }
    </>
  )
};

export default App
