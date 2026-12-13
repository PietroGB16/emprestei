import { SplashScreen, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { AuthProvider, useAuth } from '@/contexts/AuthContext';

// Mantém a splash screen visível até descobrirmos se existe uma sessão salva
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <AuthProvider>
      <StatusBar style="dark" />
      <RootNavigator />
    </AuthProvider>
  );
}

function RootNavigator() {
  const { usuario, carregando } = useAuth();

  useEffect(() => {
    if (!carregando) SplashScreen.hide();
  }, [carregando]);

  if (carregando) return null;

  // Proteção de rotas: o grupo (app) só existe com usuário logado e o login só sem usuário.
  // Ao entrar ou sair, o Expo Router redireciona sozinho para a tela permitida.
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!!usuario}>
        <Stack.Screen name="(app)" />
      </Stack.Protected>
      <Stack.Protected guard={!usuario}>
        <Stack.Screen name="login" />
      </Stack.Protected>
    </Stack>
  );
}
