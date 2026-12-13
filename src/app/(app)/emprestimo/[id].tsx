import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Botao } from '@/components/Botao';
import { EstadoVazio } from '@/components/EstadoVazio';
import { SeloStatus } from '@/components/SeloStatus';
import { cores, espaco, raio } from '@/constants/theme';
import { useEmprestimos } from '@/contexts/EmprestimosContext';
import type { NomeIcone } from '@/types';
import { avisar, confirmar, mensagemDeErro } from '@/utils/alertas';
import { isoParaBR, tempoDecorrido } from '@/utils/datas';

export default function DetalheScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { buscarPorId, alternarDevolvido, excluir } = useEmprestimos();
  const [alterandoStatus, setAlterandoStatus] = useState(false);

  const emprestimo = buscarPorId(id);

  if (!emprestimo) {
    return (
      <EstadoVazio
        icone="help-circle-outline"
        titulo="Empréstimo não encontrado"
        mensagem="Ele pode ter sido excluído."
      />
    );
  }

  const handleAlternarStatus = async () => {
    setAlterandoStatus(true);
    try {
      await alternarDevolvido(emprestimo.id);
    } catch (erro) {
      avisar('Não foi possível atualizar', mensagemDeErro(erro));
    } finally {
      setAlterandoStatus(false);
    }
  };

  const handleExcluir = async () => {
    const confirmou = await confirmar(
      'Excluir empréstimo',
      `Tem certeza que deseja excluir "${emprestimo.item}"? Essa ação não pode ser desfeita.`,
      'Excluir',
    );
    if (!confirmou) return;

    // Volta para a lista primeiro; o item some de lá assim que a exclusão termina
    router.back();
    try {
      await excluir(emprestimo.id);
    } catch (erro) {
      avisar('Não foi possível excluir', mensagemDeErro(erro));
    }
  };

  const { item, pessoa, fotoUri, devolvido, dataEmprestimo, dataDevolucao, observacoes } =
    emprestimo;

  return (
    <SafeAreaView edges={['bottom']} style={styles.tela}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        {fotoUri ? (
          <Image source={{ uri: fotoUri }} style={styles.foto} />
        ) : (
          <View style={[styles.foto, styles.semFoto]}>
            <Ionicons name="cube-outline" size={64} color={cores.primaria} />
          </View>
        )}

        <View style={styles.titulo}>
          <Text style={styles.item}>{item}</Text>
          <SeloStatus devolvido={devolvido} />
        </View>

        <View style={styles.cartao}>
          <Informacao icone="person-outline" rotulo="Emprestado para" valor={pessoa} />
          <Informacao
            icone="calendar-outline"
            rotulo="Data do empréstimo"
            valor={
              devolvido
                ? isoParaBR(dataEmprestimo)
                : `${isoParaBR(dataEmprestimo)} (${tempoDecorrido(dataEmprestimo)})`
            }
          />
          {devolvido && dataDevolucao && (
            <Informacao
              icone="checkmark-circle-outline"
              rotulo="Devolvido em"
              valor={isoParaBR(dataDevolucao)}
            />
          )}
          {!!observacoes && (
            <Informacao icone="document-text-outline" rotulo="Observações" valor={observacoes} />
          )}
        </View>
      </ScrollView>

      <View style={styles.acoes}>
        <Botao
          titulo={devolvido ? 'Marcar como pendente' : 'Marcar como devolvido'}
          icone={devolvido ? 'arrow-undo-outline' : 'checkmark-done'}
          carregando={alterandoStatus}
          onPress={handleAlternarStatus}
        />
        <View style={styles.linha}>
          <Botao
            titulo="Editar"
            icone="create-outline"
            variante="contorno"
            onPress={() =>
              router.push({ pathname: '/emprestimo/form', params: { id: emprestimo.id } })
            }
            style={styles.flex}
          />
          <Botao
            titulo="Excluir"
            icone="trash-outline"
            variante="perigo"
            onPress={handleExcluir}
            style={styles.flex}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

function Informacao({ icone, rotulo, valor }: { icone: NomeIcone; rotulo: string; valor: string }) {
  return (
    <View style={styles.informacao}>
      <Ionicons name={icone} size={22} color={cores.primaria} />
      <View style={styles.flex}>
        <Text style={styles.rotulo}>{rotulo}</Text>
        <Text style={styles.valor}>{valor}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
  },
  flex: {
    flex: 1,
  },
  conteudo: {
    gap: espaco.md,
    padding: espaco.md,
  },
  foto: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: raio.lg,
  },
  semFoto: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.primariaClara,
  },
  titulo: {
    gap: espaco.sm,
  },
  item: {
    fontSize: 24,
    fontWeight: '800',
    color: cores.texto,
  },
  cartao: {
    gap: espaco.md,
    padding: espaco.md,
    borderRadius: raio.lg,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  informacao: {
    flexDirection: 'row',
    gap: espaco.md,
  },
  rotulo: {
    fontSize: 13,
    color: cores.textoSecundario,
  },
  valor: {
    fontSize: 16,
    color: cores.texto,
  },
  acoes: {
    gap: espaco.sm,
    padding: espaco.md,
    borderTopWidth: 1,
    borderTopColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  linha: {
    flexDirection: 'row',
    gap: espaco.sm,
  },
});
