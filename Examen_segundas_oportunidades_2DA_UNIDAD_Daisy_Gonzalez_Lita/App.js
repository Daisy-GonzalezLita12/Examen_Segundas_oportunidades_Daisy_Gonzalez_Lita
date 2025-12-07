import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from './assets/HomeScreen';
// import Informacion from '/sassets/Informacion.js';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="Home" component={HomeScreen} />
        {/* <Stack.Screen name="Informacion" component={Informacion} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
