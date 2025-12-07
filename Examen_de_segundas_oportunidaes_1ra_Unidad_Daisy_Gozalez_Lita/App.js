import * as React from 'react';
import { StyleSheet, View } from 'react-native';
import { Provider as PaperProvider, BottomNavigation } from 'react-native-paper';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import MyComponent from './assets/Componentes/Mycomponent';
import Card1 from './assets/Componentes/card1';

export default function App() {
  const [index, setIndex] = React.useState(0);

  const routes = [
    { key: 'home', title: 'Inicio', icon: 'home' },
    { key: 'favorites', title: 'Favoritos', icon: 'heart' },
    { key: 'profile', title: 'Perfil', icon: 'account' },
  ];

  const renderScene = BottomNavigation.SceneMap({
    home: () => <Card1 />,
    favorites: () => <View style={styles.page}><Card1 /></View>,
    profile: () => <View style={styles.page}><Card1 /></View>,
  });

  const renderIcon = ({ route, focused, color }) => (
    <MaterialCommunityIcons
      name={route.icon}
      size={28}
      color={color}
    />
  );

  return (
    <SafeAreaProvider>
      <PaperProvider>

        <MyComponent />

        <BottomNavigation
          navigationState={{ index, routes }}
          onIndexChange={setIndex}
          renderScene={renderScene}
          renderIcon={renderIcon}
        />

      </PaperProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    padding: 20,
  },
});
