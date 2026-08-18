import { View, Text, Image, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <Image
        source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsm3_i8fB3mhZsysNBKoaI1JZtPwuASUbNqom3QVzoOEwwYx99k6Oc73U&s=10' }}
        style={styles.foto}
      />

      <Text style={styles.nome}>Pedro Oliveira</Text>

      <Text style={styles.username}>@OliverPedro</Text>

      <Text style={styles.bio}>
        Desenvolvedor de Software
        {'\n'}
        Aspirante por tecnologia e programação.
        {'\n'}
        Estudando React Native e TypeScript Cerebro ja Fritou mlk.
      </Text>

      <View style={styles.estatisticas}>

        <View style={styles.estatistica}>
          <Text style={styles.numero}>100</Text>
          <Text style={styles.label}>Posts</Text>
        </View>

        <View style={styles.estatistica}>
          <Text style={styles.numero}>666</Text>
          <Text style={styles.label}>Seguidores</Text>
        </View>

        <View style={styles.estatistica}>
          <Text style={styles.numero}>200</Text>
          <Text style={styles.label}>Seguindo</Text>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
    alignItems: 'center',
    paddingTop: 60,
  },

  foto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },

  nome: {
    fontSize: 24,
    fontWeight: 'bold',
  },

  username: {
    fontSize: 16,
    color: '#666666',
    marginTop: 5,
  },

  bio: {
    fontSize: 15,
    textAlign: 'center',
    color: '#333333',
    marginTop: 15,
    lineHeight: 22,
  },

  estatisticas: {
    flexDirection: 'row',
    marginTop: 30,
  },

  estatistica: {
    alignItems: 'center',
    marginHorizontal: 20,
  },

  numero: {
    fontSize: 20,
    fontWeight: 'bold',
  },

  label: {
    fontSize: 14,
    color: '#666666',
    marginTop: 5,
  },
});
