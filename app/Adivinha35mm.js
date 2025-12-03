import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity, Alert } from "react-native";
import { useState } from 'react'; 
// Importações das imagens...
import carro35 from "../assets/carro35.jpg"; 
import taxidigi from "../assets/taxidigi.jpg";
import rio35 from "../assets/rio35.jpg";
import riodigi from "../assets/riodigi.jpg";
import sinuca35 from "../assets/sinuca35.png"; 
import sinucadigi from "../assets/sinucadigi.jpg";
import picnic35 from "../assets/picnic35.jpg";
import picnicdigi from "../assets/picnicdigi.jpg";


// Componente OpcaoQuiz (Mantido)
const OpcaoQuiz = ({ imagem, ehCorreta, onPress }) => {
    return (
        <TouchableOpacity
            style={styles.opcaoBotao}
            onPress={() => onPress(ehCorreta)}
        >
            <Image
                source={imagem}
                style={styles.opcaoImagem}
                resizeMode="cover"
            />
        </TouchableOpacity>
    );
};


export default function QuizManual() {

    const [pontuacao, setPontuacao] = useState(0);
    
    // Lista de perguntas (Mantida)
    const perguntas = [
      { id: 1, pergunta: "Qual destas imagens é analógica?", correta: carro35, errada: taxidigi },
      { id: 2, pergunta: "Qual destas imagens é digital?", correta: riodigi, errada: rio35 },
      { id: 3, pergunta: "Qual destas imagens é analógica?", correta: sinuca35, errada: sinucadigi },
      { id: 4, pergunta: "Qual destas imagens é digital?", correta: picnicdigi, errada: picnic35 },
    ];

    const handleResposta = (ehCorreta) => {
        if (ehCorreta) {
            setPontuacao(pontuacao + 1);
            Alert.alert("Parabéns! ", "Você acertou!");
        } else {
            Alert.alert("Errado! ", "Não foi dessa vez.");
        }
    };


    return (
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.container}>
            
            <View style={styles.main}>

                <Text style={styles.tituloTopo}>
                    Adivinhe a Película
                </Text>
                <Text style={styles.textoTopo}>
                    Sua pontuação: {pontuacao}
                </Text>
                
                {/* O CONTAINER quizGrid faz o trabalho de grid */}
                <View style={styles.quizGrid}> 

                  {perguntas.map((p) => (
                    // O style={styles.caixaPergunta} define a largura
                    <View key={p.id} style={styles.caixaPergunta}> 
                        <Text style={styles.perguntaTexto}>
                            {p.pergunta}
                        </Text>
                        
                        <View style={styles.opcoesContainer}>
                            <OpcaoQuiz 
                                imagem={p.errada} 
                                ehCorreta={false}
                                onPress={handleResposta}
                            />
                            <OpcaoQuiz 
                                imagem={p.correta} 
                                ehCorreta={true}
                                onPress={handleResposta}
                            />
                        </View>
                    </View>
                  ))}
                  
                </View>
                {/* FIM DO GRID */}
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
        // Centraliza o conteúdo e define a largura máxima para desktop
        maxWidth: 1200, 
        width: '100%',
        alignSelf: 'center', 
        padding: 24,
    },
    main: {
        flex: 1,
        width: '100%',
        // Adiciono um padding horizontal negativo para "puxar" o quizGrid para a borda do container
        // Opcional, mas ajuda a alinhar o conteúdo.
        paddingHorizontal: 0, 
    },

    // --- ESTILO QUE CRIA AS 2 COLUNAS ---
    quizGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between', // Distribui o espaço entre as caixas
        gap: 30, // Espaço entre as caixas
    },
    
    // --- Títulos e Textos ---
    tituloTopo: {
        fontSize: 36, 
        color: '#8b080fff',
        textAlign: 'center',
        marginBottom: 5,
        marginTop: 40,
        fontFamily:'Epilogue_700Bold',
    },

    textoTopo: {
        fontSize: 20, 
        color: '#bb4c4cff',
        textAlign: 'center',
        marginBottom: 30, 
         fontFamily: 'Epilogue_500Medium'
    },
    
    caixaPergunta: {
        backgroundColor: '#ffffff',
        borderRadius: 15, 
        padding: 20, 
        elevation: 8,
        shadowColor: "#c26713ff",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: 30, 
        
        // --- CHAVE: FORÇA LARGURA PARA DUAS CAIXAS ---
        width: '100%', 
        maxWidth: 570, // Garante que a caixa não seja maior que 570px
        flexBasis: '48%', // Garante que em telas estreitas, se comporte bem (opcional, mas recomendado)
    },

    perguntaTexto: {
        fontSize: 20, 
        textAlign: 'center',
        marginBottom: 25,
        color: '#b95909ff',
        fontFamily: "Epilogue_600SemiBold",
    },

    opcoesContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between', 
        gap: 15,
    },

    opcaoBotao: {
        width: '45%',
        aspectRatio: 1,
        borderRadius: 10,
        overflow: 'hidden',
        borderWidth: 0,
    },
    
    opcaoImagem: {
        width: '100%',
        height: '100%',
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
});