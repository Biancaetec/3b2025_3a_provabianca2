import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.tela}>
        <Text style={styles.texto}>3°Bimestre</Text>
        <Text style={styles.texto}>3°A</Text>
        <Text style={styles.texto}>Prova</Text>
        <Text style={styles.texto}>Bianca Lima Neves</Text>
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tela: {
    width: 300,
    height: 600,
    backgroundColor: '#133b29',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  texto: {
    fontSize: 24,
    color: '#fff',
    margin: 10,
  },
});