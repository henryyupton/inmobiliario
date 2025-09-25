import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PrivacyPolicy } from '../../types';

const PrivacyPolicyForm: React.FC = () => {
  const navigate = useNavigate();
  const [policy, setPolicy] = useState<Partial<PrivacyPolicy>>({
    content: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchPolicy = async () => {
      try {
        const response = await fetch('http://localhost:3001/api/content/privacy-policy');
        if (response.ok) {
          const data = await response.json();
          setPolicy(data);
        } else {
          setError('Failed to fetch privacy policy');
        }
      } catch (error) {
        setError('Failed to connect to the server');
      }
    };
    fetchPolicy();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPolicy((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const response = await fetch('http://localhost:3001/api/content/privacy-policy', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(policy),
      });

      if (response.ok) {
        setSuccess('Privacy policy updated successfully!');
      } else {
        const errorData = await response.json();
        setError(errorData.message || 'Failed to update privacy policy');
      }
    } catch (error) {
      setError('Failed to connect to the server');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Privacy Policy Editor</h2>
      {error && <div className="text-red-500 mb-4">{error}</div>}
      {success && <div className="text-green-500 mb-4">{success}</div>}
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-md">
        <div className="mb-4">
          <label htmlFor="content" className="block text-sm font-medium text-gray-700">Policy Content</label>
          <textarea id="content" name="content" value={policy.content || ''} onChange={handleChange} placeholder="Enter privacy policy content" className="w-full mt-1 p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50 text-gray-900" rows={15}></textarea>
        </div>
        <div className="flex justify-end">
          <button type="button" onClick={() => navigate(-1)} className="mr-4 px-4 py-2 font-semibold text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300">
            Retroceder
          </button>
          <button type="submit" className="px-4 py-2 font-semibold text-white bg-blue-800 rounded-md hover:bg-blue-900">Save Policy</button>
        </div>
      </form>
    </div>
  );
};

export default PrivacyPolicyForm;
