import type { Ref } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputInstance,
  type TextInputProps,
} from 'react-native';

import { cores, espaco, raio } from '@/constants/theme';

type Props = TextInputProps & {
  rotulo: string;
  erro?: string;
  ref?: Ref<TextInputInstance>;
};

export function CampoTexto({ rotulo, erro, style, ref, ...props }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.rotulo}>{rotulo}</Text>
      <TextInput
        ref={ref}
        placeholderTextColor={cores.textoSecundario}
        style={[styles.input, !!erro && styles.inputComErro, style]}
        accessibilityLabel={rotulo}
        {...props}
      />
      {!!erro && <Text style={styles.erro}>{erro}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: espaco.xs,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.texto,
  },
  input: {
    minHeight: 50,
    paddingHorizontal: espaco.md,
    paddingVertical: 12,
    borderRadius: raio.md,
    borderWidth: 1.5,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
    fontSize: 16,
    color: cores.texto,
  },
  inputComErro: {
    borderColor: cores.erro,
    backgroundColor: cores.erroFundo,
  },
  erro: {
    fontSize: 13,
    color: cores.erro,
  },
});
