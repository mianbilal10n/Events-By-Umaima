import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CalendarPlus,
  Check,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';
import { COPY, Language } from '../i18n/translations';
import { getImageById, SITE_CONFIG } from '../config/siteConfig';
import { LuxuryImage, MagneticAction } from './MotionPrimitives';
import {
  downloadIcsCalendarFile,
  openWhatsAppWithTracking,
} from '../utils/whatsapp';

interface EventPlannerProps {
  lang: Language;
}

export const EventPlanner: React.FC<EventPlannerProps> = ({ lang }) => {
  const t = COPY[lang];
  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState<string>(t.planner.eventTypes[1]);
  const [eventDate, setEventDate] = useState<string>('');
  const [guestRange, setGuestRange] = useState<string>(t.planner.guestRanges[1]);
  const [styleMood, setStyleMood] = useState<string>(
    SITE_CONFIG.signatureStyles[0].name
  );
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [icsSaved, setIcsSaved] = useState(false);

  const totalSteps = 5;
  const progressPct = (step / totalSteps) * 100;
  const todayIso = new Date().toISOString().split('T')[0];

  const handleSaveTheDate = () => {
    if (!eventDate) return;
    downloadIcsCalendarFile({
      dateStr: eventDate,
      eventType,
      clientName,
      styleMood,
    });
    setIcsSaved(true);
    window.setTimeout(() => setIcsSaved(false), 3500);
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !clientPhone.trim()) {
      setErrorMsg(t.planner.validationError);
      return;
    }
    setErrorMsg('');

    const message = [
      `Assalam-o-Alaikum ${SITE_CONFIG.brandName}!`,
      `I just completed the Event Planner on your website:`,
      ``,
      `• Event Type: ${eventType}`,
      `• Date: ${eventDate || 'Flexible / To be finalized'}`,
      `• Guest Count: ${guestRange}`,
      `• Aesthetic Mood: ${styleMood}`,
      `• Host Name: ${clientName.trim()}`,
      `• Phone: ${clientPhone.trim()}`,
      notes.trim() ? `• Notes / Venue: ${notes.trim()}` : '',
      ``,
      `Looking forward to discussing our celebration in ${SITE_CONFIG.city}!`,
    ]
      .filter(Boolean)
      .join('\n');

    openWhatsAppWithTracking(message, 'interactive_planner', {
      eventType,
      guestRange,
      styleMood,
      hasDate: Boolean(eventDate),
    });
  };

  return (
    <section
      id="planner"
      className="relative bg-[#2A1620] text-[#FBF7F2] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Subtle Rose-Gold Glow Accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#B76E79]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-[#E6B8A2] mb-3">
            {t.planner.kicker}
          </p>
          <h2
            className="font-display font-normal text-[#FBF7F2] leading-[1.1]"
            style={{
              fontSize: 'clamp(2.2rem, 4vw, 3.6rem)',
              textWrap: 'balance',
            }}
          >
            {t.planner.headingStart}{' '}
            <em className="italic text-[#E6B8A2]">{t.planner.headingAccent}</em>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#E8D5B5]/80 font-light">
            {t.planner.subtitle}
          </p>
        </div>

        {/* Inline Planner Surface */}
        <div className="border border-[#E8D5B5]/25 bg-[#341C28]/70 p-6 sm:p-10 lg:p-12">
          {/* Progress Header */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs uppercase tracking-[0.18em] text-[#E8D5B5]/85 mb-3">
              <span>
                {t.planner.stepOf} {step} {t.planner.of} {totalSteps} —{' '}
                <strong className="font-normal text-[#FBF7F2]">
                  {t.planner.steps[step - 1]}
                </strong>
              </span>
              <div className="flex items-center gap-2">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setStep(num)}
                    aria-label={`Go to step ${num}`}
                    className={`h-7 w-7 text-[11px] tabular-nums border transition-colors ${
                      num === step
                        ? 'border-[#E6B8A2] bg-rose-metallic text-[#FBF7F2]'
                        : num < step
                          ? 'border-[#E6B8A2]/60 text-[#E6B8A2]'
                          : 'border-[#E8D5B5]/25 text-[#E8D5B5]/60'
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>
            </div>
            <div className="h-[2px] w-full bg-[#E8D5B5]/15 overflow-hidden">
              <motion.div
                className="h-full bg-rose-metallic"
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: Event Type */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {t.planner.eventTypes.map((typeOption) => {
                    const selected = eventType === typeOption;
                    return (
                      <button
                        key={typeOption}
                        type="button"
                        onClick={() => {
                          setEventType(typeOption);
                          setStep(2);
                        }}
                        className={`p-5 text-start border transition-all flex items-center justify-between ${
                          selected
                            ? 'border-[#E6B8A2] bg-[#B76E79]/20 text-[#FBF7F2]'
                            : 'border-[#E8D5B5]/20 hover:border-[#E6B8A2]/60 text-[#E8D5B5]'
                        }`}
                      >
                        <span className="font-display text-2xl">{typeOption}</span>
                        {selected && (
                          <Check size={18} className="text-[#E6B8A2] shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* Step 2: Date Picker + Save the Date (.ics) */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="max-w-xl mx-auto py-4 text-center"
              >
                <label
                  htmlFor="planner-date"
                  className="block font-display text-2xl sm:text-3xl text-[#FBF7F2] mb-5"
                >
                  {t.planner.datePrompt}
                </label>

                <input
                  id="planner-date"
                  type="date"
                  min={todayIso}
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                  className="w-full max-w-sm mx-auto block bg-[#2A1620] border border-[#E8D5B5]/35 px-5 py-4 text-base text-[#FBF7F2] focus:border-[#E6B8A2] focus:outline-none"
                />

                {eventDate && (
                  <div className="mt-6 flex flex-col items-center gap-3">
                    <button
                      type="button"
                      onClick={handleSaveTheDate}
                      className="inline-flex items-center gap-2.5 px-5 py-2.5 text-xs uppercase tracking-[0.16em] border border-[#E8D5B5]/45 text-[#E8D5B5] hover:bg-[#E8D5B5] hover:text-[#2A1620] transition-colors"
                    >
                      <CalendarPlus size={16} />
                      <span>{t.planner.saveDateBtn}</span>
                    </button>
                    {icsSaved && (
                      <span className="text-xs text-[#E6B8A2]">
                        {t.planner.savedNotice}
                      </span>
                    )}
                  </div>
                )}
              </motion.div>
            )}

            {/* Step 3: Guest Count Range */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                {t.planner.guestRanges.map((range) => {
                  const selected = guestRange === range;
                  return (
                    <button
                      key={range}
                      type="button"
                      onClick={() => {
                        setGuestRange(range);
                        setStep(4);
                      }}
                      className={`p-6 text-start border transition-all flex items-center justify-between ${
                        selected
                          ? 'border-[#E6B8A2] bg-[#B76E79]/20 text-[#FBF7F2]'
                          : 'border-[#E8D5B5]/20 hover:border-[#E6B8A2]/60 text-[#E8D5B5]'
                      }`}
                    >
                      <span className="font-display text-2xl">{range}</span>
                      {selected && <Check size={18} className="text-[#E6B8A2]" />}
                    </button>
                  );
                })}
              </motion.div>
            )}

            {/* Step 4: Style Mood Image Cards */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
              >
                {SITE_CONFIG.signatureStyles.map((style) => {
                  const img = getImageById(style.imageId);
                  const selected = styleMood === style.name;
                  return (
                    <button
                      key={style.id}
                      type="button"
                      onClick={() => {
                        setStyleMood(style.name);
                        setStep(5);
                      }}
                      className={`group text-start border transition-all overflow-hidden ${
                        selected
                          ? 'border-[#E6B8A2] ring-1 ring-[#E6B8A2]'
                          : 'border-[#E8D5B5]/20 hover:border-[#E6B8A2]/60'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <LuxuryImage
                          src={img.src}
                          alt={lang === 'ur' ? style.nameUr : style.name}
                          className="h-full w-full transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4 bg-[#2A1620]">
                        <div className="text-[11px] uppercase tracking-[0.18em] text-[#E6B8A2]">
                          {lang === 'ur' ? style.kickerUr : style.kicker}
                        </div>
                        <div className="font-display text-xl text-[#FBF7F2] mt-1 flex items-center justify-between">
                          <span>{lang === 'ur' ? style.nameUr : style.name}</span>
                          {selected && <Check size={16} className="text-[#E6B8A2]" />}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </motion.div>
            )}

            {/* Step 5: Name, Phone, Notes + Summary */}
            {step === 5 && (
              <motion.form
                key="step5"
                onSubmit={handleSendWhatsApp}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              >
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <label
                      htmlFor="planner-name"
                      className="block text-xs uppercase tracking-[0.16em] text-[#E8D5B5] mb-2"
                    >
                      {t.planner.nameLabel} *
                    </label>
                    <input
                      id="planner-name"
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder={t.planner.namePlaceholder}
                      className="w-full bg-[#2A1620] border border-[#E8D5B5]/30 px-4 py-3 text-sm text-[#FBF7F2] placeholder:text-[#E8D5B5]/40 focus:border-[#E6B8A2] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="planner-phone"
                      className="block text-xs uppercase tracking-[0.16em] text-[#E8D5B5] mb-2"
                    >
                      {t.planner.phoneLabel} *
                    </label>
                    <input
                      id="planner-phone"
                      type="tel"
                      required
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder={t.planner.phonePlaceholder}
                      className="w-full bg-[#2A1620] border border-[#E8D5B5]/30 px-4 py-3 text-sm text-[#FBF7F2] placeholder:text-[#E8D5B5]/40 focus:border-[#E6B8A2] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="planner-notes"
                      className="block text-xs uppercase tracking-[0.16em] text-[#E8D5B5] mb-2"
                    >
                      {t.planner.notesLabel}
                    </label>
                    <textarea
                      id="planner-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder={t.planner.notesPlaceholder}
                      className="w-full bg-[#2A1620] border border-[#E8D5B5]/30 px-4 py-3 text-sm text-[#FBF7F2] placeholder:text-[#E8D5B5]/40 focus:border-[#E6B8A2] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs text-[#E6B8A2]">
                      {errorMsg}
                    </p>
                  )}
                </div>

                {/* Brief Summary Panel */}
                <div className="lg:col-span-5 bg-[#2A1620] border border-[#E8D5B5]/25 p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="font-display text-2xl text-[#E6B8A2] mb-4">
                      {t.planner.summaryTitle}
                    </h3>
                    <dl className="space-y-3 text-sm border-t border-[#E8D5B5]/15 pt-4">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#E8D5B5]/70">{t.planner.steps[0]}</dt>
                        <dd className="text-[#FBF7F2] font-normal text-end">{eventType}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#E8D5B5]/70">{t.planner.steps[1]}</dt>
                        <dd className="text-[#FBF7F2] font-normal tabular-nums text-end">
                          {eventDate || 'Flexible'}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#E8D5B5]/70">{t.planner.steps[2]}</dt>
                        <dd className="text-[#FBF7F2] font-normal text-end">{guestRange}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#E8D5B5]/70">{t.planner.steps[3]}</dt>
                        <dd className="text-[#FBF7F2] font-normal text-end">{styleMood}</dd>
                      </div>
                    </dl>

                    {eventDate && (
                      <button
                        type="button"
                        onClick={handleSaveTheDate}
                        className="mt-5 w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs uppercase tracking-[0.14em] border border-[#E8D5B5]/35 text-[#E8D5B5] hover:bg-[#E8D5B5] hover:text-[#2A1620] transition-colors"
                      >
                        <CalendarPlus size={15} />
                        <span>{t.planner.saveDateBtn}</span>
                      </button>
                    )}
                  </div>

                  <div className="mt-6">
                    <MagneticAction
                      type="submit"
                      variant="secondary"
                      className="w-full !bg-[#FBF7F2] !text-[#2A1620]"
                    >
                      <MessageCircle size={16} />
                      <span>{t.planner.submit}</span>
                    </MagneticAction>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          {/* Footer Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-[#E8D5B5]/15 flex items-center justify-between">
            <button
              type="button"
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              disabled={step === 1}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#E8D5B5] disabled:opacity-30 hover:text-[#FBF7F2] transition-colors py-2"
            >
              <ChevronLeft size={16} className="rtl:rotate-180" />
              <span>{t.planner.back}</span>
            </button>

            {step < totalSteps && (
              <MagneticAction
                variant="ghost-light"
                onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
              >
                <span>{t.planner.next}</span>
                <ChevronRight size={16} className="rtl:rotate-180" />
              </MagneticAction>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
