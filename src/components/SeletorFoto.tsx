import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { cores, espaco, raio } from '@/constants/theme';
import { escolherDaGaleria, tirarFoto } from '@/services/fotoService';
import { avisar, mensagemDeErro } from '@/utils/alertas';

import { Botao } from './Botao';

type Props = {
  uri: string | null;
  onChange: (uri: string | null) => void;
};

/** Recurso nativo: foto do item pela câmera ou pela galeria (expo-image-picker). */
export function SeletorFoto({ uri, onChange }: Props) {
  async function selecionar(origem: 'camera' | 'galeria') {
    try {
      const novaUri = origem === 'camera' ? await tirarFoto() : await escolherDaGaleria();
      if (novaUri) onChange(novaUri);
    } catch (erro) {
      avisar(
        origem === 'camera' ? 'Não foi possível abrir a câmera' : 'Não foi possível abrir a galeria',
        mensagemDeErro(erro),
      );
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.rotulo}>Foto do item (opcional)</Text>

      {uri ? (
        <View>
          <Image source={{ uri }} style={styles.foto} />
          <Pressable
            onPress={() => onChange(null)}
            accessibilityRole="button"
            accessibilityLabel="Remover foto"
            hitSlop={8}
            style={styles.remover}>
            <Ionicons name="close" size={20} color={cores.branco} />
          </Pressable>
        </View>
      ) : (
        <View style={[styles.foto, styles.semFoto]}>
          <Ionicons name="image-outline" size={40} color={cores.textoSecundario} />
          <Text style={styles.semFotoTexto}>Nenhuma foto</Text>
        </View>
      )}

      <View style={styles.botoes}>
        <Botao
          titulo="Câmera"
          icone="camera-outline"
          variante="contorno"
          onPress={() => selecionar('camera')}
          style={styles.botao}
        />
        <Botao
          titulo="Galeria"
          icone="images-outline"
          variante="contorno"
          onPress={() => selecionar('galeria')}
          style={styles.botao}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: espaco.sm,
  },
  rotulo: {
    fontSize: 14,
    fontWeight: '600',
    color: cores.texto,
  },
  foto: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: raio.lg,
  },
  semFoto: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaco.xs,
    backgroundColor: cores.superficie,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: cores.borda,
  },
  semFotoTexto: {
    color: cores.textoSecundario,
  },
  remover: {
    position: 'absolute',
    top: espaco.sm,
    right: espaco.sm,
    padding: 6,
    borderRadius: raio.total,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
  },
  botoes: {
    flexDirection: 'row',
    gap: espaco.sm,
  },
  botao: {
    flex: 1,
  },
});
