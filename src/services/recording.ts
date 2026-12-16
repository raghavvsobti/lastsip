/** The user's own voice recording of Script 1, Version A. Kept in the app's document folder only. */
import { File, Paths } from 'expo-file-system';

const NAME = 'my-sos-script.m4a';

export function saveRecording(tempUri: string): string {
  const dest = new File(Paths.document, NAME);
  if (dest.exists) dest.delete();
  new File(tempUri).copy(dest);
  return dest.uri;
}

export function deleteRecording() {
  const f = new File(Paths.document, NAME);
  if (f.exists) f.delete();
}
