import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  SectionList,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { CartaoEmprestimo } from '@/components/CartaoEmprestimo';
import { EstadoVazio } from '@/components/EstadoVazio';
import { cores, espaco, raio } from '@/constants/theme';
import { useEmprestimos } from '@/contexts/EmprestimosContext';
import type { Emprestimo } from '@/types';

/** Separa a lista em "Pendentes" (mais antigos primeiro) e "Devolvidos" (mais recentes primeiro). */
function montarSecoes(emprestimos: Emprestimo[]) {
  const pendentes = emprestimos
    .filter((e) => !e.devolvido)
    .sort((a, b) => a.dataEmprestimo.localeCompare(b.dataEmprestimo));
  const devolvidos = emprestimos
    .filter((e) => e.devolvido)
    .sort((a, b) => (b.dataDevolucao ?? '').localeCompare(a.dataDevolucao ?? ''));

  return [
    { titulo: 'Pendentes', data: pendentes },
    { titulo: 'Devolvidos', data: devolvidos },
  ].filter((secao) => secao.data.length > 0);
}

export default function ListaScreen() {
  const { emprestimos, carregando, erro, recarregar } = useEmprestimos();
  const [atualizando, setAtualizando] = useState(false);

  async function handleAtualizar() {
    setAtualizando(true);
    await recarregar();
    setAtualizando(false);
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color={cores.primaria} />
      </View>
    );
  }

  if (erro) {
    return (
      <EstadoVazio
        icone="cloud-offline-outline"
        titulo="Algo deu errado"
        mensagem={erro}
        acao={{ titulo: 'Tentar novamente', onPress: handleAtualizar, carregando: atualizando }}
      />
    );
  }

  const secoes = montarSecoes(emprestimos);

  return (
    <View style={styles.tela}>
      <SectionList
        sections={secoes}
        keyExtractor={(emprestimo) => emprestimo.id}
        renderItem={({ item }) => (
          <CartaoEmprestimo
            emprestimo={item}
            onPress={() => router.push({ pathname: '/emprestimo/[id]', params: { id: item.id } })}
          />
        )}
        renderSectionHeader={({ section }) => (
          <Text style={styles.secao}>
            {section.titulo} ({section.data.length})
          </Text>
        )}
        ItemSeparatorComponent={() => <View style={styles.separador} />}
        ListEmptyComponent={
          <EstadoVazio
            icone="cube-outline"
            titulo="Nada emprestado por aqui"
            mensagem='Toque no botão "+" para registrar o primeiro empréstimo.'
          />
        }
        contentContainerStyle={secoes.length === 0 ? styles.listaVazia : styles.lista}
        stickySectionHeadersEnabled={false}
        refreshControl={
          <RefreshControl
            refreshing={atualizando}
            onRefresh={handleAtualizar}
            colors={[cores.primaria]}
            tintColor={cores.primaria}
          />
        }
      />

      <Pressable
        onPress={() => router.push('/emprestimo/form')}
        accessibilityRole="button"
        accessibilityLabel="Novo empréstimo"
        style={({ pressed }) => [styles.fab, pressed && styles.fabPressionado]}>
        <Ionicons name="add" size={32} color={cores.branco} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lista: {
    padding: espaco.md,
    paddingBottom: 100, // espaço para o botão flutuante não cobrir o último item
  },
  listaVazia: {
    flexGrow: 1,
  },
  secao: {
    marginTop: espaco.sm,
    marginBottom: espaco.sm,
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: cores.textoSecundario,
  },
  separador: {
    height: espaco.sm,
  },
  fab: {
    position: 'absolute',
    right: espaco.lg,
    bottom: espaco.lg,
    width: 60,
    height: 60,
    borderRadius: raio.total,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.primaria,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  fabPressionado: {
    opacity: 0.85,
  },
});
