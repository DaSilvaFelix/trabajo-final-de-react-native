// app/(tabs)/index.tsx

import { Link, useRouter } from "expo-router";
import { ActivityIndicator, FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { useStorage } from "../../context/StorageContext";
import { Note } from "../../types";

export default function NoteListScreen() {
  const { notes, loading } = useStorage();
  const router = useRouter();

  if (loading) {
    return <ActivityIndicator size="large" style={styles.centered} />;
  }

  const renderItem = ({ item }: { item: Note }) => (
    <Link href={{ pathname: "/note/[id]", params: { id: item.id } }} asChild>
      <Pressable style={styles.itemContainer}>
        <Image source={{ uri: item.imageUri }} style={styles.thumbnail} />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{item.title}</Text>
          <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
        </View>
      </Pressable>
    </Link>
  );

  return (
    <View style={styles.container}>
      {notes.length === 0 ? (
        <View style={styles.centered}>
          <Text style={styles.emptyText}>No hay notas todavía.</Text>
          <Pressable onPress={() => router.push("/create")}>
            <Text style={styles.linkText}>¡Crea una!</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={[...notes].reverse()} // Muestra las más nuevas primero
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  list: {
    padding: 10,
  },
  itemContainer: {
    flexDirection: "row",
    backgroundColor: "white",
    padding: 10,
    marginVertical: 5,
    borderRadius: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.4,
  },
  thumbnail: {
    width: 70,
    height: 70,
    borderRadius: 8,
    marginRight: 10,
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  date: {
    fontSize: 12,
    color: "gray",
    marginTop: 5,
  },
  emptyText: {
    fontSize: 16,
    color: "gray",
  },
  linkText: {
    fontSize: 16,
    color: "#007AFF",
    marginTop: 10,
  },
});
