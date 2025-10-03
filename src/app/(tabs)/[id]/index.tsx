import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

export default function Id(){
    const { id, hora } = useLocalSearchParams();
    return(
        <ImageBackground source={require('../../../../assets/images/fundoAri.jpg')} style={styles.background}>
            <View style={styles.container}>
                <View>
                    <Text style={styles.titulo}>the eternal sunshine tour</Text>
                    <Text style={styles.subtitulo}>dados</Text>
                </View>
                <View>
                    <Text style={styles.vagas}>Possuí {id} vagas disponivéis!</Text>
                    <Text style={styles.horario}>{hora}</Text>
                </View>              
            </View>
            </ImageBackground>
    )
}

const styles = StyleSheet.create({
    background: {
        flex: 1,
        resizeMode: 'cover',
    },
    container: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.65)", // camada escura sobre a imagem
        alignItems: "center",
        justifyContent: "center",
        padding: 25,
        gap: 300
    },
    titulo: {
        fontSize: 28,
        fontWeight: "bold",
        color: "#4da6ff",
        textAlign: "center",
        marginBottom: 15,
        textTransform: "uppercase",
        letterSpacing: 3,
        textShadowColor: "rgba(163, 213, 232, 0.9)",
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 12,
    },
    subtitulo: {
        fontSize: 20,
        color: "#a3d5e8",
        marginBottom: 25,
        letterSpacing: 2,
        fontStyle: "italic",
        textAlign: "center",
    },
    vagas: {
        fontSize: 18,
        color: "#e6f2ff",
        marginBottom: 15,
        textShadowColor: "rgba(77,166,255,0.6)",
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 6,
        textAlign: "center",
    },
    horario: {
        fontSize: 16,
        color: "#a3d5e8",
        textAlign: "center",
        letterSpacing: 1,
    },
    button: {
        backgroundColor: "#111", // botão quase preto
        paddingVertical: 12,
        paddingHorizontal: 30,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: "#a3d5e8", // contorno azul claro
        shadowColor: "#a3d5e8", // glow azulado
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.8,
        shadowRadius: 15,
        elevation: 10,
    },
      TextButton: {
        fontSize: 16,
        fontWeight: "600",
        color: "#a3d5e8", // texto azul neon
        textTransform: "uppercase",
        letterSpacing: 1,
    }
});