// Stage 36D: "Hata bildir" button + window. The student picks what is wrong, may add a note, then the e-mail app opens with
// a ready message (mailto:) or the text is copied. Nothing is saved and the site sends nothing itself.
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Check, Copy, Flag, Mail, X } from 'lucide-react';
import { useI18n } from '@/i18n/i18n';
import type { MessageKey } from '@/i18n/translations-en';
import { buildReport, copyText, mailtoHref, NOTE_MAX, REPORT_KINDS, type ReportKind, type ReportQuestion } from './report-model';

function todayIso(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function ReportButton({ question, number }: { question: ReportQuestion; number?: number }) {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  return (
    <>
      <div className="mt-3 flex justify-start">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-[10px] border border-[#dee8e5] bg-[#ffffff] px-3 text-[12px] font-semibold text-[#1f4b4c] hover:border-[#2b807a]"
          data-testid="button-report-error"
          data-question-id={question.id}
        >
          <Flag size={13} aria-hidden="true" /> {t('bug.button')}
        </button>
      </div>
      {open &&
        createPortal(
          <ReportDialog
            question={question}
            number={number}
            onClose={() => {
              setOpen(false);
              buttonRef.current?.focus();
            }}
          />,
          document.body,
        )}
    </>
  );
}

function ReportDialog({ question, number, onClose }: { question: ReportQuestion; number?: number; onClose: () => void }) {
  const { t } = useI18n();
  const [kind, setKind] = useState<ReportKind | null>(null);
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState<'no' | 'yes' | 'manual'>('no');
  const [mailed, setMailed] = useState(false);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const manualRef = useRef<HTMLTextAreaElement>(null);
  const report = useMemo(() => (kind ? buildReport(question, kind, note, todayIso()) : null), [question, kind, note]);

  useEffect(() => {
    titleRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    if (copied === 'manual') manualRef.current?.select();
  }, [copied]);

  const copy = async () => {
    if (!report) return;
    try {
      await navigator.clipboard.writeText(copyText(report));
      setCopied('yes');
    } catch {
      setCopied('manual');
    }
  };

  const chipClass = (on: boolean) =>
    `min-h-10 rounded-full border px-3.5 text-[13px] font-semibold ${on ? 'border-[#1d4748] bg-[#1d4748] text-[#ffffff]' : 'border-[#dee8e5] bg-[#ffffff] text-[#1f4b4c] hover:border-[#2b807a]'}`;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-[#132f2f]/55 sm:items-center sm:p-6"
      data-testid="report-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="report-title"
        className="max-h-[90vh] w-full overflow-y-auto rounded-t-[16px] border border-[#dee8e5] bg-[#ffffff] px-5 pb-5 pt-4 text-[#1d4547] shadow-[0_1px_2px_rgba(15,61,58,.05),0_6px_20px_rgba(15,61,58,.06)] sm:max-w-[500px] sm:rounded-[16px]"
        style={{ paddingBottom: 'max(20px, env(safe-area-inset-bottom, 0px))' }}
        data-testid="report-dialog"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 id="report-title" ref={titleRef} tabIndex={-1} className="font-display no-mark text-[19px] font-bold text-[#1a3e3f] outline-none">
            {t('bug.title')}
          </h2>
          <button type="button" onClick={onClose} aria-label={t('bug.close')} className="grid h-10 w-10 place-items-center rounded-[10px] text-[#20605c] hover:bg-[#e6f2f0]" data-testid="button-report-close">
            <X size={18} />
          </button>
        </div>
        <p className="mt-1 text-[13px] leading-relaxed text-[#586871]" data-testid="report-question-id">
          {number ? t('bug.questionNumber', { number }) + ' ' : ''}
          {t('bug.questionId')} <span className="font-bold text-[#1f4b4c]">{question.id}</span>
        </p>

        <p className="mt-4 text-[13px] font-bold text-[#4d5c63]" id="report-kind-label">{t('bug.kindLabel')}</p>
        <div className="mt-2 flex flex-wrap gap-2" role="group" aria-labelledby="report-kind-label">
          {REPORT_KINDS.map((k) => (
            <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={chipClass(kind === k)} data-testid={`button-report-kind-${k}`}>
              {t(`bug.kind.${k}` as MessageKey)}
            </button>
          ))}
        </div>

        <label htmlFor="report-note" className="mt-4 block text-[13px] font-bold text-[#4d5c63]">{t('bug.noteLabel')}</label>
        <textarea
          id="report-note"
          value={note}
          maxLength={NOTE_MAX}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t('bug.notePlaceholder')}
          className="mt-1.5 min-h-[76px] w-full rounded-[12px] border border-[#cfdedb] bg-[#ffffff] px-3 py-2 text-[14px] leading-relaxed text-[#1a3e3f] outline-none focus:border-[#2b807a]"
          data-testid="report-note"
        />
        <p className="mt-2 text-[12px] leading-relaxed text-[#586871]" data-testid="report-privacy">{t('bug.privacy')}</p>

        {!kind && <p className="mt-3 text-[12px] font-semibold text-[#8a4520]" data-testid="report-pick-kind">{t('bug.pickKind')}</p>}

        <div className="mt-4 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={copy}
            disabled={!report}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] border border-[#dee8e5] bg-[#ffffff] px-4 text-[14px] font-semibold text-[#1f4b4c] hover:border-[#2b807a] disabled:cursor-not-allowed disabled:opacity-60"
            data-testid="button-report-copy"
          >
            {copied === 'yes' ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />} {t('bug.copy')}
          </button>
          {report ? (
            <a
              href={mailtoHref(report)}
              onClick={() => setMailed(true)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[10px] bg-[#a35325] px-4 text-[14px] font-bold text-white hover:bg-[#8c461c]"
              data-testid="link-report-mail"
            >
              <Mail size={15} aria-hidden="true" /> {t('bug.mail')}
            </a>
          ) : (
            <button type="button" disabled className="inline-flex min-h-11 cursor-not-allowed items-center gap-1.5 rounded-[10px] bg-[#a35325] px-4 text-[14px] font-bold text-white opacity-60" data-testid="link-report-mail-disabled">
              <Mail size={15} aria-hidden="true" /> {t('bug.mail')}
            </button>
          )}
        </div>
        <div aria-live="polite">
          {copied === 'yes' && <p className="mt-3 rounded-[12px] bg-[#f0faf5] px-3 py-2 text-[13px] text-[#2b714e]" data-testid="report-copied">{t('bug.copied')}</p>}
          {mailed && <p className="mt-3 rounded-[12px] bg-[#f2f9f7] px-3 py-2 text-[13px] text-[#1f4b4c]" data-testid="report-mailed">{t('bug.mailed')}</p>}
        </div>
        {copied === 'manual' && report && (
          <div className="mt-3" data-testid="report-manual">
            <p className="text-[13px] text-[#1f4b4c]">{t('bug.copyManual')}</p>
            <textarea ref={manualRef} readOnly value={copyText(report)} className="mt-1.5 min-h-[140px] w-full rounded-[12px] border border-[#cfdedb] bg-[#ffffff] px-3 py-2 text-[12px] text-[#1a3e3f]" />
          </div>
        )}
      </div>
    </div>
  );
}
