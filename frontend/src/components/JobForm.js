import React from 'react';
import { useForm } from 'react-hook-form';

export default function JobForm({ onSubmit }) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      company: '',
      title: '',
      deadline: '',
      stage: 'Applied',
    },
  });

  function submit(data) {
    onSubmit(data);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="mb-6 p-4 border rounded space-y-4 bg-gray-50">
      <input
        type="text"
        placeholder="Company"
        {...register('company', { required: true })}
        className="w-full p-2 border rounded"
      />
      <input
        type="text"
        placeholder="Job Title"
        {...register('title', { required: true })}
        className="w-full p-2 border rounded"
      />
      <input
        type="date"
        placeholder="Deadline"
        {...register('deadline', { required: true })}
        className="w-full p-2 border rounded"
      />
      <select {...register('stage')} className="w-full p-2 border rounded">
        <option value="Applied">Applied</option>
        <option value="Phone Screen">Phone Screen</option>
        <option value="Interview">Interview</option>
        <option value="Offer">Offer</option>
        <option value="Rejected">Rejected</option>
      </select>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full">
        Save Job
      </button>
    </form>
  );
}
