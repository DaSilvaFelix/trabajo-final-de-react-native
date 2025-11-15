// context/StorageContext.tsx

import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, ReactNode, useContext, useEffect, useState } from "react";
import { NewNoteData, Note, NoteUpdateData } from "../types";

interface StorageContextProps {
  notes: Note[];
  loading: boolean;
  addNote: (data: NewNoteData) => Promise<void>;
  updateNote: (id: string, data: NoteUpdateData) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  getNoteById: (id: string) => Note | undefined;
}

const STORAGE_KEY = "@PhotoNotesApp:notes";

const StorageContext = createContext<StorageContextProps | undefined>(undefined);

export const StorageProvider = ({ children }: { children: ReactNode }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);

  // Cargar notas al iniciar la app
  useEffect(() => {
    const loadNotes = async () => {
      try {
        setLoading(true);
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        const loadedNotes = jsonValue != null ? JSON.parse(jsonValue) : [];
        setNotes(loadedNotes);
      } catch (e) {
        console.error("Failed to load notes.", e);
      } finally {
        setLoading(false);
      }
    };
    loadNotes();
  }, []);

  // Función para guardar notas en AsyncStorage
  const saveNotes = async (newNotes: Note[]) => {
    try {
      const jsonValue = JSON.stringify(newNotes);
      await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (e) {
      console.error("Failed to save notes.", e);
    }
  };

  // CREATE
  const addNote = async (data: NewNoteData) => {
    try {
      const newNote: Note = {
        id: Date.now().toString(), // ID único simple
        ...data,
        date: new Date().toISOString(),
      };
      const updatedNotes = [...notes, newNote];
      setNotes(updatedNotes);
      await saveNotes(updatedNotes);
    } catch (e) {
      console.error("Failed to add note.", e);
    }
  };

  // UPDATE
  const updateNote = async (id: string, data: NoteUpdateData) => {
    try {
      const updatedNotes = notes.map((note) =>
        note.id === id
          ? { ...note, ...data, date: new Date().toISOString() } // Actualiza fecha de mod.
          : note
      );
      setNotes(updatedNotes);
      await saveNotes(updatedNotes);
    } catch (e) {
      console.error("Failed to update note.", e);
    }
  };

  // DELETE
  const deleteNote = async (id: string) => {
    try {
      const updatedNotes = notes.filter((note) => note.id !== id);
      setNotes(updatedNotes);
      await saveNotes(updatedNotes);
    } catch (e) {
      console.error("Failed to delete note.", e);
    }
  };

  // READ (single)
  const getNoteById = (id: string) => {
    return notes.find((note) => note.id === id);
  };

  return (
    <StorageContext.Provider value={{ notes, loading, addNote, updateNote, deleteNote, getNoteById }}>
      {children}
    </StorageContext.Provider>
  );
};

// Hook personalizado para usar el contexto fácilmente
export const useStorage = () => {
  const context = useContext(StorageContext);
  if (context === undefined) {
    throw new Error("useStorage must be used within a StorageProvider");
  }
  return context;
};
