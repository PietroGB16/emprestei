import Ionicons from '@expo/vector-icons/Ionicons';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { cores, espaco, raio } from '@/constants/theme';
import type { NomeIcone } from '@/types';

const VARIANTES = {
  primario: { fundo: cores.primaria, borda: cores.primaria, texto: cores.branco },
  contorno: { fundo: 'transparent', borda: cores.primaria, texto: cores.primaria },
  perigo: { fundo: 'transparent', borda: cores.erro, texto: cores.erro },
};

type Props = Omit<PressableProps, 'style' | 'children'> & {
  titulo: string;
  variante?: keyof typeof VARIANTES;
  icone?: NomeIcone;
  carregando?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function Botao({
  titulo,
  variante = 'primario',
  icone,
  carregando = false,
  disabled,
  style,
  ...props
}: Props) {
  const cor = VARIANTES[variante];
  const desabilitado = disabled || carregando;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: desabilitado, busy: carregando }}
      disabled={desabilitado}
      style={({ pressed }) => [
        styles.botao,
        { backgroundColor: cor.fundo, borderColor: cor.borda },
        (pressed || desabilitado) && styles.apagado,
        style,
      ]}
      {...props}>
      {carregando ? (
        <ActivityIndicator color={cor.texto} />
      ) : (
        <>
          {icone && <Ionicons name={icone} size={20} color={cor.texto} />}
          <Text style={[styles.texto, { color: cor.texto }]}>{titulo}</Text>
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  botao: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.sm,
    paddingHorizontal: espaco.md,
    borderRadius: raio.md,
    borderWidth: 1.5,
  },
  apagado: {
    opacity: 0.7,
  },
  texto: {
    fontSize: 16,
    fontWeight: '600',
  },
});
