import React, { useState } from 'react';
import Homepage from './components/Homepage/Homepage.jsx';
import ContactPage from './components/ContactPage/ContactPage.jsx';
import SuccessPage from './components/SuccessPage/SuccessPage.jsx';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [submissionsList, setSubmissionsList] = useState([]);

  const handleOpenContact = () => {
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
  };

  const handleCloseSuccess = () => {
    setIsSuccessOpen(false);
  };

  const handleFormSubmit = (newSubmission) => {
    setSubmissionsList((prevList) => {
      const updatedList = [...prevList, newSubmission];
      console.log('Updated Submissions Array:', updatedList);
      return updatedList;
    });

    // Close contact modal
    setIsContactOpen(false);

    // Wait slightly for a smooth transition, then show success modal
    setTimeout(() => {
      setIsSuccessOpen(true);
    }, 300);
  };

  return (
    <div className="App">
      <Homepage onOpenContact={handleOpenContact} />
      
      <ContactPage 
        isOpen={isContactOpen} 
        onClose={handleCloseContact} 
        onSubmit={handleFormSubmit}
      />

      <SuccessPage 
        isOpen={isSuccessOpen} 
        onClose={handleCloseSuccess}
      />
    </div>
  );
}

export default App;
