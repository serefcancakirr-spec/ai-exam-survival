// Stage 36A (teacher chose 2B): asks the browser not to clear this site's saved data when the device runs low on space
// (navigator.storage.persist). Asked only when the student already has saved data; Chrome and Safari decide by themselves,
// Firefox may show a small question. Writes nothing; no storage key. Pure helpers, tested (stage36a-model).
import { hasData, makeBackup } from '@/backup/backup-model';

export type KeepStatus = 'kept' | 'notKept' | 'unknown';

type StorageManagerLike = { persisted?: () => Promise<boolean>; persist?: () => Promise<boolean> } | undefined;

/** True when there is student data (not only the language, theme or guide note). */
export function hasStudentData(storage: Pick<Storage, 'getItem'>): boolean {
  try {
    return hasData(makeBackup(storage as Storage, new Date()));
  } catch {
    return false;
  }
}

/** Whether the browser keeps this site's saved data even when space runs low. */
export async function keepStatus(manager: StorageManagerLike): Promise<KeepStatus> {
  if (!manager?.persisted) return 'unknown';
  try {
    return (await manager.persisted()) ? 'kept' : 'notKept';
  } catch {
    return 'unknown';
  }
}

/** Asks once to keep the data, only when there is student data and it is not kept yet. Returns true when it asked. */
export async function askToKeep(manager: StorageManagerLike, storage: Pick<Storage, 'getItem'>): Promise<boolean> {
  if (!manager?.persist || !hasStudentData(storage)) return false;
  if ((await keepStatus(manager)) === 'kept') return false;
  try {
    await manager.persist();
  } catch {
    // The browser said no or cannot do it: nothing else to do; the backup note says so.
  }
  return true;
}
