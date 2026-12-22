// Stage 29B: "Kayıtlarım" panel on About (back up to a file, restore from a file) and a small backup link on Progress Tracker.
// The file is made and read only on this device; nothing is sent anywhere. Restoring asks first and replaces this app's data.
import { useEffect, useRef, useState } from 'react';
import { Download, Upload } from 'lucide-react';
import { Link } from 'wouter';
import { useI18n } from '@/i18n/i18n';
import { keepStatus, type KeepStatus } from '@/storage/persist';
import { backupFileName, hasData, makeBackup, parseBackup, restoreBackup, summarize, type Backup } from './backup-model';

const primary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] bg-[#2b807a] px-5 text-[12px] font-bold text-white transition-colors hover:bg-[#297a75]';
const secondary =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] border border-[#dee8e5] bg-[#ffffff] px-5 text-[12px] font-bold text-[#20605c] transition-colors hover:border-[#a6e1de]';

type SaveState = { kind: 'idle' } | { kind: 'saved'; name: string } | { kind: 'empty' } | { kind: 'failed' };

/** Makes the backup file and starts the download. */
function downloadBackup(): SaveState {
  try {
    const now = new Date();
    const backup = makeBackup(window.localStorage, now);
    if (!hasData(backup)) return { kind: 'empty' };
    const name = backupFileName(now);
    const url = URL.createObjectURL(new Blob([JSON.stringify(backup, null, 1)], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    return { kind: 'saved', name };
  } catch {
    return { kind: 'failed' };
  }
}

function SaveMessage({ state }: { state: SaveState }) {
  const { t } = useI18n();
  if (state.kind === 'idle') return null;
  const ok = state.kind === 'saved';
  return (
    <p
      className={`mt-3 rounded-[12px] p-3 text-[13px] font-semibold leading-relaxed ${ok ? 'bg-[#e9f6f0] text-[#236e49]' : 'bg-[#fdf3e8] text-[#9d5227]'}`}
      role="status"
      data-testid={`backup-save-${state.kind}`}
    >
      {state.kind === 'saved' ? t('backup.saved', { name: state.name }) : state.kind === 'empty' ? t('backup.nothing') : t('backup.saveFailed')}
    </p>
  );
}

type LoadState =
  | { kind: 'idle' }
  | { kind: 'confirm'; backup: Backup }
  | { kind: 'bad' }
  | { kind: 'done' }
  | { kind: 'failed' };

function useSummaryText() {
  const { t, tn } = useI18n();
  return (backup: Backup) => {
    const s = summarize(backup);
    const parts: string[] = [];
    if (s.quizzes) parts.push(tn('backup.part.quizzes', s.quizzes));
    if (s.exams) parts.push(tn('backup.part.exams', s.exams));
    if (s.decks) parts.push(tn('backup.part.decks', s.decks));
    if (s.calendarExams) parts.push(tn('backup.part.calendar', s.calendarExams));
    if (s.plan) parts.push(t('backup.part.plan'));
    if (s.other) parts.push(t('backup.part.other'));
    return parts.join(', ');
  };
}

/** About page panel. */
export function BackupPanel() {
  const { t, locale } = useI18n();
  const summaryText = useSummaryText();
  const [save, setSave] = useState<SaveState>({ kind: 'idle' });
  const [load, setLoad] = useState<LoadState>({ kind: 'idle' });
  const input = useRef<HTMLInputElement>(null);

  async function chooseFile(file: File | undefined) {
    if (!file) return;
    let text = '';
    try {
      text = await file.text();
    } catch {
      setLoad({ kind: 'bad' });
      return;
    }
    const backup = parseBackup(text);
    setLoad(backup ? { kind: 'confirm', backup } : { kind: 'bad' });
    if (input.current) input.current.value = '';
  }

  function confirmRestore(backup: Backup) {
    let ok = false;
    try {
      ok = restoreBackup(window.localStorage, backup);
    } catch {
      ok = false;
    }
    setLoad({ kind: ok ? 'done' : 'failed' });
  }

  return (
    <div data-testid="backup-panel">
      <p className="text-[13px] leading-[1.75] text-[#5a6b73]">{t('backup.text')}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className={primary} onClick={() => setSave(downloadBackup())} data-testid="button-backup-save">
          <Download size={15} aria-hidden="true" /> {t('backup.saveButton')}
        </button>
        <button type="button" className={secondary} onClick={() => input.current?.click()} data-testid="button-backup-load">
          <Upload size={15} aria-hidden="true" /> {t('backup.loadButton')}
        </button>
        <input
          ref={input}
          type="file"
          accept=".json,application/json"
          className="hidden"
          onChange={(e) => void chooseFile(e.target.files?.[0])}
          data-testid="input-backup-file"
        />
      </div>
      <SaveMessage state={save} />

      {load.kind === 'confirm' && (
        <div className="mt-4 rounded-[12px] border border-[#f0ccb7] bg-[#ffffff] p-4" role="alertdialog" aria-labelledby="backup-question" data-testid="backup-confirm">
          <p className="text-[13px] leading-relaxed text-[#4d5b61]" data-testid="backup-summary">
            {t('backup.fileDate', {
              date: new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeStyle: 'short' }).format(new Date(load.backup.createdAt)),
            })}{' '}
            {t('backup.contains', { list: summaryText(load.backup) })}
          </p>
          <p id="backup-question" className="mt-2 text-[13px] font-bold leading-relaxed text-[#824521]">{t('backup.question')}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => confirmRestore(load.backup)}
              className="inline-flex min-h-10 items-center rounded-[10px] bg-[#a35325] px-4 text-[12px] font-bold text-white hover:bg-[#8c461c]"
              data-testid="button-backup-confirm"
            >
              {t('backup.yes')}
            </button>
            <button
              type="button"
              onClick={() => setLoad({ kind: 'idle' })}
              className="inline-flex min-h-10 items-center rounded-[10px] border border-[#dee8e5] bg-[#ffffff] px-4 text-[12px] font-bold text-[#20605c] hover:border-[#a6e1de]"
              data-testid="button-backup-cancel"
            >
              {t('backup.no')}
            </button>
          </div>
        </div>
      )}
      {load.kind === 'bad' && (
        <p className="mt-4 rounded-[12px] bg-[#fdf3e8] p-4 text-[13px] font-semibold leading-relaxed text-[#9d5227]" role="status" data-testid="backup-bad-file">
          {t('backup.badFile')}
        </p>
      )}
      {load.kind === 'failed' && (
        <p className="mt-4 rounded-[12px] bg-[#fdf3e8] p-4 text-[13px] font-semibold leading-relaxed text-[#9d5227]" role="status" data-testid="backup-failed">
          {t('backup.loadFailed')}
        </p>
      )}
      {load.kind === 'done' && (
        <div className="mt-4 rounded-[12px] bg-[#e9f6f0] p-4" role="status" data-testid="backup-done">
          <p className="text-[13px] font-semibold leading-relaxed text-[#236e49]">{t('backup.done')}</p>
          <button type="button" className={`${primary} mt-3`} onClick={() => window.location.reload()} data-testid="button-backup-continue">
            {t('backup.continue')}
          </button>
        </div>
      )}
      <p className="mt-4 text-[11px] leading-relaxed text-[#596a72]">{t('backup.note')}</p>
    </div>
  );
}

