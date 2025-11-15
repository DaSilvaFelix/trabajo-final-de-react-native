// app/edit/[id].tsx

import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Alert, Button, ScrollView, StyleSheet, Text, TextInput } from "react-native";
import { useStorage } from "../../context/StorageContext";

export default function EditNoteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getNoteById, updateNote } = useStorage();
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (id) {
      const note = getNoteById(id);
      if (note) {
        setTitle(note.title);
        setDescription(note.description);
      }
    }
  }, [id, getNoteById]);

  const handleUpdate = async () => {
    if (!title) {
      Alert.alert("Error", "El título no puede estar vacío.");
      return;
    }
    if (id) {
      await updateNote(id, { title, description });
      router.back(); // Vuelve a la pantalla de detalle
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Título</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Título de la nota" />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={description}
        onChangeText={setDescription}
        placeholder="Describe la foto..."
        multiline
      />

      <Button title="Guardar Cambios" onPress={handleUpdate} />
    </ScrollView>
  );
}

// Reutilizamos estilos similares a los de 'create'
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "white",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
    marginBottom: 20,
  },
  textArea: {
    height: 150,
    textAlignVertical: "top",
  },
});
