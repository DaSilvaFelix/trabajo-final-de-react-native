// app/_layout.tsx

import { Stack } from "expo-router";
import { StorageProvider } from "../context/StorageContext";

export default function RootLayout() {
  return (
    // Envuelve toda la app en el proveedor de almacenamiento
    <StorageProvider>
      <Stack>
        {/* Las pestañas (tabs) se cargarán aquí */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />

        {/* Configuración global para las pantallas de Detalle y Edición */}
        <Stack.Screen name="note/[id]" options={{ title: "Detalle de Nota" }} />
        <Stack.Screen name="edit/[id]" options={{ title: "Editar Nota" }} />
      </Stack>
    </StorageProvider>
  );
}
