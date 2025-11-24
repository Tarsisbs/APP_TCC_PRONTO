import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import telaLogin from './src/páginas/telaLogin/telaLogin';
import telaCadastro from './src/páginas/telaCadastro/telaCadastro';
import Tabs from './src/navigation/Tabs';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: {
            backgroundColor: 'transparent',
          },
          headerTitleStyle: {
            fontWeight: 'bold',
            fontSize: 18,
          },
        }}
      >
        <Stack.Screen
          name="Login"
          component={telaLogin}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Cadastro"
          component={telaCadastro}
          options={{ headerShown: false }}
        />

        {/* Depois de logar, o usuário vai para as abas */}
        <Stack.Screen
          name="HomeTabs"
          component={Tabs}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
