import { router } from 'expo-router';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity } from 'react-native';

export default function Home(){

  return(
     <ImageBackground source={require('../../../assets/images/fundoAri.jpg')} style={styles.background}>
      <View style={styles.containerPrincipal}>
        <Text style={styles.title}>Datas da tour</Text>

        <View style={styles.container}>
          <TouchableOpacity onPress={() => router.navigate({pathname: '/(tabs)/[id]', params:{id:170, hora: 'Horário: 19:00'}})}>
            <View style={styles.card}>
              <Text style={styles.dataTour}>06 jun 2026 — Oakland, CA</Text>
              <Text style={styles.local}>Oakland Arena</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.navigate({pathname: '/(tabs)/[id]', params:{id:20, hora: 'Horário: 19:30'}})}>
            <View style={styles.card}>
              <Text style={styles.dataTour}>09 jun 2026 — Oakland, CA</Text>
              <Text style={styles.local}>Oakland Arena</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.navigate({pathname: '/(tabs)/[id]', params:{id:300, hora: 'Horário: 20:00'}})}>
            <View style={styles.card}>
              <Text style={styles.dataTour}>13 jun 2026 — Los Angeles, CA</Text>
              <Text style={styles.local}>Crypto.com Arena</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.navigate({pathname: '/(tabs)/[id]', params:{id:57, hora: 'Horário: 19:00'}})}>
            <View style={styles.card}>
              <Text style={styles.dataTour}>14 jun 2026 — Los Angeles, CA</Text>
              <Text style={styles.local}>Crypto.com Arena</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => router.navigate({pathname: '/(tabs)/[id]', params:{id:'0', hora: "Infelizmente as vagas esgotaram nesta data!"}})}>
            <View style={styles.card}>
              <Text style={styles.dataTour}>17 jun 2026 — Inglewood, CA</Text>
              <Text style={styles.local}>Kia Forum</Text>
            </View>
          </TouchableOpacity>

            <View>
              <TouchableOpacity style={styles.button} onPress={() => router.back()}>
                  <Text style={styles.TextButton}>Voltar</Text>
              </TouchableOpacity>
            </View>
          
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
    backgroundColor: "rgba(0,0,0,0.65)", 
    alignItems: "center",
    paddingTop: 50,
    paddingHorizontal: 15,
    gap: 10,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#4da6ff",
    textShadowColor: "rgba(163, 213, 232, 0.9)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 12,
    marginBottom: 30,
    letterSpacing: 3,
    textAlign: "center",
    textTransform: "uppercase",
  },
  container: {
    paddingBottom: 100,
    alignItems: "center",
    gap: 10,
  },
  card: {
    backgroundColor: "rgba(20, 20, 30, 0.7)", 
    borderWidth: 1.5,
    borderColor: "#4da6ff",
    borderRadius: 18,
    paddingVertical: 15,
    paddingHorizontal: 25,
    width: 350,
    height: 90,
    alignItems: "center",
    shadowColor: "#4da6ff",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 12,
    marginBottom: 15,
  },
  dataTour: {
    fontSize: 18,
    fontWeight: "600",
    color: "#e6f2ff",
    textAlign: "center",
    textShadowColor: "rgba(77, 166, 255, 0.7)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
    letterSpacing: 1,
  },
  local: {
    fontSize: 15,
    color: "#a3d5e8",
    marginTop: 5,
    fontStyle: "italic",
    textAlign: "center",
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
})