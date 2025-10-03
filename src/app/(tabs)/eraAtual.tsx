import { View, Text, ImageBackground, StyleSheet, Image } from 'react-native';

export default function eraAtual(){
    return(
        <ImageBackground source={require('../../../assets/images/fundoAri.jpg')} style={styles.background}>
            <View style={styles.containerPrincipal}>

                <Text style={styles.title}>Eternal Sunshine</Text>

                <Image 
                    source={require('../../../assets/images/EternalSunshine.jpg')} 
                    style={styles.image}
                />

            <View style={styles.trackList}>
                <Text style={styles.musica}>1. Intro (End of the World)</Text>
                <Text style={styles.musica}>2. Bye</Text>
                <Text style={styles.musica}>3. Don’t Wanna Break Up Again</Text>
                <Text style={styles.musica}>4. Saturn Returns Interlude</Text>
                <Text style={styles.musica}>5. Eternal Sunshine</Text>
                <Text style={styles.musica}>6. Supernatural</Text>
                <Text style={styles.musica}>7. True Story</Text>
                <Text style={styles.musica}>8. The Boy Is Mine</Text>
                <Text style={styles.musica}>9. Yes, And?</Text>
                <Text style={styles.musica}>10. We Can’t Be Friends (Wait for Your Love)</Text>
                <Text style={styles.musica}>11. I Wish I Hated You</Text>
                <Text style={styles.musica}>12. Imperfect for You</Text>
                <Text style={styles.musica}>13. Ordinary Things (Feat. Nonna)</Text>
                <Text style={styles.musica}>14. Intro (End of the World) — Extended</Text>
                <Text style={styles.musica}>15. Twilight Zone</Text>
                <Text style={styles.musica}>16. Warm</Text>
                <Text style={styles.musica}>17. Dandelion</Text>
                <Text style={styles.musica}>18. Past Life</Text>
                <Text style={styles.musica}>19. Hampstead</Text>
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
      containerPrincipal: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.55)',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 20,
        paddingHorizontal: 15,
        gap: 10,
      },
      title: {
        fontSize: 26,
        fontWeight: '700',
        color: '#1cd6ff',
        textTransform: 'uppercase',
        letterSpacing: 2,
        marginBottom: 15,
        textShadowColor: 'rgba(28,214,255,0.7)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 8,
        textAlign: 'center',
        fontFamily: 'Courier New',
      },
      image: {
        width: 180,
        height: 180, // imagem quadrada maior
        resizeMode: "cover", // mantém a imagem quadrada preenchida
        marginBottom: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#1cd6ff',
      },
      trackList: {
        width: '100%',
      },
      musica: {
        fontSize: 12,
        color: '#e0f7ff',
        marginBottom: 4,
        textShadowColor: 'rgba(28,214,255,0.3)',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 2,
      },
})