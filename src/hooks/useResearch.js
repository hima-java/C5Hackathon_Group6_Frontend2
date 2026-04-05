import { useState, useCallback } from 'react';
import { investigate } from '../api/researchApi';

export const useResearch = () => {
  const [query, setQuery] = useState('');
  const [openRouterKey, setOpenRouterKey] = useState('');
  const [tavilyKey, setTavilyKey] = useState('');
  const [maxHops, setMaxHops] = useState(2);
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  const handleFilesChange = useCallback((event) => {
    setFiles(Array.from(event.target.files || []));
  }, []);

  const submitResearch = useCallback(async () => {
    if (!query.trim()) {
      setError('Please enter a research question.');
      return;
    }
    if (!openRouterKey.trim()) {
      setError('OpenRouter API key is required to run the investigation.');
      return;
    }

    const formData = new FormData();
    formData.append('query', query.trim());
    formData.append('openrouter_api_key', openRouterKey.trim());
    formData.append('tavily_api_key', tavilyKey.trim());
    formData.append('max_hops', maxHops.toString());

    files.forEach((file) => {
      formData.append('files', file, file.name);
    });

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await investigate(formData);
      setResult(response.data);
    } catch (err) {
      const message = err?.response?.data?.detail || err?.message || 'Unexpected error.';
      setError(`Failed to run investigation: ${message}`);
    } finally {
      setLoading(false);
    }
  }, [query, openRouterKey, tavilyKey, maxHops, files]);

  const resetForm = useCallback(() => {
    setQuery('');
    setTavilyKey('');
    setFiles([]);
    setResult(null);
    setError('');
  }, []);

  return {
    query,
    setQuery,
    openRouterKey,
    setOpenRouterKey,
    tavilyKey,
    setTavilyKey,
    maxHops,
    setMaxHops,
    files,
    setFiles: handleFilesChange,
    loading,
    error,
    result,
    submitResearch,
    resetForm,
  };
};
