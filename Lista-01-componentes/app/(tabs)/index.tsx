import { StyleSheet, View, Text } from 'react-native';


export default function HomeScreen() {
  return (
<View style={styles.container}>
      <Text style={styles.nome}>Pedro Oliveira</Text>

      <Text style={styles.area}>
        Desenvolvedor Mobile
      </Text>

      <Text style={styles.contato}>
        pedrovitor@email.com
      </Text>

      <Text style={styles.contato}>
        (81) 99999-9999
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
container: {
    flex: 1,
    backgroundColor: '#1e293b',
    justifyContent: 'center',
    alignItems: 'center',
  },

  nome: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  area: {
    fontSize: 20,
    color: '#38bdf8',
    marginTop: 10,
  },

  contato: {
    fontSize: 16,
    color: '#ffffff',
    marginTop: 8,
  },
});
