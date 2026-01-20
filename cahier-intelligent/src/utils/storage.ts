import { Note } from '../types';

const STORAGE_KEY = 'cahier-intelligent-notes';

export const saveNotes = (notes: Note[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des notes:', error);
  }
};

export const loadNotes = (): Note[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      // Convertir les dates string en objets Date
      return parsed.map((note: any) => ({
        ...note,
        createdAt: new Date(note.createdAt),
        updatedAt: new Date(note.updatedAt),
      }));
    }
  } catch (error) {
    console.error('Erreur lors du chargement des notes:', error);
  }
  return [];
};

export const getCategories = (notes: Note[]): string[] => {
  const categories = new Set(notes.map(note => note.category));
  return Array.from(categories).sort();
};