import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Calendar, X, CheckCircle2, ArrowRight, Download, Video, AlertCircle, Globe } from 'lucide-react';
import { BookingSlotCalendar } from '@/components/ui/booking-slot-calendar';
import { dispatchLead, fetchBookedSlots } from '../../lib/leadAutomation';

const TOPICS = [
  'Web Applications',
  'Mobile App Development',
  'SaaS Platform / MVP',
  'CRM & ERP Systems',
  'AI & Workflow Automations',
];

const COMMON_TIMEZONES = [
  { value: 'America/New_York', label: 'New York (EST/EDT · UTC-5/-4)' },
  { value: 'America/Chicago', label: 'Chicago (CST/CDT · UTC-6/-5)' },
  { value: 'America/Los_Angeles', label: 'Los Angeles (PST/PDT · UTC-8/-7)' },
  { value: 'America/Toronto', label: 'Toronto (EST/EDT)' },
  { value: 'Europe/London', label: 'London (GMT/BST · UTC+0/+1)' },
  { value: 'Europe/Berlin', label: 'Berlin / Paris (CET/CEST · UTC+1/+2)' },
  { value: 'Asia/Dubai', label: 'Dubai (GST · UTC+4)' },
  { value: 'Asia/Kolkata', label: 'India (IST · UTC+5:30)' },
  { value: 'Asia/Singapore', label: 'Singapore (SGT · UTC+8)' },
  { value: 'Asia/Tokyo', label: 'Tokyo (JST · UTC+9)' },
  { value: 'Australia/Sydney', label: 'Sydney (AEST/AEDT · UTC+10/+11)' },
  { value: 'UTC', label: 'UTC (Coordinated Universal Time)' },
];

function getTimeInZoneParts(utcMs, timeZone) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).formatToParts(new Date(utcMs));

  const map = {};
  for (const p of parts) {
    if (p.type !== 'literal') map[p.type] = Number(p.value);
  }
  const hour = map.hour === 24 ? 0 : map.hour;
  return Date.UTC(map.year, map.month - 1, map.day, hour, map.minute, 0);
}

/**
 * Converts a wall-clock date + slot string in any IANA timeZone to an exact UTC Date.
 */
function zonedSlotToUtcDate(dateObj, timeSlot, timeZone) {
  const [timePart, meridiem] = timeSlot.split(' ');
  const [rawHours, rawMinutes] = timePart.split(':').map(Number);
  let hours = rawHours;
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;

  const year = dateObj.getFullYear();
  const month = dateObj.getMonth();
  const day = dateObj.getDate();

  const targetWallUtc = Date.UTC(year, month, day, hours, rawMinutes, 0);
  let guess = targetWallUtc;

  try {
    // Two-pass offset refinement handles DST transitions accurately
    for (let i = 0; i < 2; i++) {
      const zonedWall = getTimeInZoneParts(guess, timeZone);
      guess += targetWallUtc - zonedWall;
    }
    return new Date(guess);
  } catch {
    const fallback = new Date(dateObj);
    fallback.setHours(hours, rawMinutes, 0, 0);
    return fallback;
  }
}

function buildCalendarDates(dateObj, timeSlot, timeZone) {
  const start = zonedSlotToUtcDate(dateObj, timeSlot, timeZone);
  const end = new Date(start.getTime() + 30 * 60 * 1000);

  const toUtcCompact = (d) =>
    d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  return { start, startCompact: toUtcCompact(start), endCompact: toUtcCompact(end) };
}

