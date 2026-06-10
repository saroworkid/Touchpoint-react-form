import React from 'react';
import './SuccessPage.css';

function SuccessPage({ isOpen, onClose }) {

  // Close modal when clicking on background overlay
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className={`modal-overlay ${isOpen ? 'active' : ''}`}
      id="successModal"
      onClick={handleOverlayClick}
    >
      <div className="success-card">
        <div className="success-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3>Submission Successful!</h3>
        <p>Your inquiry has been successfully captured and logged in the console array.</p>
        <button className="ok-btn" id="closeSuccessBtn" onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
}

export default SuccessPage;
