import { useState, type FormEvent } from 'react';
import { CheckCircle2, HeartHandshake, Loader2, Send } from 'lucide-react';
import confetti from 'canvas-confetti';
import { GoldDivider } from './RoyalOrnaments';
import { COPY, type Language } from '../data/translations';

// Apna Google Apps Script Web App URL yahan paste karo:
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw1c5Iyi-ef3VHbS2tvkGjodrKUQawDTTQp-cIulR7NLOIco1donPE_q4nBAGftEkHm9w/exec';

export const RsvpSection = ({ language }: { language: Language }) => {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState<'yes' | 'blessings'>('yes');
  const [guests, setGuests] = useState('2');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const copy = COPY[language].rsvp;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || submitting) return;

    setSubmitting(true);
    setError('');

    const payload = {
      name: name.trim(),
      status: attending === 'yes' ? 'Joyfully Accepting' : 'Sending Warm Blessings',
      guests: attending === 'yes' ? (guests === '5+' ? 5 : Number(guests)) : 0,
      message: message.trim(),
    };

    try {
      if (GOOGLE_SCRIPT_URL && !GOOGLE_SCRIPT_URL.includes('YOUR_GOOGLE_APPS_SCRIPT')) {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload),
        });
      }

      setSubmitted(true);
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.7 },
        colors: ['#8B1E3F', '#C59B27'],
      });
    } catch {
      setError(copy.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="relative z-20 mx-auto max-w-2xl px-4 pt-6 pb-16">
      <div className="rounded-3xl border-2 border-[#C59B27]/60 bg-[#FDF8F2] p-6 sm:p-10 text-center shadow-[0_16px_45px_rgba(94,17,40,0.10)]">
        <HeartHandshake className="mx-auto h-8 w-8 text-[#8B1E3F]" />
        <h2 className="font-royal mt-2 text-2xl sm:text-3xl font-bold text-[#5E1128]">
          {copy.title}
        </h2>
        <p className="font-serif-elegant mt-1 text-lg italic text-[#6B4A35]">
          {copy.subtitle}
        </p>
        <GoldDivider />

        {submitted ? (
          <div className="rounded-2xl border border-[#2D5A27]/30 bg-[#F7EFE4] p-6">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#2D5A27]" />
            <h3 className="font-serif-elegant mt-2 text-2xl font-bold text-[#5E1128]">
              {copy.thankYou} {name}!
            </h3>
            <p className="mt-1 text-sm text-[#5C3D2E]">
              {copy.responseRecorded}
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                setName('');
                setMessage('');
              }}
              className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#8B1E3F] underline"
            >
              {copy.anotherResponse}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-left">
            <div>
              <label className="block font-cinzel text-xs font-semibold uppercase tracking-wider text-[#5E1128]">
                {copy.name}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={copy.namePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[#C59B27]/50 bg-[#F7EFE4]/60 px-4 py-2.5 text-sm text-[#3B1822] outline-none focus:border-[#8B1E3F]"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block font-cinzel text-xs font-semibold uppercase tracking-wider text-[#5E1128]">
                  {copy.attending}
                </label>
                <select
                  value={attending}
                  onChange={(e) => setAttending(e.target.value as 'yes' | 'blessings')}
                  className="mt-1.5 w-full rounded-xl border border-[#C59B27]/50 bg-[#F7EFE4]/60 px-3 py-2.5 text-sm text-[#3B1822] outline-none focus:border-[#8B1E3F]"
                >
                  <option value="yes">{copy.accept}</option>
                  <option value="blessings">{copy.blessings}</option>
                </select>
              </div>

              {attending === 'yes' && (
                <div>
                  <label className="block font-cinzel text-xs font-semibold uppercase tracking-wider text-[#5E1128]">
                    {copy.guestCount}
                  </label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#C59B27]/50 bg-[#F7EFE4]/60 px-3 py-2.5 text-sm text-[#3B1822] outline-none focus:border-[#8B1E3F]"
                  >
                    {copy.guests.map((label, index) => (
                      <option key={label} value={index === 4 ? '5+' : String(index + 1)}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            <div>
              <label className="block font-cinzel text-xs font-semibold uppercase tracking-wider text-[#5E1128]">
                {copy.coupleBlessings}
              </label>
              <textarea
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={copy.messagePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-[#C59B27]/50 bg-[#F7EFE4]/60 px-4 py-2.5 text-sm text-[#3B1822] outline-none focus:border-[#8B1E3F]"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-red-700">{error || copy.error}</p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8B1E3F] to-[#63122A] px-6 py-3 font-cinzel text-xs font-bold uppercase tracking-[0.2em] text-[#FDF8F2] shadow-md transition hover:opacity-95 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#F2DC94]" />
                  {copy.sending}
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5 text-[#F2DC94]" />
                  {copy.submit}
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};