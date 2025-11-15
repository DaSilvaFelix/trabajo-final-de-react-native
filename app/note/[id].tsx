// app/note/[id].tsx

import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { useStorage } from "../../context/StorageContext";
import { Note } from "../../types";

export default function NoteDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getNoteById, deleteNote } = useStorage();
  const router = useRouter();
  const [note, setNote] = useState<Note | undefined>(undefined);

  useEffect(() => {
    if (id) {
      const foundNote = getNoteById(id);
      setNote(foundNote);
    }
  }, [id, getNoteById]);

  const handleDelete = () => {
    if (!note) return;

    Alert.alert("Eliminar Nota", "¿Estás seguro de que quieres eliminar esta nota? Esta acción no se puede deshacer.", [
      {
        text: "Cancelar",
        style: "cancel",
      },
      {
        text: "Eliminar",
        style: "destructive",
        onPress: async () => {
          await deleteNote(note.id);
          router.back(); // Volver a la lista
        },
      },
    ]);
  };

  const handleEdit = () => {
    if (!note) return;
    router.push(`/edit/${note.id}`);
  };

  if (!note) {
    return (
      <View style={styles.container}>
        <Text>Nota no encontrada.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: note.imageUri }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{note.title}</Text>
        <Text style={styles.date}>Última modificación: {new Date(note.date).toLocaleString()}</Text>
        <Text style={styles.description}>{note.description}</Text>

        <View style={styles.buttonContainer}>
          <Button title="Editar" onPress={handleEdit} />
          <Button title="Eliminar" color="red" onPress={handleDelete} />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  image: {
    width: "100%",
    height: 300,
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 10,
  },
  date: {
    fontSize: 14,
    color: "gray",
    fontStyle: "italic",
    marginBottom: 20,
  },
  description: {
    fontSize: 18,
    lineHeight: 26,
  },
  buttonContainer: {
    marginTop: 30,
    flexDirection: "row",
    justifyContent: "space-around",
  },
});
