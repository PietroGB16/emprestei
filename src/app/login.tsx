import Ionicons from '@expo/vector-icons/Ionicons';
import { useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type TextInputInstance,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Botao } from '@/components/Botao';
import { CampoTexto } from '@/components/CampoTexto';
import { cores, espaco, raio } from '@/constants/theme';
import { useAuth } from '@/contexts/AuthContext';
import { mensagemDeErro } from '@/utils/alertas';
import { temErros, validarLogin, type ErrosLogin } from '@/utils/validacao';

export default function LoginScreen() {
  const { entrar } = useAuth();
  const senhaRef = useRef<TextInputInstance>(null);

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erros, setErros] = useState<ErrosLogin>({});
  const [erroLogin, setErroLogin] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function handleEntrar() {
    Keyboard.dismiss();
    setErroLogin(null);

    const errosValidacao = validarLogin(email, senha);
    setErros(errosValidacao);
    if (temErros(errosValidacao)) return;

    setEnviando(true);
    try {
      await entrar(email, senha);
      // Não precisa navegar: o Stack.Protected do _layout troca para a área logada
    } catch (erro) {
      setErroLogin(mensagemDeErro(erro));
      setEnviando(false);
    }
  }

  return (
    <SafeAreaView style={styles.tela}>
      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView contentContainerStyle={styles.conteudo} keyboardShouldPersistTaps="handled">
          <View style={styles.cabecalho}>
            <View style={styles.logo}>
              <Ionicons name="swap-horizontal" size={44} color={cores.branco} />
            </View>
            <Text style={styles.titulo}>Emprestei</Text>
            <Text style={styles.subtitulo}>Saiba sempre com quem estão as suas coisas.</Text>
          </View>

          {erroLogin && (
            <View style={styles.alerta} accessibilityRole="alert">
              <Ionicons name="alert-circle" size={20} color={cores.erro} />
              <Text style={styles.alertaTexto}>{erroLogin}</Text>
            </View>
          )}

          <CampoTexto
            rotulo="E-mail"
            placeholder="seu@email.com"
            value={email}
            onChangeText={(texto) => {
              setEmail(texto);
              setErros((atual) => ({ ...atual, email: undefined }));
            }}
            erro={erros.email}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="email"
            returnKeyType="next"
            submitBehavior="submit"
            onSubmitEditing={() => senhaRef.current?.focus()}
          />

          <CampoTexto
            ref={senhaRef}
            rotulo="Senha"
            placeholder="Sua senha"
            value={senha}
            onChangeText={(texto) => {
              setSenha(texto);
              setErros((atual) => ({ ...atual, senha: undefined }));
            }}
            erro={erros.senha}
            secureTextEntry
            autoCapitalize="none"
            autoComplete="password"
            returnKeyType="done"
            onSubmitEditing={handleEntrar}
          />

          <Botao titulo="Entrar" carregando={enviando} onPress={handleEntrar} style={styles.botao} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundo,
  },
  flex: {
    flex: 1,
  },
  conteudo: {
    flexGrow: 1,
    justifyContent: 'center',
    gap: espaco.md,
    padding: espaco.lg,
  },
  cabecalho: {
    alignItems: 'center',
    gap: espaco.sm,
    marginBottom: espaco.lg,
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: raio.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: cores.primaria,
  },
  titulo: {
    fontSize: 32,
    fontWeight: '800',
    color: cores.texto,
  },
  subtitulo: {
    fontSize: 15,
    color: cores.textoSecundario,
    textAlign: 'center',
  },
  alerta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaco.sm,
    padding: espaco.md,
    borderRadius: raio.md,
    backgroundColor: cores.erroFundo,
  },
  alertaTexto: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: cores.erro,
  },
  botao: {
    marginTop: espaco.sm,
  },
});
