import { useState } from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Inicio() {
  const [productoAbierto, setProductoAbierto] = useState<number | null>(null);

  const mostrarDescripcion = (id: number) => {
    if (productoAbierto === id) {
      setProductoAbierto(null);
    } else {
      setProductoAbierto(id);
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/images/inicio.jpeg")}
      style={styles.background}
      imageStyle={styles.backgroundImage}
    >
      <View style={styles.overlay}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.container}
        >
          <Image
            source={require("../../assets/images/logo.png")}
            style={styles.logo}
          />

          <Text style={styles.titulo}>Artesanías JP</Text>

          <Text style={styles.descripcion}>
            Creamos productos artesanales personalizados, elaborados con
            dedicación, creatividad y amor por cada detalle.
          </Text>

          <Text style={styles.subtitulo}>⭐ Productos Destacados</Text>

          {/* PRODUCTO 1 */}

          <View style={styles.card}>
            <Image
              source={require("../../assets/images/tazas.jpeg")}
              style={styles.imagenProducto}
            />

            <Text style={styles.nombreProducto}>Tazas Personalizadas</Text>

            <Text style={styles.textoProducto}>
              Diseños únicos para cualquier ocasión.
            </Text>

            <TouchableOpacity
              style={styles.boton}
              onPress={() => mostrarDescripcion(1)}
            >
              <Text style={styles.textoBoton}>
                {productoAbierto === 1 ? "Ocultar" : "Ver más"}
              </Text>
            </TouchableOpacity>

            {productoAbierto === 1 && (
              <View style={styles.descripcionCard}>
                <Text style={styles.descripcionExtra}>
                  Ideales para cumpleaños, aniversarios, celebraciones y regalos
                  personalizados. Cada diseño es elaborado según la preferencia
                  del cliente.
                </Text>
              </View>
            )}
          </View>

          {/* PRODUCTO 2 */}

          <View style={styles.card}>
            <Image
              source={require("../../assets/images/llaveros.jpeg")}
              style={styles.imagenProducto}
            />

            <Text style={styles.nombreProducto}>Llaveros Artesanales</Text>

            <Text style={styles.textoProducto}>
              Elaborados con materiales de calidad.
            </Text>

            <TouchableOpacity
              style={styles.boton}
              onPress={() => mostrarDescripcion(2)}
            >
              <Text style={styles.textoBoton}>
                {productoAbierto === 2 ? "Ocultar" : "Ver más"}
              </Text>
            </TouchableOpacity>

            {productoAbierto === 2 && (
              <View style={styles.descripcionCard}>
                <Text style={styles.descripcionExtra}>
                  Diseños creativos y exclusivos para recuerdos, obsequios o uso
                  personal. Cada llavero es elaborado con gran atención al
                  detalle.
                </Text>
              </View>
            )}
          </View>

          {/* PRODUCTO 3 */}

          <View style={styles.card}>
            <Image
              source={require("../../assets/images/danza.jpeg")}
              style={styles.imagenProducto}
            />

            <Text style={styles.nombreProducto}>Danza Artesanal</Text>

            <Text style={styles.textoProducto}>
              Representación artística y cultural.
            </Text>

            <TouchableOpacity
              style={styles.boton}
              onPress={() => mostrarDescripcion(3)}
            >
              <Text style={styles.textoBoton}>
                {productoAbierto === 3 ? "Ocultar" : "Ver más"}
              </Text>
            </TouchableOpacity>

            {productoAbierto === 3 && (
              <View style={styles.descripcionCard}>
                <Text style={styles.descripcionExtra}>
                  Piezas inspiradas en nuestras tradiciones culturales.
                  Perfectas para decoración y exhibición artística.
                </Text>
              </View>
            )}
          </View>

          {/* FOOTER */}

          <View style={styles.footer}>
            <Text style={styles.footerTitulo}>© 2026 Artesanías JP</Text>

            <Text style={styles.footerTexto}>Desarrollado por:</Text>

            <Text style={styles.footerTexto}>• Jean Pierre Peche Paucar</Text>

            <Text style={styles.footerTexto}>
              • Kevin Alexander Lazaro Silva
            </Text>

            <Text style={styles.footerTexto}>• Luis Ángel León</Text>

            <Text style={styles.footerTexto}>
              Todos los derechos reservados.
            </Text>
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
    flexGrow: 1,
    padding: 20,
    alignItems: "center",
  },

  logo: {
    width: 180,
    height: 180,
    marginTop: 20,
    marginBottom: 15,
    resizeMode: "contain",
  },

  titulo: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#8B5E3C",
    textAlign: "center",
    marginBottom: 10,
  },

  descripcion: {
    fontSize: 16,
    color: "#4E342E",
    textAlign: "center",
    marginBottom: 25,
    lineHeight: 25,
  },

  subtitulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#8B5E3C",
    marginBottom: 20,
  },

  card: {
    width: "100%",
    backgroundColor: "#FFF8F0",
    borderRadius: 18,
    padding: 18,
    marginBottom: 20,
    alignItems: "center",

    elevation: 4,

    shadowColor: "#8B5E3C",
    shadowOffset: {
      width: 0,
      height: 2,
    },

    shadowOpacity: 0.15,
    shadowRadius: 6,
  },

  imagenProducto: {
    width: "100%",
    height: 220,
    borderRadius: 12,
    marginBottom: 12,
    resizeMode: "cover",
  },

  nombreProducto: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#8B5E3C",
    marginBottom: 8,
    textAlign: "center",
  },

  textoProducto: {
    fontSize: 15,
    color: "#555",
    textAlign: "center",
    marginBottom: 15,
  },

  boton: {
    backgroundColor: "#8B5E3C",
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 12,
  },

  textoBoton: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  descripcionCard: {
    marginTop: 15,
    backgroundColor: "#F9F1E7",
    padding: 15,
    borderRadius: 12,
    width: "100%",
  },

  descripcionExtra: {
    textAlign: "justify",
    color: "#4E342E",
    fontSize: 15,
    lineHeight: 24,
  },

  footer: {
    marginTop: 15,
    marginBottom: 40,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#D7CCC8",
    paddingTop: 20,
    width: "100%",
  },

  footerTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#8B5E3C",
    marginBottom: 8,
  },

  footerTexto: {
    fontSize: 14,
    color: "#6D4C41",
    marginBottom: 3,
    textAlign: "center",
  },
});
