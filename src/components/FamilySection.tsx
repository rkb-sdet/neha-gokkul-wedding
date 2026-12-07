import { Phone, Users } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { COPY, type Language } from '../data/translations';
import { GoldDivider } from './RoyalOrnaments';

export const FamilySection = ({ language }: { language: Language }) => {
  const { family } = WEDDING_DATA;
  const copy = COPY[language].family;

  return (
    <section id="family" className="relative z-20 mx-auto max-w-4xl px-4 py-10">
      <div className="rounded-3xl border-2 border-[#C59B27]/50 bg-[#F7EFE4]/85 p-6 sm:p-10 text-center shadow-[0_14px_40px_rgba(94,17,40,0.08)]">
        <p className="font-cinzel text-xs uppercase tracking-[0.26em] text-[#8B1E3F]">
          {copy.eyebrow}
        </p>
        <h2 className="font-royal mt-1 text-3xl sm:text-4xl font-bold text-[#5E1128]">
          {copy.title}
        </h2>
        <GoldDivider />

        {/* Heavenly Blessings */}
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#C59B27]/40 bg-[#FDF8F2] p-5">
          <h3 className="font-cinzel text-xs font-bold uppercase tracking-[0.2em] text-[#8B1E3F]">
            {copy.blessingsTitle}
          </h3>
          <div className="mt-2 space-y-1 font-serif-elegant text-lg text-[#4A2E20]">
            {copy.blessings.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>

        {/* Bride & Groom Hosts Grid */}
        <div className="mt-6 grid grid-cols-1 items-start gap-5 md:grid-cols-2 text-left">
          {/* Latwal Family */}
          <div className="rounded-2xl border border-[#C59B27]/40 bg-[#FDF8F2] p-5">
            <div className="flex items-center gap-2 text-[#8B1E3F]">
              <Users className="h-4 w-4" />
              <h3 className="font-cinzel text-xs font-bold uppercase tracking-[0.18em]">
                {copy.hosts}
              </h3>
            </div>
            <p className="mt-2 font-serif-elegant text-lg font-semibold text-[#5E1128]">
              {copy.hostDescription}
            </p>
            <p className="mt-1 text-xs text-[#6B4A35]">
              {copy.haldwaniAddress}
            </p>

            <div className="mt-4 border-t border-[#C59B27]/25 pt-3">
              <p className="font-cinzel text-[11px] font-bold uppercase tracking-wider text-[#8B1E3F]">
                {copy.welcomingElders}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A2E20]">
                <span className="font-semibold">{copy.grandfathers}</span>{' '}
                {copy.grandfatherNames.join(', ')}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A2E20]">
                <span className="font-semibold">{copy.uncles}</span>{' '}
                {copy.uncleNames.join(', ')}
              </p>
            </div>

            <div className="mt-3 border-t border-[#C59B27]/25 pt-3">
              <p className="font-cinzel text-[11px] font-bold uppercase tracking-wider text-[#2D5A27]">
                {copy.eagerlyAwaiting}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A2E20]">
                <span className="font-semibold">{copy.sisters}</span>{' '}
                {copy.sisterNames.join(', ')}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A2E20]">
                <span className="font-semibold">{copy.brothers}</span>{' '}
                {copy.brotherNames.join(', ')}
              </p>
            </div>

            <div className="mt-4 border-t border-[#C59B27]/25 pt-4">
              <p className="font-cinzel text-[11px] font-bold uppercase tracking-wider text-[#8B1E3F]">
                {copy.rsvpTravel}
              </p>
              <div className="mt-2.5 flex flex-col gap-2">
                {family.contacts.map((contact) => (
                  <a
                    key={contact.phone}
                    href={`tel:${contact.phone}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#8B1E3F]/30 bg-[#F7EFE4] px-4 py-2.5 text-xs font-semibold text-[#5E1128] transition hover:bg-[#8B1E3F] hover:text-[#FDF8F2]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {contact.display}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Groom's Family */}
          <div className="rounded-2xl border border-[#C59B27]/40 bg-[#FDF8F2] p-5">
            <div>
              <div className="flex items-center gap-2 text-[#8B1E3F]">
                <Users className="h-4 w-4" />
                <h3 className="font-cinzel text-xs font-bold uppercase tracking-[0.18em]">
                  {copy.groomFamily}
                </h3>
              </div>
              <p className="mt-2 font-serif-elegant text-lg font-semibold text-[#5E1128]">
                {copy.groomParents}
              </p>
              <p className="mt-2 text-xs text-[#4A2E20]">
                <span className="font-semibold">{copy.groomBrother}</span> {copy.groomBrotherName}
              </p>
              <p className="mt-2 text-xs text-[#6B4A35]">
                {COPY[language].hero.groomHometown}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};