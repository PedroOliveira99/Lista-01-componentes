import { View, Text, TextInput, Image, StyleSheet } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      {/* Cabeçalho */}
      <View style={styles.header}>
        <Text style={styles.logo}>Panela Velha</Text>

        <Text style={styles.localizacao}>
          📍 Brenha, PE
        </Text>
      </View>

      {/* Barra de busca */}
      <View style={styles.busca}>
        <Text style={styles.iconeBusca}>🔍</Text>

        <TextInput
          placeholder="O que você quer comer?"
          placeholderTextColor="#888"
          style={styles.input}
        />
      </View>

      {/* Título das categorias */}
      <Text style={styles.titulo}>Categorias</Text>

      {/* Categorias */}
      <View style={styles.categorias}>

        <View style={styles.categoria}>
          <Text style={styles.emoji}>🍕</Text>
          <Text style={styles.nomeCategoria}>Pizza</Text>
        </View>

        <View style={styles.categoria}>
          <Text style={styles.emoji}>🍔</Text>
          <Text style={styles.nomeCategoria}>Hambúrguer</Text>
        </View>

        <View style={styles.categoria}>
          <Text style={styles.emoji}>🍣</Text>
          <Text style={styles.nomeCategoria}>Cushi</Text>
        </View>

      </View>

      {/* Banner */}
      <View style={styles.banner}>

        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800'
          }}
          style={styles.imagemBanner}
        />

        <View style={styles.overlay}>
          <Text style={styles.desconto}>50% OFF</Text>
          <Text style={styles.bannerTexto}>
            Peça agora e aproveite!
          </Text>
        </View>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    paddingHorizontal: 20,
    paddingTop: 55,
  },

  /* Cabeçalho */

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#e63946',
  },

  localizacao: {
    fontSize: 14,
    color: '#555',
  },

  /* Busca */

  busca: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    height: 50,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginTop: 25,
  },

  iconeBusca: {
    fontSize: 20,
    marginRight: 10,
  },

  input: {
    flex: 1,
    fontSize: 15,
  },

  /* Categorias */

  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 15,
  },

  categorias: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  categoria: {
    width: 100,
    height: 100,
    backgroundColor: '#ffffff',
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },

  emoji: {
    fontSize: 35,
  },

  nomeCategoria: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 5,
  },

  /* Banner */

  banner: {
    height: 180,
    borderRadius: 18,
    overflow: 'hidden',
    marginTop: 30,
  },

  imagemBanner: {
    width: '100%',
    height: '100%',
  },

  overlay: {
    position: 'absolute',
    left: 20,
    top: 35,
  },

  desconto: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffff',
  },

  bannerTexto: {
    fontSize: 17,
    color: '#ffffff',
    marginTop: 5,
    fontWeight: '600',
  },

});
