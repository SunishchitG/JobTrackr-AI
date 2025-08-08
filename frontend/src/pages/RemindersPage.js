import React, { useEffect, useState } from 'react';
import api from '../api/api';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';

export default function RemindersPage() {
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { register, handleSubmit, reset } = useForm();

  const fetchReminders = async () => {
    try {
      const { data } = await api.get('/api/reminders');
      setReminders(data);
    } catch {
      toast.error('Failed to load reminders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReminders();
  }, []);

  const onSubmit = async data => {
    try {
      await api.post('/api/reminders', data);
      toast.success('Reminder created');
      reset();
      fetchReminders();
    } catch {
      toast.error('Failed to create reminder');
    }
  };

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Reminders</h1>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mb-6 border p-4 rounded bg-gray-50">
        <input
          type="email"
          placeholder="Reminder Email"
          {...register('email', { required: true })}
          className="w-full p-2 border rounded"
        />
        <input
          type="datetime-local"
          {...register('reminderDate', { required: true })}
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Message (optional)"
          {...register('message')}
          className="w-full p-2 border rounded"
        />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Add Reminder
        </button>
      </form>

      {loading ? (
        <p>Loading reminders...</p>
      ) : reminders.length === 0 ? (
        <p>No reminders created yet.</p>
      ) : (
        <ul className="space-y-4">
          {reminders.map(reminder => (
            <li key={reminder._id} className="border p-4 rounded bg-white shadow">
              <p><strong>Email:</strong> {reminder.email}</p>
              <p>
                <strong>Date:</strong> {new Date(reminder.reminderDate).toLocaleString()}
              </p>
              <p><strong>Message:</strong> {reminder.message || '—'}</p>
              <p><strong>Sent:</strong> {reminder.sent ? 'Yes' : 'No'}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
