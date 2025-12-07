import { Text, View, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function HomeScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      
      {/* Botón en esquina superior derecha */}
      <TouchableOpacity 
        style={{
          position: 'absolute',
          top: 15,
          right: 15,
          backgroundColor: '#007bff',
          paddingVertical: 8,
          paddingHorizontal: 15,
          borderRadius: 8
        }}
        // onPress={() => navigation.navigate('Informacion')}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Info</Text>
      </TouchableOpacity>

      {/* Imagen centrada */}
      <Image 
        source={require('./IMG_20240822_214705_216.jpg')} 
        style={{ width: 200, height: 200, marginBottom: 15 }}
        resizeMode="contain"
      />
<View
  style={{
    flexDirection: 'row',
    gap: 10,
    
    padding: 10,
    borderRadius: 10,
    marginTop: 15
  }}
>
  <Text style={{ flex: 1, fontSize: 18, textAlign: 'justify' }}>
    Una moto es básicamente una bicicleta que se comió un motor y se volvió adicta a la adrenalina.
  </Text>

  <Text style={{ flex: 1, fontSize: 18, textAlign: 'justify' }}>
    Es ese vehículo de dos ruedas que te permite saber si realmente te gusta el clima: si llueve, te mojas; si hace sol, te asas; si hace frío, te congelas. ¡Es una experiencia sensorial completa!
  </Text>
</View>

    </SafeAreaView>
  );
}
