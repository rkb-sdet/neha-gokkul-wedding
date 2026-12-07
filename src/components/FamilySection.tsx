import { Phone, Users } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { GoldDivider } from './RoyalOrnaments';

export const FamilySection = () => {
  const { family } = WEDDING_DATA;

  return (
    <section id="family" className="relative z-20 mx-auto max-w-4xl px-4 py-10">
      <div className="rounded-3xl border-2 border-[#C59B27]/50 bg-[#F7EFE4]/85 p-6 sm:p-10 text-center shadow-[0_14px_40px_rgba(94,17,40,0.08)]">
        <p className="font-cinzel text-xs uppercase tracking-[0.26em] text-[#8B1E3F]">
          With Love &amp; Warmth
        </p>
        <h2 className="font-royal mt-1 text-3xl sm:text-4xl font-bold text-[#5E1128]">
          Our Families
        </h2>
        <GoldDivider />

        {/* Heavenly Blessings */}
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#C59B27]/40 bg-[#FDF8F2] p-5">
          <h3 className="font-cinzel text-xs font-bold uppercase tracking-[0.2em] text-[#8B1E3F]">
            Heavenly Blessings
          </h3>
          <div className="mt-2 space-y-1 font-serif-elegant text-lg text-[#4A2E20]">
            {family.blessingsFrom.map((item) => (
              <p key={item}>{item}</p>
            ))}
          </div>
        </div>

        {/* Bride & Groom Hosts Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 text-left">
          {/* Latwal Family */}
          <div className="rounded-2xl border border-[#C59B27]/40 bg-[#FDF8F2] p-5">
            <div className="flex items-center gap-2 text-[#8B1E3F]">
              <Users className="h-4 w-4" />
              <h3 className="font-cinzel text-xs font-bold uppercase tracking-[0.18em]">
                Hosts — Latwal Family
              </h3>
            </div>
            <p className="mt-2 font-serif-elegant text-lg font-semibold text-[#5E1128]">
              {family.hosts}
            </p>
            <p className="mt-1 text-xs text-[#6B4A35]">
              {WEDDING_DATA.venues.haldwani.address}
            </p>

            <div className="mt-4 border-t border-[#C59B27]/25 pt-3">
              <p className="font-cinzel text-[11px] font-bold uppercase tracking-wider text-[#8B1E3F]">
                Welcoming Elders
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A2E20]">
                <span className="font-semibold">Grandfathers:</span>{' '}
                {family.welcomingElders.grandfathers.join(', ')}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A2E20]">
                <span className="font-semibold">Uncles:</span>{' '}
                {family.welcomingElders.uncles.join(', ')}
              </p>
            </div>

            <div className="mt-3 border-t border-[#C59B27]/25 pt-3">
              <p className="font-cinzel text-[11px] font-bold uppercase tracking-wider text-[#2D5A27]">
                Eagerly Awaiting Your Presence
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A2E20]">
                <span className="font-semibold">Sisters:</span>{' '}
                {family.eagerlyAwaiting.sisters.join(', ')}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4A2E20]">
                <span className="font-semibold">Brothers:</span>{' '}
                {family.eagerlyAwaiting.brothers.join(', ')}
              </p>
            </div>
          </div>

          {/* Groom's Family */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#C59B27]/40 bg-[#FDF8F2] p-5">
            <div>
              <div className="flex items-center gap-2 text-[#8B1E3F]">
                <Users className="h-4 w-4" />
                <h3 className="font-cinzel text-xs font-bold uppercase tracking-[0.18em]">
                  Groom&apos;s Family
                </h3>
              </div>
              <p className="mt-2 font-serif-elegant text-lg font-semibold text-[#5E1128]">
                {family.groomFamily.parents}
              </p>
              <p className="mt-2 text-xs text-[#4A2E20]">
                <span className="font-semibold">Brother:</span> {family.groomFamily.brother}
              </p>
              <p className="mt-2 text-xs text-[#6B4A35]">
                {WEDDING_DATA.couple.groom.hometown}
              </p>
            </div>

            {/* Direct Click-to-Call Contact Numbers */}
            <div className="mt-6 border-t border-[#C59B27]/25 pt-4">
              <p className="font-cinzel text-[11px] font-bold uppercase tracking-wider text-[#8B1E3F]">
                RSVP &amp; Travel Assistance
              </p>
              <div className="mt-2.5 flex flex-col gap-2">
                {family.contacts.map((c) => (
                  <a
                    key={c.phone}
                    href={`tel:${c.phone}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#8B1E3F]/30 bg-[#F7EFE4] px-4 py-2.5 text-xs font-semibold text-[#5E1128] transition hover:bg-[#8B1E3F] hover:text-[#FDF8F2]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    {c.display}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};