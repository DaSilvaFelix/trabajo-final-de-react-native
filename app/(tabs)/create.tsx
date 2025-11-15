// app/(tabs)/create.tsx

import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Button, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useStorage } from "../../context/StorageContext";

export default function CreateNoteScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUri, setImageUri] = useState<string | null>(null);
  const { addNote } = useStorage();
  const router = useRouter();

  // Pedir permisos y tomar foto
  const takePhoto = async () => {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      alert("Se necesitan permisos de la cámara.");
      return;
    }

    let result = await ImagePicker.launchCameraAsync({
      quality: 0.8,
      allowsEditing: false,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  // Pedir permisos y elegir de galería
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      alert("Se necesitan permisos de la galería.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.8,
    });

    if (!result.canceled) {
      setImageUri(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    if (!title || !imageUri) {
      alert("El título y la imagen son obligatorios.");
      return;
    }
    await addNote({ title, description, imageUri });
    // Limpiar formulario y volver al inicio
    setTitle("");
    setDescription("");
    setImageUri(null);
    router.push("/");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.label}>Título</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Un título para tu nota" />

      <Text style={styles.label}>Descripción</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        value={description}
        onChangeText={setDescription}
        placeholder="Describe la foto..."
        multiline
      />

      <View style={styles.imageButtons}>
        <Pressable style={styles.iconButton} onPress={takePhoto}>
          <Ionicons name="camera" size={24} color="white" />
          <Text style={styles.iconButtonText}>Tomar Foto</Text>
        </Pressable>
        <Pressable style={styles.iconButton} onPress={pickImage}>
          <Ionicons name="image" size={24} color="white" />
          <Text style={styles.iconButtonText}>Galería</Text>
        </Pressable>
      </View>

      {imageUri && <Image source={{ uri: imageUri }} style={styles.imagePreview} />}

      <Button title="Guardar Nota" onPress={handleSave} />
    </ScrollView>
  );
}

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
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
  },
  imageButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 20,
  },
  iconButton: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
  },
  iconButtonText: {
    color: "white",
    marginLeft: 10,
    fontWeight: "bold",
  },
  imagePreview: {
    width: "100%",
    height: 250,
    borderRadius: 8,
    marginBottom: 20,
    resizeMode: "cover",
  },
});
