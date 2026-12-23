// Stage 36B: the round Menti button is on every page from the start; the chat itself (rules, texts, readers of saved data)
// is downloaded only the first time the button is tapped. After that the chat stays loaded, so the conversation is kept
// in memory exactly as before.
import { forwardRef, lazy, Suspense, useState } from 'react';
import { MentiArt } from '@/components/menti';
import { useI18n } from '@/i18n/i18n';

const MentiChat = lazy(() => import('./menti-chat').then((m) => ({ default: m.MentiChat })));

export const CHAT_BUTTON_LABEL = { en: 'Chat with Menti', tr: 'Menti ile konuş' } as const;

export const MentiChatButton = forwardRef<HTMLButtonElement, { onClick: () => void }>(function MentiChatButton({ onClick }, ref) {
  const { lang } = useI18n();
  const label = CHAT_BUTTON_LABEL[lang];
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="fixed bottom-4 right-4 z-40 grid h-[56px] w-[56px] place-items-center overflow-hidden rounded-full border-2 border-white bg-[#e2f8f5] shadow-[0_10px_28px_rgba(15,61,58,.25)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#3dbeb6]/50 sm:bottom-6 sm:right-6"
      data-testid="menti-chat-button"
    >
      <span className="block h-[46px] w-[46px]" aria-hidden="true">
        <MentiArt pose="wave" faceOnly />
      </span>
    </button>
  );
});

export function MentiChatLauncher() {
  const [wanted, setWanted] = useState(false);
  if (!wanted) return <MentiChatButton onClick={() => setWanted(true)} />;
  return (
    <Suspense fallback={<MentiChatButton onClick={() => {}} />}>
      <MentiChat startOpen />
    </Suspense>
  );
}
