import { router } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, View } from 'react-native';

export default function Splash() {

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/login');
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/images/logo.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.titulo}>
        Artesanías JP
      </Text>

      <Text style={styles.subtitulo}>
        Bienvenido
      </Text>

      <ActivityIndicator
        size="large"
        color="#D7CCC8"
        style={styles.loader}
      />

      <Text style={styles.cargando}>
        Cargando aplicación...
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#3E2723', 
    paddingHorizontal: 20,
  },

  logo: {
    width: 220,
    height: 220,
  },

  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFF8E1',
    marginTop: 15,
  },

  subtitulo: {
    fontSize: 18,
    color: '#D7CCC8',
    marginTop: 5,
    marginBottom: 30,
  },

  loader: {
    marginBottom: 20,
  },

  cargando: {
    fontSize: 16,
    color: '#BCAAA4',
  },
});