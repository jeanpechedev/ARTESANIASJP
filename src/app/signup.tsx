import { router } from "expo-router";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

import { auth } from "../firebase/firebase";

export default function Signup() {

  const [nombre, setNombre] = useState("");
  const [celular, setCelular] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {

    if (!nombre || !celular || !email || !password) {
      alert("Completa todos los campos.");
      return;
    }

    setLoading(true);

  try {

    await createUserWithEmailAndPassword(
      auth,
      email.trim(),
      password
    );

    alert("Cuenta creada correctamente.");

    router.replace("/login");

  } catch (error: any) {

    alert(error.message);

  } finally {

    setLoading(false);

  }

};

  return (

    <View style={styles.container}>

      <View style={styles.card}>

        <Text style={styles.titulo}>
          Artesanías JP
        </Text>

        <Text style={styles.subtitulo}>
          Crear Cuenta
        </Text>

        <Text style={styles.label}>
          Nombre Completo
        </Text>

        <TextInput
          placeholder="Ingrese su nombre"
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
        />

        <Text style={styles.label}>
          Celular
        </Text>

        <TextInput
          placeholder="987654321"
          keyboardType="phone-pad"
          maxLength={9}
          style={styles.input}
          value={celular}
          onChangeText={(texto) => setCelular(texto.replace(/[^0-9]/g, ""))}
          />

        <Text style={styles.label}>
          Correo Electrónico
        </Text>

        <TextInput
          placeholder="correo@ejemplo.com"
          keyboardType="email-address"
          autoCapitalize="none"
          style={styles.input}
          value={email}
          onChangeText={setEmail}
        />

        <Text style={styles.label}>
          Contraseña
        </Text>

        <TextInput
          placeholder="********"
          secureTextEntry
          autoCapitalize="none"
          style={styles.input}
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          style={styles.button}
          onPress={handleSignup}
          disabled={loading}
        >

          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text style={styles.buttonText}>
              CREAR CUENTA
            </Text>
          )}

        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.replace("/login")}
        >

          <Text style={styles.login}>
            ¿Ya tienes cuenta? Inicia sesión
          </Text>

        </TouchableOpacity>

      </View>

    </View>

  );

}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F7F3EE",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
    elevation: 8,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#8B4513",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitulo: {
    textAlign: "center",
    color: "#777",
    marginBottom: 30,
    fontSize: 16,
  },

  label: {
    fontWeight: "600",
    marginBottom: 8,
    color: "#5D4037",
  },

  input: {
    backgroundColor: "#F4F4F4",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#DDD",
  },

  button: {
    backgroundColor: "#8B4513",
    borderRadius: 12,
    paddingVertical: 15,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },

  login: {
    marginTop: 25,
    textAlign: "center",
    color: "#8B4513",
    fontWeight: "bold",
  },

});