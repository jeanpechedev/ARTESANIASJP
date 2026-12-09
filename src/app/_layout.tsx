import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { TouchableOpacity } from "react-native";

import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebase";

export default function Layout() {
  const cerrarSesion = async () => {
    try {
      await signOut(auth);

      alert("Sesión cerrada correctamente");

      router.replace("/login");
    } catch (error) {
      alert("Error al cerrar sesión");
    }
  };

  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: "#8B5E3C",
        },

        headerTintColor: "#FFFFFF",

        headerTitleStyle: {
          fontWeight: "bold",
        },

        headerRight: () => (
          <TouchableOpacity onPress={cerrarSesion} style={{ marginRight: 15 }}>
            <Ionicons name="log-out-outline" size={28} color="#FFFFFF" />
          </TouchableOpacity>
        ),
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          headerShown: false,
          swipeEnabled: false,
          drawerItemStyle: { display: "none" },
        }}
      />

      <Drawer.Screen
        name="splash"
        options={{
          headerShown: false,
          swipeEnabled: false,
          drawerItemStyle: { display: "none" },
        }}
      />

      <Drawer.Screen
        name="login"
        options={{
          headerShown: false,
          swipeEnabled: false,
          drawerLabel: "Login",
          title: "Login",
          drawerItemStyle: { display: "none" },
        }}
      />

      <Drawer.Screen
        name="signup"
        options={{
          headerShown: false,
          swipeEnabled: false,
          drawerItemStyle: { display: "none" },
        }}
      />

      <Drawer.Screen
        name="inicio"
        options={{
          drawerLabel: "Inicio",
          title: "Inicio",

          drawerIcon: ({ size }) => (
            <Ionicons name="home" size={size} color="green" />
          ),
        }}
      />

      <Drawer.Screen
        name="explore"
        options={{
          drawerLabel: "Nosotros",
          title: "Nosotros",

          drawerIcon: ({ size }) => (
            <Ionicons name="people" size={size} color="red" />
          ),
        }}
      />

      <Drawer.Screen
        name="crud"
        options={{
          drawerLabel: "Productos",
          title: "Productos",

          drawerIcon: ({ size }) => (
            <Ionicons name="bag" size={size} color="brown" />
          ),
        }}
      />

      <Drawer.Screen
        name="contactos"
        options={{
          drawerLabel: "Contactos",
          title: "Contactos",

          drawerIcon: ({ size }) => (
            <Ionicons name="call" size={size} color="blue" />
          ),
        }}
      />
    </Drawer>
  );
}
