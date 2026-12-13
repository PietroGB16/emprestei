import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { cores, espaco } from '@/constants/theme';
import type { NomeIcone } from '@/types';

import { Botao } from './Botao';

type Props = {
  icone: NomeIcone;
  titulo: string;
  mensagem: string;
  acao?: {
    titulo: string;
    onPress: () => void;
    carregando?: boolean;
  };
};

/** Mensagem centralizada para listas vazias, erros e itens não encontrados. */
export function EstadoVazio({ icone, titulo, mensagem, acao }: Props) {
  return (
    <View style={styles.container}>
      <Ionicons name={icone} size={56} color={cores.textoSecundario} />
      <Text style={styles.titulo}>{titulo}</Text>
      <Text style={styles.mensagem}>{mensagem}</Text>
      {acao && (
        <Botao
          titulo={acao.titulo}
          variante="contorno"
          carregando={acao.carregando}
          onPress={acao.onPress}
          style={styles.botao}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.sm,
    padding: espaco.xl,
  },
  titulo: {
    fontSize: 18,
    fontWeight: '700',
    color: cores.texto,
    textAlign: 'center',
  },
  mensagem: {
    fontSize: 15,
    color: cores.textoSecundario,
    textAlign: 'center',
  },
  botao: {
    marginTop: espaco.md,
    alignSelf: 'stretch',
  },
});
