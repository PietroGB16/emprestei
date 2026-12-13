import { StyleSheet, Text, View } from 'react-native';

import { cores, espaco, raio } from '@/constants/theme';

export function SeloStatus({ devolvido }: { devolvido: boolean }) {
  return (
    <View
      style={[
        styles.selo,
        { backgroundColor: devolvido ? cores.devolvidoFundo : cores.pendenteFundo },
      ]}>
      <Text style={[styles.texto, { color: devolvido ? cores.devolvido : cores.pendente }]}>
        {devolvido ? 'Devolvido' : 'Pendente'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  selo: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: espaco.xs,
    borderRadius: raio.total,
  },
  texto: {
    fontSize: 12,
    fontWeight: '700',
  },
});