/** Small box at the bottom of Progress Tracker (teacher's choice 1B). Downloading writes nothing. */
export function BackupLink() {
  const { t } = useI18n();
  const [save, setSave] = useState<SaveState>({ kind: 'idle' });
  // Stage 36A (2B): does this browser keep the saved data when space runs low? Only read, nothing written.
  const [keep, setKeep] = useState<KeepStatus>('unknown');
  useEffect(() => {
    let alive = true;
    void keepStatus(typeof navigator === 'undefined' ? undefined : navigator.storage).then((status) => {
      if (alive) setKeep(status);
    });
    return () => {
      alive = false;
    };
  }, []);
  return (
    <section className="rounded-[16px] border border-[#dee8e5] bg-[#ffffff] p-5" data-testid="progress-backup">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 text-[13px] leading-relaxed text-[#4d5b61]">{t('backup.progressText')}</p>
        <button type="button" className={primary} onClick={() => setSave(downloadBackup())} data-testid="button-progress-backup">
          <Download size={15} aria-hidden="true" /> {t('backup.saveButton')}
        </button>
      </div>
      <SaveMessage state={save} />
      {keep !== 'unknown' && (
        <p className="mt-2 text-[12px] leading-relaxed text-[#4d5b61]" data-testid={keep === 'kept' ? 'progress-storage-kept' : 'progress-storage-not-kept'}>
          {t(keep === 'kept' ? 'backup.keptNote' : 'backup.notKeptNote')}
        </p>
      )}
      <p className="mt-2 text-[12px] text-[#586871]">
        {t('backup.progressRestore')}{' '}
        <Link href="/about" className="font-bold text-[#26726d] underline-offset-2 hover:underline" data-testid="link-progress-backup-about">
          {t('backup.progressRestoreLink')}
        </Link>
      </p>
    </section>
  );
}
