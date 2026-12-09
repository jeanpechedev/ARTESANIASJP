import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Nosotros() {
  return (
    <ImageBackground
      source={require("../../assets/images/productos.jpeg")}
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >
          <View style={styles.header}>
            <Image
              source={require("../../assets/images/logo.png")}
              style={styles.logo}
            />

            <Text style={styles.titulo}>Artesanías JP</Text>

            <Text style={styles.subtituloHeader}>
              Conoce más sobre nuestra empresa
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>🏠 Sobre Nosotros</Text>

            <Text style={styles.texto}>
              Somos un emprendimiento dedicado a la creación de productos
              personalizados y artesanales, elaborados con dedicación,
              creatividad y atención al detalle. Nuestro objetivo es ofrecer
              artículos únicos que reflejen la personalidad y las necesidades de
              cada cliente.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>🎯 Misión</Text>

            <Text style={styles.texto}>
              Crear productos artesanales personalizados que transmitan
              creatividad, calidad y dedicación, brindando una experiencia
              satisfactoria y cercana a nuestros clientes.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>🚀 Visión</Text>

            <Text style={styles.texto}>
              Ser una marca reconocida por la calidad, innovación y originalidad
              de nuestros productos, consolidándonos como una referencia en el
              mercado de las artesanías y personalización.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>⭐ Nuestros Valores</Text>

            <Text style={styles.valor}>• Creatividad</Text>

            <Text style={styles.valor}>• Responsabilidad</Text>

            <Text style={styles.valor}>• Calidad</Text>

            <Text style={styles.valor}>• Compromiso</Text>

            <Text style={styles.valor}>• Atención al Cliente</Text>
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
    backgroundColor: "rgba(245,239,230,0.88)",
  },

  container: {
    padding: 20,
    paddingBottom: 40,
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
    color: "#8B5E3C",
    textAlign: "center",
  },

  subtituloHeader: {
    fontSize: 15,
    color: "#6D4C41",
    textAlign: "center",
    marginTop: 8,
  },

  card: {
    backgroundColor: "#FFF8F0",
    padding: 20,
    borderRadius: 18,
    marginBottom: 18,

    elevation: 4,

    shadowColor: "#8B5E3C",
    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.15,
    shadowRadius: 6,
  },

  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#8B5E3C",
    marginBottom: 12,
  },

  texto: {
    fontSize: 16,
    color: "#4E342E",
    lineHeight: 26,
    textAlign: "justify",
  },

  valor: {
    fontSize: 16,
    color: "#4E342E",
    marginBottom: 10,
    lineHeight: 24,
  },
});
