import { StyleSheet, Text, View, ScrollView, TouchableOpacity} from "react-native";
import { useRouter } from 'expo-router';
import FontAwesome6 from '@expo/vector-icons/FontAwesome6';
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import Fontisto from '@expo/vector-icons/Fontisto';


export default function Page() {
    
  const router = useRouter();
    const onStartInteractive = () => {
        router.push('/Adivinha35mm');
    };

    return (
        <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={styles.container} 
        >
          
        
            <View style={styles.main}>
                
          
                <Text style={styles.tituloTopo}>
                    Película 35mm <FontAwesome5 name="film" size={32} color="" /> {/* Ícone maior */}
                </Text>
                <Text style={styles.textoTopo}>
                    Tudo sobre a base analógica do cinema clássico.
                </Text>

                
                {/* Cards de Informação (100% da largura do 'main') */}

                <View style={[styles.Caixa, { borderLeftColor:"#630407ff" }] }>
                    <Text style={styles.TituloCaixa}>
                        <FontAwesome6 name="film" size={20} color="" />  O que é 35mm? 
                    </Text>
                    
                    <Text style={styles.TextoCaixa}>
                        Formato físico padrão do cinema clássico, onde a imagem é registrada quimicamente no rolo de filme.
                    </Text>
                </View>


                <View style={[styles.Caixa, { borderLeftColor:"#8a060aff" }]}>
                    <Text style={styles.TituloCaixa}>
                        <FontAwesome6 name="star" size={20} color="" />  Legado e Estética
                    </Text>
                    
                    <Text style={styles.TextoCaixa}>
                        Padrão profissional por mais de 100 anos, ainda escolhida por grandes diretores pela sua textura única.
                    </Text>
                </View>


                
                <View style={[styles.Caixa, { borderLeftColor:"#b4060cff" }]}>
                    <Text style={styles.TituloCaixa}>
                        <FontAwesome6 name="camera-retro" size={20} color="" />  Detalhes Técnicos
                    </Text>
                    <Text style={styles.TextoCaixa}>
                        Projetado a 24 FPS (Quadros por Segundo) e utiliza perfurações laterais para o transporte da película.
                    </Text>
                </View>

                
                <View style={[styles.Caixa,  { borderLeftColor:"#ce050cff" }]}>
                    <Text style={styles.TituloCaixa}>
                        <FontAwesome6 name="arrows-left-right" size={20} color="" /> Analógico vs Digital
                    </Text>
                    <Text style={styles.TextoCaixa}>
                        A diferença chave é o "grão" orgânico do 35mm contra a nitidez extrema e precisão de cor do digital.
                    </Text>
                </View>
                
                
                <TouchableOpacity 
                    style={styles.labButton} 
                    onPress={onStartInteractive}
                >
                    <Text style={styles.labButtonText}>
                        <Fontisto name="film" size={22} color="white" /> Iniciar Quiz 
                    </Text>
                </TouchableOpacity>

            </View> 
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
        backgroundColor: "#f8edd4ff",
    },

    container: {
        // --- CHAVE DA CENTRALIZAÇÃO DESKTOP ---
        maxWidth: 1000, // Limite de largura para telas grandes
        width: '100%',
        alignSelf: 'center', // Centraliza o container na tela do navegador
        padding: 24,
    },
    main: {
        flex: 1,
        justifyContent: "flex-start", 
        // Remover maxWidth: 960 daqui, pois já está no container
        width: '100%', 
    }, 
    
    // --- Ajustes de Fonte para Desktop ---
    tituloTopo: {
        fontSize: 36, // Aumentado para desktop
        color: '#8b080fff',
        textAlign: 'center',
        marginBottom: 5,
        marginTop: 40, // Mais espaço no topo
        width: '100%',
         fontFamily:'Epilogue_700Bold', 
    },

    textoTopo: {
        fontSize: 20, // Aumentado para desktop
        color: '#bb4c4cff',
        textAlign: 'center',
        marginBottom: 30, // Mais margem
        marginTop: 10 ,
        padding: 3,
        width: '100%',
        fontFamily: 'Epilogue_400Regular' 
    },

    Caixa: {
        backgroundColor: '#ffffff',
        borderRadius: 10,
        width: '100%', // Continua 100% da largura do 'main'
        padding: 15,
        elevation: 5,
        shadowColor: "#d35555ff",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: 20, 
        borderLeftWidth: 8,
        borderLeftColor: '#8b080fff'
    },
    
    TituloCaixa: {
        fontSize: 22, // Aumentado para desktop
        color: '#8b080fff',
        marginBottom: 3,
         fontFamily:'Epilogue_600SemiBold', 
    },
    
    TextoCaixa: {
        fontSize: 16, // Aumentado para desktop
        color: '#666',
        fontFamily: 'Epilogue_400Regular', 
    },

    labButton: {
        backgroundColor: '#aa2b0cff',
        padding: 18, // Aumentei o padding
        borderRadius: 30,
        marginTop: 25, // Mais espaço
        marginBottom: 40,
        
        // --- CHAVE DA CENTRALIZAÇÃO DO BOTÃO ---
        width: 300, // Limita a largura do botão em desktop
        alignSelf: 'center', // Centraliza o botão na tela
        // --- FIM CHAVE DA CENTRALIZAÇÃO ---

        elevation: 8,
        shadowColor: '#9c3107ff',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 6,
    },
    labButtonText: {
        color: '#ffeddeff',
        fontSize: 20, // Aumentado para desktop
        textAlign: 'center',
        fontFamily:'Epilogue_700Bold',
    },

    // --- Estilos de Simulação de Navegação Desktop (Reutilizados) ---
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
    // --- FIM dos Estilos de Navegação ---
});