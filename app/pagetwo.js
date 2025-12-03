import { StyleSheet, Text, View, Image, ScrollView } from "react-native";
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import Fontisto from '@expo/vector-icons/Fontisto';
import saltburn from "../assets/saltburn.jpg";
import oppenheimer from "../assets/oppenheimer.png";
import central from "../assets/centralbra.png";
import fallen from "../assets/fallen.png";
import moon from "../assets/moon.png";
import little from "../assets/little.png";



export default function Page() {
  return (
   
    <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.container}
    >

      <View style={styles.main}>

        {/* Título e Subtítulo */}
        <Text style={styles.tituloTopo}>
          Frame Revelad<Fontisto name="film" size={22} color="" />
        </Text>
        <Text style={styles.textoTopo}>
          Explore as melhores obras e suas películas originais.
        </Text>


        {/* --- CARDS DE FILME --- */}
        
        <View style={styles.Caixa}>
          <Image source={saltburn} style={styles.fotofilme} />
          <Text style={styles.TituloFilme}>
            Saltburn
          </Text>
          <Text style={styles.TextoPelicula}>
            <FontAwesome6 name="clapperboard" size={10} color="" /> 
            Tipo de Película: 35mm
          </Text>
        </View>

        <View style={styles.Caixa}>
          <Image source={oppenheimer} style={styles.fotofilme} />
          <Text style={styles.TituloFilme}>
            Oppenheimer
          </Text>
          <Text style={styles.TextoPelicula}>
            <FontAwesome6 name="clapperboard" size={10} color="" />
            Tipo de Película: 65mm e IMAX 65mm 
          </Text>
        </View>

        <View style={styles.Caixa}>
          <Image source={central} style={styles.fotofilme} />
          <Text style={styles.TituloFilme}>
            Central do Brasil
          </Text>
          <Text style={styles.TextoPelicula}>
            <FontAwesome6 name="clapperboard" size={10} color="" />
            Tipo de Película: 35mm
          </Text>
        </View>

        <View style={styles.Caixa}>
          <Image source={fallen} style={styles.fotofilme} />
          <Text style={styles.TituloFilme}>
            Fallen Angels
          </Text>
          <Text style={styles.TextoPelicula}>
            <FontAwesome6 name="clapperboard" size={10} color="" /> 
            Tipo de Película: 35mm
          </Text>
        </View>

        <View style={styles.Caixa}>
          <Image source={moon} style={styles.fotofilme} />
          <Text style={styles.TituloFilme}>
            Moonrise Kingdom
          </Text>
          <Text style={styles.TextoPelicula}>
            <FontAwesome6 name="clapperboard" size={10} color="" /> 
            Tipo de Película: 16mm
          </Text>
        </View>

        <View style={styles.Caixa}>
          <Image source={little} style={styles.fotofilme} />
          <Text style={styles.TituloFilme}>
            Little Women
          </Text>
          <Text style={styles.TextoPelicula}>
            <FontAwesome6 name="clapperboard" size={10} color="" /> 
            Tipo de Película: 35mm
          </Text>
        </View>
        
          
      </View> 
    </ScrollView>
  );
}

// --- ESTILOS ---
const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: "#f8edd4ff",
  },

  container: {
    // ------------------ ALTERAÇÃO CHAVE 1: Centralizar e Limitar Largura para Desktop ------------------
    maxWidth: 1200, // Largura máxima do conteúdo centralizado
    width: '100%',
    alignSelf: 'center', // Garante que o container se centralize na tela do navegador
    padding: 24,
    // Remover o alignItems: "center" daqui, pois ele já está no alignSelf
  },
  
  main: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: "wrap",
    gap: 20,
    // ------------------ ALTERAÇÃO CHAVE 2: Centralizar a grade na tela (para linhas incompletas) ------------------
    justifyContent: 'center', 
    alignItems: 'flex-start',
  }, 
  
  // Títulos: Aumento de fonte e garantia de 100% de largura
  tituloTopo: {
    fontSize: 36, // Aumentado para Desktop
    color: '#8b080fff',
    textAlign: 'center',
    marginBottom: 5,
    marginTop: 40, // Aumentado para desktop
    width: '100%', 
     fontFamily:'Epilogue_700Bold',
  },

  textoTopo: {
    fontSize: 20, // Aumentado para Desktop
    color: '#bb4c4cff',
    textAlign: 'center',
    marginBottom: 40, // Aumentado para desktop
    padding: 3,
    width: '100%',
    fontFamily: 'Epilogue_400Regular'
  },

  Caixa: {
    backgroundColor: '#ffffff',
    borderRadius: 15, 
    // Mantém 2 colunas para mobile
    width: '45%', 
    // ------------------ ALTERAÇÃO CHAVE 3: Limitar largura para criar 4 colunas em telas maiores ------------------
    maxWidth: 250, // Limita o tamanho do card, permitindo que 4 caibam na largura de 1200px
    padding: 12,
    elevation: 8,
    shadowColor: "#c26713ff",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  fotofilme: {
    width: '100%',
    height: 150, // Aumentei a altura para Desktop
    borderRadius: 10,
  },
  
  TituloFilme: {
    fontSize: 18, // Ajustado para Desktop
    color: '#000000ff',
    marginBottom: 3,
    marginTop: 8,
     fontFamily:'Epilogue_600SemiBold',
  },

  TextoPelicula: {
    fontSize: 14, // Ajustado para Desktop
    color: '#666',
     fontFamily: 'Epilogue_400Regular',
  },

  // --- Estilos de Simulação de Navegação Desktop ---
  navbarPlaceholder: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e0d5c0',
    width: '100%',
  },
  navLogo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#8b080fff',
  },
  navList: {
    flexDirection: 'row',
  },
  navItem: {
    color: '#8b080fff',
    paddingHorizontal: 15,
    marginLeft: 10,
    fontWeight: '600',
    fontSize: 16,
  },
  navActive: {
    backgroundColor: '#bb4c4cff',
    color: 'white',
    borderRadius: 5,
    overflow: 'hidden',
  }
});