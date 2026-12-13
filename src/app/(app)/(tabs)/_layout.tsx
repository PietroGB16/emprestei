import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router/js-tabs';

import { cores } from '@/constants/theme';

const corDoIcone = (focado: boolean) => (focado ? cores.primaria : cores.textoSecundario);

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: cores.primaria,
        tabBarInactiveTintColor: cores.textoSecundario,
        headerTitleStyle: { color: cores.texto },
        sceneStyle: { backgroundColor: cores.fundo },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Empréstimos',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons name="swap-horizontal" size={size} color={corDoIcone(focused)} />
          ),
        }}
      />
      <Tabs.Screen
        name="perfil"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ focused, size }) => (
            <Ionicons name="person-circle-outline" size={size} color={corDoIcone(focused)} />
          ),
        }}
      />
    </Tabs>
  );
}
