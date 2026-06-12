export const handleApiError = (error) => {
  if (error.response && error.response.data) {
    const data = error.response.data;
    if (data.error && data.error.message) {
      return data.error.message;
    }
    if (data.message) {
      return data.message;
    }
  }
  
  if (error.message) {
    return error.message;
  }
  
  return "An unexpected error occurred. Please try again.";
};
