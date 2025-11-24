import React from "react";
import { View, StyleSheet } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// TELAS
import TelaFluxo from "../páginas/telaFluxo/telaFluxo";
import TelaCalendario from "../páginas/telaCalendario/telaCalendario";
import TelaNoticias from "../páginas/telaNoticias/telaNoticias";
import TelaPerfil from "../páginas/telaPerfil/telaPerfil";

const Tab = createBottomTabNavigator();

export default function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,

        // Ícones
        tabBarIcon: ({ focused }) => {
          let iconName;

          if (route.name === "Noticias") iconName = "newspaper-outline";
          if (route.name === "Calendario") iconName = "calendar-outline";
          if (route.name === "Fluxo") iconName = "cash-outline";
          if (route.name === "Perfil") iconName = "person-outline";

          return (
            <View style={focused ? styles.activeButton : styles.inactiveButton}>
              <Ionicons
                name={iconName}
                size={focused ? 34 : 26}
                color="#555"
              />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Noticias" component={TelaNoticias} />
      <Tab.Screen name="Calendario" component={TelaCalendario} />
      <Tab.Screen name="Fluxo" component={TelaFluxo} />
      <Tab.Screen name="Perfil" component={TelaPerfil} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 85,
    backgroundColor: "#e3e3e3",
    borderTopWidth: 0,
    elevation: 0,
    paddingTop: 10,
    paddingBottom: 20,
    borderRadius: 20,
    position: "absolute",
    left: 10,
    right: 10,
    bottom: 10,
  },

  inactiveButton: {
    width: 60,
    height: 60,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },

  activeButton: {
    width: 70,
    height: 70,
    borderRadius: 50,
    backgroundColor: "#e3e3e3",
    marginTop: -20, // sobe o botão igual ao da imagem
    justifyContent: "center",
    alignItems: "center",

    // sombra suave igual estilo iOS
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 5,
  },
});