export default function ScheduleMeetingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const detectedTimezone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
    } catch {
      return 'UTC';
    }
  }, []);

  const timezoneOptions = useMemo(() => {
    const exists = COMMON_TIMEZONES.some((tz) => tz.value === detectedTimezone);
    if (exists) return COMMON_TIMEZONES;
    return [
      { value: detectedTimezone, label: `${detectedTimezone.replace(/_/g, ' ')} (Local)` },
      ...COMMON_TIMEZONES,
    ];
  }, [detectedTimezone]);

  const [timezone, setTimezone] = useState(detectedTimezone);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  // Which step the booking is on while the server works, so the wait never looks stuck
  const [submitStep, setSubmitStep] = useState(0);
  useEffect(() => {
    if (!isSubmitting) {
      setSubmitStep(0);
      return undefined;
    }
    const timers = [setTimeout(() => setSubmitStep(1), 1500), setTimeout(() => setSubmitStep(2), 3500)];
    return () => timers.forEach(clearTimeout);
  }, [isSubmitting]);
  const [confirmed, setConfirmed] = useState(false);
  const [meetLink, setMeetLink] = useState('');
  const [slotError, setSlotError] = useState('');

  const embedUrl = import.meta.env.VITE_BOOKING_EMBED_URL;

  const refreshBookedSlots = useCallback(async () => {
    const slots = await fetchBookedSlots();
    setBookedSlots(slots);
  }, []);

  useEffect(() => {
    const handleOpen = (e) => {
      if (e?.detail?.service && TOPICS.includes(e.detail.service)) {
        setTopic(e.detail.service);
      }
      setConfirmed(false);
      setMeetLink('');
      setSlotError('');
      setSelectedSlot(null);
      setIsOpen(true);
      refreshBookedSlots();
    };

    window.addEventListener('c2b-open-schedule-modal', handleOpen);
    return () => window.removeEventListener('c2b-open-schedule-modal', handleOpen);
  }, [refreshBookedSlots]);

  const isSlotBooked = useCallback(
    (dateObj, slot) => {
      if (!bookedSlots.length) return false;
      const slotStartMs = zonedSlotToUtcDate(dateObj, slot, timezone).getTime();
      const slotEndMs = slotStartMs + 30 * 60 * 1000;

      return bookedSlots.some((iso) => {
        const bookedStartMs = new Date(iso).getTime();
        if (Number.isNaN(bookedStartMs)) return false;
        const bookedEndMs = bookedStartMs + 30 * 60 * 1000;
        return slotStartMs < bookedEndMs && slotEndMs > bookedStartMs;
      });
    },
    [bookedSlots, timezone]
  );

  const isSlotPastInSelectedTz = useCallback(
    (dateObj, slot) => {
      const slotStartMs = zonedSlotToUtcDate(dateObj, slot, timezone).getTime();
      return slotStartMs <= Date.now() + 15 * 60 * 1000;
    },
    [timezone]
  );

  if (!isOpen) return null;

  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    })
    : '';

  const studioIstEquivalent =
    selectedDate && selectedSlot
      ? zonedSlotToUtcDate(selectedDate, selectedSlot, timezone).toLocaleString('en-US', {
        timeZone: 'Asia/Kolkata',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
      }) + ' IST'
      : '';

  const handleConfirm = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot || !name.trim() || !email.trim()) return;

    setSlotError('');
    setIsSubmitting(true);

    const { start } = buildCalendarDates(selectedDate, selectedSlot, timezone);
    const scheduledStartIso = start.toISOString();
    const slotLabel = `${formattedDate} at ${selectedSlot} (${timezone})`;

    const result = await dispatchLead({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service: topic,
      scheduledSlot: `${slotLabel} · ${studioIstEquivalent}`,
      scheduledStartIso,
      source: 'Discovery Call Scheduler',
      message: `30-min Google Meet Discovery Call booked for ${slotLabel} (${studioIstEquivalent}). Topic: ${topic}.`,
    });

    setIsSubmitting(false);

    if (result?.code === 'SLOT_TAKEN' || result?.code === 'INVALID_SLOT') {
      setSlotError(
        result.message ||
        'This time slot was just booked by another client. Please select another available slot.'
      );
      setSelectedSlot(null);
      await refreshBookedSlots();
      return;
    }

    if (!result?.ok) {
      setSlotError(
        result?.message ||
        "We couldn't confirm this booking. Please try again, or email hello@c2bstudio.in."
      );
      return;
    }

    setMeetLink(result?.meetLink || '');
    setBookedSlots((prev) => [...prev, scheduledStartIso]);
    setConfirmed(true);
  };

  const handleDownloadIcs = () => {
    if (!selectedDate || !selectedSlot) return;
    const { startCompact, endCompact } = buildCalendarDates(selectedDate, selectedSlot, timezone);
    const locationLine = meetLink || 'Google Meet (Link sent via email)';
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//C2B Studio//Discovery Call//EN',
      'BEGIN:VEVENT',
      `UID:c2b-call-${Date.now()}@c2bstudio.com`,
      `DTSTAMP:${startCompact}`,
      `DTSTART:${startCompact}`,
      `DTEND:${endCompact}`,
      `SUMMARY:C2B Studio Discovery Call (${topic})`,
      `DESCRIPTION:30-minute Google Meet strategy & architecture call with C2B Studio. ${meetLink ? 'Join: ' + meetLink : ''} Contact: hello@c2bstudio.in`,
      `LOCATION:${locationLine}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'c2b-studio-discovery-call.ics';
    link.click();
    URL.revokeObjectURL(url);
  };

  const getGoogleCalendarUrl = () => {
    if (!selectedDate || !selectedSlot) return '#';
    const { startCompact, endCompact } = buildCalendarDates(selectedDate, selectedSlot, timezone);
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `C2B Studio Discovery Call — ${topic}`,
      dates: `${startCompact}/${endCompact}`,
      details: `30-minute Google Meet strategy call with C2B Studio (hello@c2bstudio.in).${meetLink ? '\nGoogle Meet: ' + meetLink : ''}`,
      location: meetLink || 'Google Meet',
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  return (
    <div
      className="fixed inset-0 z-[115] flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#121216] border border-white/15 rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-[0_24px_70px_rgba(0,0,0,0.8)] text-zinc-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-coral">
              30-Min Google Meet
            </span>
            <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight">
              Schedule a Strategy Call
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/15 flex items-center justify-center text-zinc-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close scheduler"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {embedUrl ? (
          <div className="mt-5 w-full h-[540px] rounded-2xl overflow-hidden border border-white/10 bg-[#0B0B0B]">
            <iframe
              src={embedUrl}
              title="Schedule Meeting with C2B Studio"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        ) : confirmed ? (
          <div className="py-8 flex flex-col items-center text-center gap-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <h4 className="text-xl font-medium text-white mb-1.5">
                Discovery Call Confirmed
              </h4>
              <p className="text-xs sm:text-sm text-zinc-400 max-w-md leading-relaxed">
                We reserved <strong className="text-white">{formattedDate}</strong> at{' '}
                <strong className="text-coral">{selectedSlot}</strong> ({timezone}). A Google Calendar invite has been sent to <strong className="text-white">{email}</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {meetLink && (
                <a
                  href={meetLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-semibold transition-all"
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Join Google Meet</span>
                </a>
              )}
              <a
                href={getGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-coral hover:bg-coral-hover text-white text-xs font-medium transition-all shadow-coral-glow"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Add to Google Calendar</span>
              </a>
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-200 text-xs font-medium transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .ics</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left: Google Calendar-style BookingSlotCalendar */}
            <div className="md:col-span-6 flex justify-center">
              <BookingSlotCalendar
                className="w-full max-w-[330px]"
                isSlotBooked={isSlotBooked}
                isSlotDisabled={isSlotPastInSelectedTz}
                onBook={(date, slot) => {
                  setSlotError('');
                  setSelectedDate(date);
                  setSelectedSlot(slot);
                }}
              />
            </div>

            {/* Right: Timezone + Topic + Details + Confirmation */}
            <form onSubmit={handleConfirm} className="md:col-span-6 flex flex-col gap-4">
              {slotError && (
                <div className="p-3 rounded-xl bg-coral/15 border border-white/15 text-xs text-white flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-coral flex-shrink-0 mt-0.5" />
                  <span>{slotError}</span>
                </div>
              )}

              {/* Timezone Selector */}
              <div>
                <label
                  htmlFor="schedule-timezone"
                  className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5 mb-1.5"
                >
                  <Globe className="w-3.5 h-3.5 text-coral" />
                  <span>Your Timezone</span>
                </label>
                <select
                  id="schedule-timezone"
                  value={timezone}
                  onChange={(e) => {
                    setTimezone(e.target.value);
                    setSelectedSlot(null);
                    setSlotError('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white focus:outline-none focus:border-white/30 cursor-pointer"
                >
                  {timezoneOptions.map((tz) => (
                    <option key={tz.value} value={tz.value}>
                      {tz.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-2">
                  Discussion Focus
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {TOPICS.map((item) => {
                    const active = item === topic;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`px-3 py-1.5 rounded-full text-xs border transition-all cursor-pointer ${active
                          ? 'bg-white text-black border-white font-medium'
                          : 'bg-white/[0.04] border-white/10 text-zinc-300 hover:border-white/25'
                          }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <input
                  type="text"
                  required
                  placeholder="Your Name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp (Optional)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white/30"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-zinc-400">
                {selectedDate && selectedSlot ? (
                  <div className="flex flex-col gap-0.5">
                    <span>
                      Your time: <strong className="text-white">{formattedDate}</strong> at{' '}
                      <strong className="text-coral">{selectedSlot}</strong> ({timezone})
                    </span>
                    {timezone !== 'Asia/Kolkata' && (
                      <span className="text-[11px] text-zinc-500">
                        Studio time: {studioIstEquivalent}
                      </span>
                    )}
                  </div>
                ) : (
                  <span>Select a day and time slot on the calendar to continue.</span>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !selectedDate || !selectedSlot}
                className="w-full py-3.5 rounded-full bg-coral hover:bg-coral-hover text-white font-semibold text-xs sm:text-sm tracking-wide transition-all shadow-coral-glow flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span>
                  {isSubmitting
                    ? ['Reserving your slot…', 'Creating your Google Meet link…', 'Almost done…'][submitStep]
                    : selectedDate && selectedSlot
                      ? `Confirm · ${formattedDate}, ${selectedSlot}`
                      : 'Select a Time Slot First'}
                </span>
                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                {isSubmitting && (
                  <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" aria-hidden="true" />
                )}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
