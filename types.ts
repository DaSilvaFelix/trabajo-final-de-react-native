// types.ts

export interface Note {
	id: string;
	title: string;
	description: string;
	imageUri: string;
	date: string; // Guardaremos la fecha como un string ISO
}

export type NewNoteData = Omit<Note, 'id' | 'date'>;
export type NoteUpdateData = Partial<Omit<Note, 'id'>>;