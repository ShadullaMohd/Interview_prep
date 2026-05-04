/**
 * Application constants
 */

export const ROLES = [
  { value: 'frontend', label: 'Frontend Developer' },
  { value: 'backend', label: 'Backend Developer' },
  { value: 'react', label: 'React Developer' },
];

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export const ROUTES = {
  HOME: '/',
  INTERVIEW: '/interview',
};
