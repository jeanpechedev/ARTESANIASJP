import { FontAwesome } from "@expo/vector-icons";
import {
  Image,
  ImageBackground,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Contactos() {
  const abrirFacebook = () => {
    Linking.openURL("https://www.facebook.com");
  };

  const abrirInstagram = () => {
    Linking.openURL("https://www.instagram.com");
  };

  const abrirWhatsapp = () => {
    Linking.openURL("https://wa.me/51903340658");
  };

  const abrirCorreo = () => {
    Linking.openURL("mailto:artesaniasjp@gmail.com");
  };

  return (
    <ImageBackground
      source={require("../../assets/images/contactos.jpeg")}
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          {/* Encabezado */}
          <View style={styles.header}>
            <Image
              source={require("../../assets/images/logo.png")}
              style={styles.logo}
            />

            <Text style={styles.titulo}>Artesanías JP</Text>

            <Text style={styles.subtitulo}>
              Atención al cliente y canales oficiales
            </Text>
          </View>

          {/* Información */}

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>📞 Teléfono</Text>

            <Text style={styles.infoText}>903 340 658</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>📧 Correo</Text>

            <Text style={styles.infoText}>artesaniasjp@gmail.com</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>📍 Dirección</Text>

            <Text style={styles.infoText}>Lima - Perú</Text>
          </View>

          {/* Redes Sociales */}

          <TouchableOpacity style={styles.redSocial} onPress={abrirFacebook}>
            <FontAwesome name="facebook-square" size={35} color="#1877F2" />

            <Text style={styles.textoRed}>Facebook Oficial</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.redSocial} onPress={abrirInstagram}>
            <FontAwesome name="instagram" size={35} color="#E1306C" />

            <Text style={styles.textoRed}>Instagram Oficial</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.redSocial} onPress={abrirWhatsapp}>
            <FontAwesome name="whatsapp" size={35} color="#25D366" />

            <Text style={styles.textoRed}>WhatsApp</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.redSocial} onPress={abrirCorreo}>
            <FontAwesome name="envelope" size={35} color="#8B5E3C" />

            <Text style={styles.textoRed}>Correo Electrónico</Text>
          </TouchableOpacity>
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
    backgroundColor: "rgba(245,239,230,0.88)",
  },

  scrollContainer: {
    paddingHorizontal: 25,
    paddingVertical: 30,
    paddingBottom: 50,
  },

  header: {
    alignItems: "center",
    marginBottom: 25,
  },

  logo: {
    width: 140,
    height: 140,
    resizeMode: "contain",
    marginBottom: 10,
  },

  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    color: "#8B5E3C",
  },

  subtitulo: {
    marginTop: 8,
    textAlign: "center",
    fontSize: 15,
    color: "#6D4C41",
    paddingHorizontal: 20,
  },

  infoCard: {
    backgroundColor: "#FFF8F0",
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,

    elevation: 4,

    shadowColor: "#8B5E3C",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },

  infoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#8B5E3C",
    marginBottom: 5,
  },

  infoText: {
    color: "#4E342E",
    fontSize: 15,
  },

  redSocial: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF8F0",
    padding: 18,
    borderRadius: 18,
    marginBottom: 15,

    elevation: 5,

    shadowColor: "#8B5E3C",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },

  textoRed: {
    marginLeft: 15,
    fontSize: 18,
    fontWeight: "600",
    color: "#4E342E",
  },
});
