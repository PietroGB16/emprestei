import { Directory, File, Paths } from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';
import { Platform } from 'react-native';

const OPCOES: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  allowsEditing: true,
  aspect: [4, 3],
  quality: 0.6,
};

/** Abre a câmera. Retorna a URI temporária da foto, ou null se o usuário cancelar. */
export async function tirarFoto(): Promise<string | null> {
  const permissao = await ImagePicker.requestCameraPermissionsAsync();
  if (!permissao.granted) {
    throw new Error('Permita o acesso à câmera nas configurações do celular para tirar a foto.');
  }

  const resultado = await ImagePicker.launchCameraAsync(OPCOES);
  return resultado.canceled ? null : resultado.assets[0].uri;
}

/** Abre a galeria. Retorna a URI temporária da imagem, ou null se o usuário cancelar. */
export async function escolherDaGaleria(): Promise<string | null> {
  const resultado = await ImagePicker.launchImageLibraryAsync(OPCOES);
  return resultado.canceled ? null : resultado.assets[0].uri;
}

// O image picker devolve a foto numa pasta de cache, que o sistema pode limpar a qualquer momento.
// Por isso, ao salvar o empréstimo, a foto é copiada para a pasta de documentos do app.
const pastaDeFotos = () => new Directory(Paths.document, 'fotos');

export async function salvarFotoPermanente(uriTemporaria: string): Promise<string> {
  // Na web não existe sistema de arquivos do app; a própria URI já serve
  if (Platform.OS === 'web') return uriTemporaria;

  const pasta = pastaDeFotos();
  if (uriTemporaria.startsWith(pasta.uri)) return uriTemporaria;

  pasta.create({ intermediates: true, idempotent: true });
  const extensao = /\.(\w+)$/.exec(uriTemporaria)?.[1] ?? 'jpg';
  const destino = new File(pasta, `${Date.now()}.${extensao}`);
  await new File(uriTemporaria).copy(destino);

  return destino.uri;
}

export function excluirFoto(uri: string | null): void {
  if (!uri || Platform.OS === 'web') return;

  try {
    const arquivo = new File(uri);
    if (uri.startsWith(pastaDeFotos().uri) && arquivo.exists) {
      arquivo.delete();
    }
  } catch {
    // Não conseguir apagar a foto antiga não deve impedir a operação principal
  }
}
