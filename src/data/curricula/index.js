import { cybersecurityFoundations } from './cybersecurity-foundations';

export const curricula = [
  cybersecurityFoundations
];

export const getCurriculumById = (id) => curricula.find(c => c.id === id);
export const getAvailableCurricula = () => curricula.filter(c => c.status === 'available');
export const getPlannedCurricula = () => [];
