import React, { useState, useEffect } from 'react';
import NoteCard from './components/NoteCard';
import SearchBar from './components/SearchBar';
import NoteEditor from './components/NoteEditor';
import { Note } from './types';
import { saveNotes, loadNotes, getCategories } from './utils/storage';

const App: React.FC = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [filteredNotes, setFilteredNotes] = useState<Note[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  useEffect(() => {
    const loadedNotes = loadNotes();
    setNotes(loadedNotes);
  }, []);

  useEffect(() => {
    let filtered = notes;

    if (searchTerm) {
      filtered = filtered.filter(note =>
        note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(note => note.category === selectedCategory);
    }

    setFilteredNotes(filtered);
  }, [notes, searchTerm, selectedCategory]);

  const handleSaveNote = (note: Note) => {
    const updatedNotes = editingNote
      ? notes.map(n => n.id === note.id ? note : n)
      : [...notes, note];

    setNotes(updatedNotes);
    saveNotes(updatedNotes);
    setIsEditorOpen(false);
    setEditingNote(null);
  };

  const handleDeleteNote = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette note ?')) {
      const updatedNotes = notes.filter(note => note.id !== id);
      setNotes(updatedNotes);
      saveNotes(updatedNotes);
    }
  };

  const handleEditNote = (note: Note) => {
    setEditingNote(note);
    setIsEditorOpen(true);
  };

  const handleNewNote = () => {
    setEditingNote(null);
    setIsEditorOpen(true);
  };

  const categories = getCategories(notes);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Cahier Intelligent
          </h1>
          <p className="text-gray-600">
            Votre compagnon de prise de notes intelligent en Guinée
          </p>
        </header>

        <div className="flex justify-between items-center mb-6">
          <button
            onClick={handleNewNote}
            className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors flex items-center space-x-2"
          >
            <span>➕</span>
            <span>Nouvelle Note</span>
          </button>
          <div className="text-sm text-gray-600">
            {filteredNotes.length} note{filteredNotes.length !== 1 ? 's' : ''}
          </div>
        </div>

        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          categories={categories}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNotes.map(note => (
            <NoteCard
              key={note.id}
              note={note}
              onEdit={handleEditNote}
              onDelete={handleDeleteNote}
            />
          ))}
        </div>

        {filteredNotes.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Aucune note trouvée
            </h3>
            <p className="text-gray-500">
              {searchTerm || selectedCategory
                ? 'Essayez de modifier vos critères de recherche'
                : 'Commencez par créer votre première note'
              }
            </p>
          </div>
        )}

        <NoteEditor
          note={editingNote}
          onSave={handleSaveNote}
          onCancel={() => {
            setIsEditorOpen(false);
            setEditingNote(null);
          }}
          isOpen={isEditorOpen}
        />
      </div>
    </div>
  );
};

export default App;