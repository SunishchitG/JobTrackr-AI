import React, { useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';

export default function ResumeTailorPage() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescFile, setJobDescFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState('');

  const onSubmit = async e => {
    e.preventDefault();
    if (!resumeFile || !jobDescFile) {
      toast.error('Both files are required');
      return;
    }
    setLoading(true);
    setSuggestions('');
    try {
      const formData = new FormData();
      formData.append('resume', resumeFile);
      formData.append('jobDescription', jobDescFile);

      const { data } = await api.post('/api/resume/tailor', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setSuggestions(data.suggestions);
    } catch (error) {
      toast.error('Failed to get AI suggestions');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">AI Resume Tailoring</h1>
      <form onSubmit={onSubmit} className="space-y-4 mb-6">
        <div>
          <label className="block mb-1 font-semibold">Upload Resume</label>
          <input
            type="file"
            onChange={e => setResumeFile(e.target.files[0])}
            accept=".txt,.md,.doc,.docx,.pdf"
            required
            className="border p-2 w-full"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Upload Job Description</label>
          <input
            type="file"
            onChange={e => setJobDescFile(e.target.files[0])}
            accept=".txt,.md,.doc,.docx,.pdf"
            required
            className="border p-2 w-full"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
        >
          {loading ? 'Analyzing...' : 'Get Tailoring Suggestions'}
        </button>
      </form>
      {suggestions && (
        <div className="bg-gray-100 p-4 rounded whitespace-pre-wrap text-gray-800">
          <h2 className="font-semibold mb-2">AI Suggestions:</h2>
          {suggestions}
        </div>
      )}
    </div>
  );
}
