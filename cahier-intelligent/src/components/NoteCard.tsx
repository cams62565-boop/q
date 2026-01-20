import React from 'react';
import { Note } from '../types';

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <h3 className="text-lg font-semibold text-gray-800 truncate">{note.title}</h3>
        <div className="flex space-x-2">
          <button
            onClick={() => onEdit(note)}
            className="text-blue-500 hover:text-blue-700 text-sm"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="text-red-500 hover:text-red-700 text-sm"
          >
            🗑️
          </button>
        </div>
      </div>
      <p className="text-gray-600 text-sm mb-2 line-clamp-3">{note.content}</p>
      <div className="flex justify-between items-center text-xs text-gray-500">
        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">
          {note.category}
        </span>
        <span>{note.updatedAt.toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default NoteCard;