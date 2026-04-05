export const formatMarkdown = (text) => {
  if (!text) return '';
  return text.replace(/\n/g, '<br/>');
};

export const extractErrorMessage = (error) => {
  return error?.response?.data?.detail || error?.message || 'An unexpected error occurred.';
};

export const getFileSummary = (files) => {
  const count = files?.length || 0;
  if (count === 0) return 'No PDFs uploaded yet. Add one or more PDFs to enrich the research.';
  return `${count} PDF${count > 1 ? 's' : ''} selected for context`;
};
