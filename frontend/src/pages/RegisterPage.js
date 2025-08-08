import React from 'react';
import { useForm } from 'react-hook-form';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = async data => {
    if (data.password !== data.confirmPassword) {
      alert("Passwords don't match");
      return;
    }
    const success = await registerUser(data.email, data.password);
    if (success) {
      navigate('/login');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-16 p-6 border rounded shadow">
      <h2 className="text-2xl mb-4 text-center font-bold">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          type="email"
          placeholder="Email"
          {...register('email', { required: true })}
        />
        <input
          className="w-full p-2 border rounded"
          type="password"
          placeholder="Password"
          {...register('password', { required: true, minLength: 6 })}
        />
        <input
          className="w-full p-2 border rounded"
          type="password"
          placeholder="Confirm Password"
          {...register('confirmPassword', { required: true })}
        />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
          Register
        </button>
      </form>
      <p className="mt-4 text-center">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-700 hover:underline">
          Login here
        </Link>
      </p>
    </div>
  );
}

