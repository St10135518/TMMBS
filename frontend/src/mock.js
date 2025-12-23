// Mock data and functions for frontend-only implementation
// This will be replaced with actual backend API calls later

export const mockSubmitContactForm = async (formData) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  console.log('Contact form submitted:', formData);
  
  // Store in browser localStorage for demo purposes
  const existingContacts = JSON.parse(localStorage.getItem('tmmbs_contacts') || '[]');
  const newContact = {
    ...formData,
    id: Date.now(),
    submittedAt: new Date().toISOString()
  };
  existingContacts.push(newContact);
  localStorage.setItem('tmmbs_contacts', JSON.stringify(existingContacts));
  
  return { success: true, message: 'Contact form submitted successfully' };
};

export const mockSubscribeNewsletter = async (email) => {
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  console.log('Newsletter subscription:', email);
  
  // Store in browser localStorage for demo purposes
  const existingSubscribers = JSON.parse(localStorage.getItem('tmmbs_newsletter') || '[]');
  const newSubscriber = {
    email,
    id: Date.now(),
    subscribedAt: new Date().toISOString()
  };
  existingSubscribers.push(newSubscriber);
  localStorage.setItem('tmmbs_newsletter', JSON.stringify(existingSubscribers));
  
  return { success: true, message: 'Successfully subscribed to newsletter' };
};

// Function to get all stored contacts (for demo purposes)
export const getMockContacts = () => {
  return JSON.parse(localStorage.getItem('tmmbs_contacts') || '[]');
};

// Function to get all newsletter subscribers (for demo purposes)
export const getMockNewsletterSubscribers = () => {
  return JSON.parse(localStorage.getItem('tmmbs_newsletter') || '[]');
};