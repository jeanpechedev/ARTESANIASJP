import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { db } from "../firebase/firebase";

export default function Crud() {
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [stock, setStock] = useState("");
  const [categoria, setCategoria] = useState("");
  const [productos, setProductos] = useState<any[]>([]);
  const [productoEditando, setProductoEditando] = useState<string | null>(null);

  const guardarProducto = async () => {
    if (!nombre || !descripcion || !precio || !stock || !categoria) {
      alert("Completa todos los campos.");
      return;
    }
    if (Number(precio) <= 0) {
      alert("El precio debe ser mayor que 0.");
      return;
    }

    if (Number(stock) < 0) {
      alert("El stock no puede ser negativo.");
      return;
    }

    try {
      await addDoc(collection(db, "productos"), {
        nombre: nombre.trim(),
        descripcion: descripcion.trim(),
        precio: Number(precio),
        stock: Number(stock),
        categoria: categoria.trim(),
      });

      alert("Producto registrado correctamente.");

      obtenerProductos();

      setNombre("");
      setDescripcion("");
      setPrecio("");
      setStock("");
      setCategoria("");
    } catch (error) {
      console.log(error);

      alert("Ocurrió un error.");
    }
  };

  const obtenerProductos = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "productos"));

      const listaProductos = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProductos(listaProductos);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    obtenerProductos();
  }, []);

  const actualizarProducto = async () => {
    if (!productoEditando) return;

    try {
      const productoRef = doc(db, "productos", productoEditando);

      await updateDoc(productoRef, {
        nombre: nombre.trim(),
        descripcion: descripcion.trim(),
        precio: Number(precio),
        stock: Number(stock),
        categoria: categoria.trim(),
      });

      alert("Producto actualizado correctamente.");

      setProductoEditando(null);

      setNombre("");
      setDescripcion("");
      setPrecio("");
      setStock("");
      setCategoria("");

      obtenerProductos();
    } catch (error) {
      console.log(error);

      alert("Error al actualizar producto.");
    }
  };
  const seleccionarProducto = (producto: any) => {
    setProductoEditando(producto.id);

    setNombre(producto.nombre);
    setDescripcion(producto.descripcion);
    setPrecio(String(producto.precio));
    setStock(String(producto.stock));
    setCategoria(producto.categoria);
  };
  const eliminarProducto = async (id: string) => {
    try {
      const productoRef = doc(db, "productos", id);

      await deleteDoc(productoRef);

      alert("Producto eliminado correctamente.");

      obtenerProductos();
    } catch (error) {
      console.log(error);
      alert("Error al eliminar producto.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>PRODUCTOS ARTESANÍAS JP</Text>

      <Text style={styles.descripcion}>Gestión de productos artesanales</Text>

      <TextInput
        placeholder="Nombre del producto"
        style={styles.input}
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        placeholder="Descripción del producto"
        style={styles.input}
        value={descripcion}
        onChangeText={setDescripcion}
      />

      <TextInput
        placeholder="Precio"
        keyboardType="numeric"
        style={styles.input}
        value={precio}
        onChangeText={(texto) => setPrecio(texto.replace(/[^0-9]/g, ""))}
      />

      <TextInput
        placeholder="Stock"
        keyboardType="numeric"
        style={styles.input}
        value={stock}
        onChangeText={(texto) => setStock(texto.replace(/[^0-9]/g, ""))}
      />

      <TextInput
        placeholder="Categoría"
        style={styles.input}
        value={categoria}
        onChangeText={setCategoria}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={productoEditando ? actualizarProducto : guardarProducto}
      >
        <Text style={styles.buttonText}>
          {productoEditando ? "ACTUALIZAR PRODUCTO" : "GUARDAR PRODUCTO"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.subtitulo}>Productos registrados</Text>

      {productos.map((producto) => (
        <View style={styles.card} key={producto.id}>
          <Text style={{ marginBottom: 5 }}>📝 {producto.descripcion}</Text>

          <Text style={{ marginBottom: 5 }}>💰 S/ {producto.precio}</Text>

          <Text style={{ marginBottom: 5 }}>📦 Stock: {producto.stock}</Text>

          <Text>🏷️ {producto.categoria}</Text>

          <View style={styles.botones}>
            <TouchableOpacity
              style={styles.editar}
              onPress={() => seleccionarProducto(producto)}
            >
              <Text style={styles.textoBoton}>EDITAR</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.eliminar}
              onPress={() => eliminarProducto(producto.id)}
            >
              <Text style={styles.textoBoton}>ELIMINAR</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#F5EFE6",
  },

  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    color: "#8B5E3C",
    marginTop: 25,
    marginBottom: 10,
  },

  descripcion: {
    textAlign: "center",
    color: "#6D4C41",
    fontSize: 15,
    marginBottom: 25,
  },

  input: {
    width: "100%",
    backgroundColor: "#FFF8F0",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#D7CCC8",
    fontSize: 15,
  },

  button: {
    width: "100%",
    backgroundColor: "#8B5E3C",
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
    elevation: 4,
    shadowColor: "#8B5E3C",
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },

  subtitulo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#6D4C41",
    marginTop: 35,
    marginBottom: 20,
    textAlign: "center",
  },

  card: {
    width: "100%",
    backgroundColor: "#FFF8F0",
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,

    elevation: 5,

    shadowColor: "#8B5E3C",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },

  productoTitulo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#8B5E3C",
    marginBottom: 10,
  },

  botones: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },

  editar: {
    backgroundColor: "#A67C52",
    padding: 12,
    borderRadius: 10,
    width: "48%",
    alignItems: "center",
  },

  eliminar: {
    backgroundColor: "#6D4C41",
    padding: 12,
    borderRadius: 10,
    width: "48%",
    alignItems: "center",
  },

  textoBoton: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 14,
  },
});
