import { Stack } from 'expo-router';

import { cores } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { EmprestimosProvider } from '@/contexts/EmprestimosContext';

/** Área logada: só é montada quando existe usuário (ver Stack.Protected no _layout raiz). */
export default function AppLayout() {
  const { usuario } = useAuth();
  if (!usuario) return null;

  return (
    <EmprestimosProvider usuarioId={usuario.id}>
      <Stack
        screenOptions={{
          headerTintColor: cores.primaria,
          headerTitleStyle: { color: cores.texto },
          headerBackTitle: 'Voltar',
          contentStyle: { backgroundColor: cores.fundo },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="emprestimo/[id]" options={{ title: 'Detalhes' }} />
        <Stack.Screen name="emprestimo/form" options={{ title: 'Empréstimo' }} />
      </Stack>
    </EmprestimosProvider>
  );
}
