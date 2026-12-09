import { router } from "expo-router";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";

import {
  ActivityIndicator,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { auth } from "../firebase/firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignin = async () => {
    if (!email || !password) {
      alert("Completa todos los campos.");
      return;
    }

    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);

      alert("¡Bienvenido a Artesanías JP!");

      router.replace("/inicio");
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/registrate.jpeg")}
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          <View style={styles.card}>
            <Image
              source={require("../../assets/images/logo.png")}
              style={styles.logo}
            />

            <Text style={styles.titulo}>Artesanías JP</Text>

            <Text style={styles.subtitulo}>Inicia sesión para continuar</Text>

            <Text style={styles.mensaje}>
              Accede a tu cuenta y descubre nuestros productos artesanales
              personalizados, elaborados con creatividad y dedicación.
            </Text>

            <Text style={styles.label}>Correo electrónico</Text>

            <TextInput
              placeholder="correo@ejemplo.com"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />

            <Text style={styles.label}>Contraseña</Text>

            <TextInput
              placeholder="********"
              secureTextEntry
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity
              style={styles.button}
              onPress={handleSignin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>INGRESAR</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/signup")}>
              <Text style={styles.registro}>¿No tienes cuenta? Regístrate</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },

  backgroundImage: {
    resizeMode: "cover",
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(245,239,230,0.78)",
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 25,
  },

  card: {
    backgroundColor: "rgba(255,248,240,0.96)",
    borderRadius: 30,
    padding: 28,

    elevation: 10,

    shadowColor: "#8B5E3C",
    shadowOffset: {
      width: 0,
      height: 4,
    },

    shadowOpacity: 0.25,
    shadowRadius: 10,
  },

  logo: {
    width: 160,
    height: 160,
    resizeMode: "contain",
    alignSelf: "center",
    marginBottom: 5,
  },

  titulo: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#8B5E3C",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitulo: {
    textAlign: "center",
    color: "#6D4C41",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },

  mensaje: {
    textAlign: "center",
    color: "#6D4C41",
    lineHeight: 22,
    marginBottom: 25,
  },

  label: {
    fontWeight: "700",
    fontSize: 15,
    color: "#8B5E3C",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    paddingHorizontal: 18,
    paddingVertical: 16,
    marginBottom: 18,

    borderWidth: 2,
    borderColor: "#E6D5C3",

    fontSize: 15,
  },

  button: {
    backgroundColor: "#8B5E3C",
    borderRadius: 15,
    paddingVertical: 16,
    alignItems: "center",
    marginTop: 10,

    elevation: 5,

    shadowColor: "#8B5E3C",
    shadowOffset: {
      width: 0,
      height: 3,
    },

    shadowOpacity: 0.3,
    shadowRadius: 6,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  registro: {
    marginTop: 25,
    textAlign: "center",
    color: "#8B5E3C",
    fontWeight: "bold",
    fontSize: 15,
  },
});
