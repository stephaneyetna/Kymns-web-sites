// Mock data for frontend-only implementation
// This will be replaced with actual API calls in backend integration

export const mockContactSubmit = async (formData) => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Contact form submitted (MOCK):', formData);
      // Store in localStorage for demo purposes
      const existingContacts = JSON.parse(localStorage.getItem('kymnscorp-contacts') || '[]');
      existingContacts.push({
        ...formData,
        id: Date.now(),
        timestamp: new Date().toISOString()
      });
      localStorage.setItem('kymnscorp-contacts', JSON.stringify(existingContacts));
      
      resolve({ success: true });
    }, 1500);
  });
};

// Mock function to retrieve contact submissions
export const mockGetContacts = () => {
  const contacts = JSON.parse(localStorage.getItem('kymnscorp-contacts') || '[]');
  return contacts;
};
