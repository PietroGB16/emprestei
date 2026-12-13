import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { cores, espaco, raio } from '@/constants/theme';
import type { Emprestimo } from '@/types';
import { isoParaBR, tempoDecorrido } from '@/utils/datas';

import { SeloStatus } from './SeloStatus';

type Props = {
  emprestimo: Emprestimo;
  onPress: () => void;
};

export function CartaoEmprestimo({ emprestimo, onPress }: Props) {
  const { item, pessoa, fotoUri, devolvido, dataEmprestimo, dataDevolucao } = emprestimo;

  const quando =
    devolvido && dataDevolucao
      ? `Devolvido em ${isoParaBR(dataDevolucao)}`
      : `Emprestado ${tempoDecorrido(dataEmprestimo)}`;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${item}, emprestado para ${pessoa}`}
      style={({ pressed }) => [styles.cartao, pressed && styles.pressionado]}>
      {fotoUri ? (
        <Image source={{ uri: fotoUri }} style={styles.foto} />
      ) : (
        <View style={[styles.foto, styles.semFoto]}>
          <Ionicons name="cube-outline" size={28} color={cores.primaria} />
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.item} numberOfLines={1}>
          {item}
        </Text>
        <Text style={styles.pessoa} numberOfLines={1}>
          com {pessoa}
        </Text>
        <Text style={styles.quando}>{quando}</Text>
      </View>

      <SeloStatus devolvido={devolvido} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.md,
    padding: espaco.md,
    borderRadius: raio.lg,
    backgroundColor: cores.superficie,
    borderWidth: 1,
    borderColor: cores.borda,
  },
  pressionado: {
    opacity: 0.75,
  },
  foto: {
    width: 60,
    height: 60,
    borderRadius: raio.md,
  },
  semFoto: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.primariaClara,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  item: {
    fontSize: 16,
    fontWeight: '700',
    color: cores.texto,
  },
  pessoa: {
    fontSize: 14,
    color: cores.texto,
  },
  quando: {
    fontSize: 13,
    color: cores.textoSecundario,
  },
});
