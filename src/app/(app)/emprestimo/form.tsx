import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useState } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Botao } from '@/components/Botao';
import { CampoTexto } from '@/components/CampoTexto';
import { EstadoVazio } from '@/components/EstadoVazio';
import { SeletorFoto } from '@/components/SeletorFoto';
import { espaco } from '@/constants/theme';
import { useEmprestimos } from '@/contexts/EmprestimosContext';
import { avisar, mensagemDeErro } from '@/utils/alertas';
import { brParaISO, hojeISO, isoParaBR, mascaraData } from '@/utils/datas';
import { temErros, validarEmprestimo, type ErrosEmprestimo } from '@/utils/validacao';

/** Formulário de criar (sem id) e editar (com ?id=...) um empréstimo. */
export default function FormularioScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { buscarPorId, criar, editar } = useEmprestimos();
  const alturaCabecalho = useHeaderHeight();

  const existente = id ? buscarPorId(id) : undefined;

  const [item, setItem] = useState(existente?.item ?? '');
  const [pessoa, setPessoa] = useState(existente?.pessoa ?? '');
  const [data, setData] = useState(isoParaBR(existente?.dataEmprestimo ?? hojeISO()));
  const [observacoes, setObservacoes] = useState(existente?.observacoes ?? '');
  const [fotoUri, setFotoUri] = useState(existente?.fotoUri ?? null);
  const [erros, setErros] = useState<ErrosEmprestimo>({});
  const [salvando, setSalvando] = useState(false);

  if (id && !existente) {
    return (
      <EstadoVazio
        icone="help-circle-outline"
        titulo="Empréstimo não encontrado"
        mensagem="Ele pode ter sido excluído."
      />
    );
  }

  const limparErro = (campo: keyof ErrosEmprestimo) =>
    setErros((atual) => ({ ...atual, [campo]: undefined }));

  async function handleSalvar() {
    const errosValidacao = validarEmprestimo(item, pessoa, data);
    setErros(errosValidacao);
    const dataEmprestimo = brParaISO(data);
    if (temErros(errosValidacao) || !dataEmprestimo) return;

    setSalvando(true);
    try {
      const dados = { item, pessoa, dataEmprestimo, observacoes, fotoUri };
      if (existente) await editar(existente.id, dados);
      else await criar(dados);
      router.back();
    } catch (erro) {
      avisar('Não foi possível salvar', mensagemDeErro(erro));
      setSalvando(false);
    }
  }

  return (
    <SafeAreaView edges={['bottom']} style={styles.tela}>
      <Stack.Screen options={{ title: existente ? 'Editar empréstimo' : 'Novo empréstimo' }} />

      <KeyboardAvoidingView
        style={styles.tela}
        behavior="padding"
        keyboardVerticalOffset={alturaCabecalho}>
        <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
          <SeletorFoto uri={fotoUri} onChange={setFotoUri} />

          <CampoTexto
            rotulo="O que você emprestou? *"
            placeholder="Ex.: Livro de Cálculo I"
            value={item}
            onChangeText={(texto) => {
              setItem(texto);
              limparErro('item');
            }}
            erro={erros.item}
            maxLength={60}
          />

          <CampoTexto
            rotulo="Para quem? *"
            placeholder="Ex.: João"
            value={pessoa}
            onChangeText={(texto) => {
              setPessoa(texto);
              limparErro('pessoa');
            }}
            erro={erros.pessoa}
            autoCapitalize="words"
            maxLength={60}
          />

          <CampoTexto
            rotulo="Data do empréstimo *"
            placeholder="DD/MM/AAAA"
            value={data}
            onChangeText={(texto) => {
              setData(mascaraData(texto));
              limparErro('data');
            }}
            erro={erros.data}
            keyboardType="number-pad"
            maxLength={10}
          />

          <CampoTexto
            rotulo="Observações"
            placeholder="Ex.: Pediu para devolver antes da prova"
            value={observacoes}
            onChangeText={setObservacoes}
            multiline
            maxLength={300}
            style={styles.observacoes}
          />

          <Botao
            titulo={existente ? 'Salvar alterações' : 'Cadastrar empréstimo'}
            icone="checkmark"
            carregando={salvando}
            onPress={handleSalvar}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
  },
  conteudo: {
    gap: espaco.md,
    padding: espaco.md,
  },
  observacoes: {
    minHeight: 96,
    textAlignVertical: 'top',
  },
});
