import React from 'react';
import { StyleSheet, Text, View, ScrollView, Image } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import perfil from "../assets/perfil.jpeg"; // Assumindo que o caminho está correto

export default function AboutMe() {
    return (
        <ScrollView 
            style={styles.scrollView}
            contentContainerStyle={styles.container} 
        >
            
           

            <View style={styles.main}>
                
                {/* 1. SEÇÃO DO CABEÇALHO/FOTO (Ajustado) */}
                
                <View style={styles.headerBackground} />
                
                {/* Container para a foto que fica sobreposta */}
                <View style={styles.photoWrapper}> 
                    <Image source={perfil} style={styles.profileImage} />
                </View>
                
                <Text style={styles.tituloTopo}>
                    Avaliação DDM 2°Info
                </Text>
                
                {/* 2. SEÇÃO DAS CAIXAS DE INFORMAÇÃO (Layout em Grid) */}
                <View style={styles.boxesContainer}>
                    
                    {/* Caixa 1: Sobre mim (100% no mobile, 50% no desktop) */}
                    <View style={[styles.Caixa, { borderLeftColor: "#750307ff" }]}>
                        <Text style={styles.TituloCaixa}>
                            <FontAwesome name="user-circle" size={22} color='#8b080fff' /> Sobre mim
                        </Text>
                        <Text style={styles.TextoCaixa}>
                            Oi! Eu sou a Valentina e sou a criadora do "Sétimo Frame".
                            Atualmente, estou no 2º ano do Ensino Médio com Técnico em Informática e esse projeto é um pedacinho de tudo que aprendi até agora.
                            Aqui eu juntei todos os conhecimentos de desenvolvimento que adquiri nas aulas de DDM e Informática e complementei com muitas pesquisas por conta própria.
                        </Text>
                    </View>

                    {/* Caixa 2: Desenvolvimento (100% no mobile, 50% no desktop) */}
                    <View style={[styles.Caixa, { borderLeftColor: "#92070cff" }]}>
                        <Text style={styles.TituloCaixa}>
                            <FontAwesome name="code" size={22} color='#8b080fff' /> Desenvolvimento
                        </Text>
                        <Text style={styles.TextoCaixa}>
                            Este aplicativo foi desenvolvido como parte de um estudo sobre a Película 35mm e as tecnologias de desenvolvimento mobile (React Native/Expo).
                            O objetivo foi criar uma experiência educacional e interativa sobre o tema.
                        </Text>
                    </View>

                    {/* Caixa 3: Aplicativo (100% no mobile, 50% no desktop - ocupa a linha de baixo) */}
                    <View style={[styles.Caixa, { borderLeftColor: "#c4070dff", maxWidth: 460 }]}>
                        <Text style={styles.TituloCaixa}>
                            <FontAwesome name="film" size={22} color='#8b080fff' /> Aplicativo
                        </Text>
                        <Text style={styles.TextoCaixa}>
                            Criar o "Sétimo Frame" foi uma jornada de aprendizado incrível para aplicar na prática as minhas habilidades e prestar uma homenagem à magia da película 35mm.
                        </Text>
                    </View>

                </View>

            </View>
        </ScrollView>
    );
}


const styles = StyleSheet.create({
    scrollView: {
        flex: 1,
        backgroundColor: '#f8edd4ff',
    },
    container: {
        // CHAVE DA CENTRALIZAÇÃO
        maxWidth: 1000,
        width: '100%',
        alignSelf: 'center', // Centraliza o container na tela do navegador
        padding: 24,
    },
    main: {
        flex: 1,
        width: '100%',
        // Usamos position: relative para que o photoWrapper se posicione corretamente
        position: 'relative', 
    },

    // --- 1. ESTILOS DO CABEÇALHO/FOTO CORRIGIDOS ---

    headerBackground: {
        backgroundColor: '#530202ff',
        height: 120, 
        width: '300%',
        position: 'absolute',
        top: 0,
        left: -500,
        marginTop: -24, 
    },

    photoWrapper: {
       
        width: '100%',
        alignItems: 'center',
        // O marginTop negativo "puxa" a foto para cima, sobrepondo o headerBackground
        marginTop: 35, 
        zIndex: 10, // Garante que a foto fique por cima do background e dos textos
    },

    profileImage: {
        width: 130, // Aumentei um pouco para desktop
        height: 130,
        borderRadius: 65,
        borderWidth: 6,
        borderColor: '#530202ff', 
    },

    // --- 2. TÍTULO E CAIXAS ---
    tituloTopo: {
        fontSize: 32, // Aumentado para desktop
        color: '#8b080fff',
        textAlign: 'center',
       
        marginTop: 40, 
        marginBottom: 30,
        width: '100%',
     fontFamily: 'Epilogue_700Bold',
    },

    boxesContainer: {
        // CHAVE DA COLUNA DUPLA
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 20, // Espaço entre as caixas
        paddingBottom: 40,
    },

    Caixa: {
        backgroundColor: '#fffafaff',
        borderRadius: 10,
        width: '100%', // Para mobile
        maxWidth: 480, // Limita o tamanho (metade de 1000px, com espaço para o gap)
        flexBasis: '48%', // Garante que caibam duas por linha no desktop
        padding: 20, // Aumentei o padding interno
        elevation: 5,
        shadowColor: "#d35555ff",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginBottom: 20, // Espaço entre as linhas
        borderLeftWidth: 8,
    },

    TituloCaixa: {
        fontSize: 22, // Aumentado para desktop
        color: '#8b080fff',
        marginBottom: 10,
        fontWeight: '600',
        fontFamily: 'Epilogue_500Medium'
    },

    TextoCaixa: {
        fontSize: 16, // Aumentado para desktop
        color: '#666',
       fontFamily: 'Epilogue_400Regular', 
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