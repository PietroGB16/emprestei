import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Botao } from '@/components/Botao';
import { cores, espaco, raio } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { useEmprestimos } from '@/contexts/EmprestimosContext';
import { avisar, confirmar, mensagemDeErro } from '@/utils/alertas';

function iniciais(nome: string) {
  return nome
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join('');
}

export default function PerfilScreen() {
  const { usuario, sair } = useAuth();
  const { emprestimos } = useEmprestimos();
  const [saindo, setSaindo] = useState(false);

  const pendentes = emprestimos.filter((e) => !e.devolvido).length;
  const devolvidos = emprestimos.length - pendentes;

  async function handleSair() {
    const confirmou = await confirmar(
      'Sair da conta',
      'Você vai precisar entrar de novo para ver seus empréstimos.',
      'Sair',
    );
    if (!confirmou) return;

    setSaindo(true);
    try {
      await sair();
      // O Stack.Protected do _layout leva o usuário de volta para o login
    } catch (erro) {
      avisar('Não foi possível sair', mensagemDeErro(erro));
      setSaindo(false);
    }
  }

  if (!usuario) return null;

  return (
    <ScrollView contentContainerStyle={styles.conteudo}>
      <View style={styles.cartao}>
        <View style={styles.avatar}>
          <Text style={styles.avatarTexto}>{iniciais(usuario.nome)}</Text>
        </View>
        <Text style={styles.nome}>{usuario.nome}</Text>
        <Text style={styles.email}>{usuario.email}</Text>
      </View>

      <View style={styles.estatisticas}>
        <Estatistica valor={emprestimos.length} rotulo="Total" cor={cores.texto} />
        <Estatistica valor={pendentes} rotulo="Pendentes" cor={cores.pendente} />
        <Estatistica valor={devolvidos} rotulo="Devolvidos" cor={cores.devolvido} />
      </View>

      <Botao
        titulo="Sair da conta"
        icone="log-out-outline"
        variante="perigo"
        carregando={saindo}
        onPress={handleSair}
      />
    </ScrollView>
  );
}

function Estatistica({ valor, rotulo, cor }: { valor: number; rotulo: string; cor: string }) {
  return (
    <View style={styles.estatistica}>
      <Text style={[styles.valor, { color: cor }]}>{valor}</Text>
      <Text style={styles.rotulo}>{rotulo}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  conteudo: {
    gap: espaco.md,
    padding: espaco.md,
  },
  cartao: {
    alignItems: 'center',
    gap: espaco.xs,
    padding: espaco.lg,
    borderRadius: raio.lg,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  avatar: {
    width: 80,
    height: 80,
    marginBottom: espaco.sm,
    borderRadius: raio.total,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.primaria,
  },
  avatarTexto: {
    fontSize: 30,
    fontWeight: '700',
    color: cores.branco,
  },
  nome: {
    fontSize: 20,
    fontWeight: '700',
    color: cores.texto,
  },
  email: {
    fontSize: 15,
    color: cores.textoSecundario,
  },
  estatisticas: {
    flexDirection: 'row',
    gap: espaco.sm,
  },
  estatistica: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: espaco.md,
    borderRadius: raio.lg,
    borderWidth: 1,
    borderColor: cores.borda,
    backgroundColor: cores.superficie,
  },
  valor: {
    fontSize: 26,
    fontWeight: '800',
  },
  rotulo: {
    fontSize: 13,
    color: cores.textoSecundario,
  },
});
