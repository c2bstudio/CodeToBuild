import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Calendar, X, CheckCircle2, ArrowRight, Download, Video, AlertCircle } from 'lucide-react';
import { BookingSlotCalendar } from '@/components/ui/booking-slot-calendar';
import { dispatchLead, fetchBookedSlots } from '../../lib/leadAutomation';

const TOPICS = [
  'Web Applications',
  'Mobile App Development',
  'SaaS Platform / MVP',
  'CRM & ERP Systems',
  'AI & Workflow Automations',
];

function parseSlotDate(dateObj, timeSlot) {
  const [timePart, meridiem] = timeSlot.split(' ');
  const [rawHours, rawMinutes] = timePart.split(':').map(Number);
  let hours = rawHours;
  if (meridiem === 'PM' && hours !== 12) hours += 12;
  if (meridiem === 'AM' && hours === 12) hours = 0;

  const start = new Date(dateObj);
  start.setHours(hours, rawMinutes, 0, 0);
  return start;
}

function buildCalendarDates(dateObj, timeSlot) {
  const start = parseSlotDate(dateObj, timeSlot);
  const end = new Date(start.getTime() + 30 * 60 * 1000);

  const toUtcCompact = (d) =>
    d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  return { start, startCompact: toUtcCompact(start), endCompact: toUtcCompact(end) };
}

export default function ScheduleMeetingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const timezone = useMemo(() => {
    try {
      return Intl.DateTimeFormat().resolvedOptions().timeZone || 'Local Time';
    } catch {
      return 'Local Time';
    }
  }, []);

  const [bookedSlots, setBookedSlots] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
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
      const slotStartMs = parseSlotDate(dateObj, slot).getTime();
      const slotEndMs = slotStartMs + 30 * 60 * 1000;

      return bookedSlots.some((iso) => {
        const bookedStartMs = new Date(iso).getTime();
        if (Number.isNaN(bookedStartMs)) return false;
        const bookedEndMs = bookedStartMs + 30 * 60 * 1000;
        // True if the 30-minute windows overlap
        return slotStartMs < bookedEndMs && slotEndMs > bookedStartMs;
      });
    },
    [bookedSlots]
  );

  if (!isOpen) return null;

  const formattedDate = selectedDate
    ? selectedDate.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      })
    : '';

  const handleConfirm = async (e) => {
    e.preventDefault();
    if (!selectedDate || !selectedSlot || !name.trim() || !email.trim()) return;

    setSlotError('');
    setIsSubmitting(true);

    const { start } = buildCalendarDates(selectedDate, selectedSlot);
    const scheduledStartIso = start.toISOString();
    const slotLabel = `${formattedDate} at ${selectedSlot} (${timezone})`;

    const result = await dispatchLead({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      service: topic,
      scheduledSlot: slotLabel,
      scheduledStartIso,
      source: 'Discovery Call Scheduler',
      message: `30-min Google Meet Discovery Call booked for ${slotLabel}. Topic: ${topic}.`,
    });

    setIsSubmitting(false);

    if (result?.code === 'SLOT_TAKEN') {
      setSlotError(
        result.message ||
          'This time slot was just booked by another client. Please select another available slot.'
      );
      setSelectedSlot(null);
      await refreshBookedSlots();
      return;
    }

    setMeetLink(result?.meetLink || '');
    setBookedSlots((prev) => [...prev, scheduledStartIso]);
    setConfirmed(true);
  };

  const handleDownloadIcs = () => {
    if (!selectedDate || !selectedSlot) return;
    const { startCompact, endCompact } = buildCalendarDates(selectedDate, selectedSlot);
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
      `DESCRIPTION:30-minute Google Meet strategy & architecture call with C2B Studio. ${meetLink ? 'Join: ' + meetLink : ''} Contact: hello.c2bstudio@gmail.com`,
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
    const { startCompact, endCompact } = buildCalendarDates(selectedDate, selectedSlot);
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: `C2B Studio Discovery Call — ${topic}`,
      dates: `${startCompact}/${endCompact}`,
      details: `30-minute Google Meet strategy call with C2B Studio (hello.c2bstudio@gmail.com).${meetLink ? '\nGoogle Meet: ' + meetLink : ''}`,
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
                onBook={(date, slot) => {
                  setSlotError('');
                  setSelectedDate(date);
                  setSelectedSlot(slot);
                }}
              />
            </div>

            {/* Right: Topic + Details + Confirmation */}
            <form onSubmit={handleConfirm} className="md:col-span-6 flex flex-col gap-4">
              {slotError && (
                <div className="p-3 rounded-xl bg-coral/15 border border-coral/40 text-xs text-white flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-coral flex-shrink-0 mt-0.5" />
                  <span>{slotError}</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Discussion Focus
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">{timezone}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TOPICS.map((item) => {
                    const active = item === topic;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTopic(item)}
                        className={`px-3 py-1.5 rounded-full text-xs border transition-all cursor-pointer ${
                          active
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
                  className="px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-coral"
                />
                <input
                  type="email"
                  required
                  placeholder="Work Email *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-coral"
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp (Optional)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-3.5 py-2.5 rounded-xl bg-[#18181B] border border-white/10 text-xs sm:text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-coral"
                />
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-zinc-400">
                {selectedDate && selectedSlot ? (
                  <span>
                    Selected slot: <strong className="text-white">{formattedDate}</strong> at{' '}
                    <strong className="text-coral">{selectedSlot}</strong>
                  </span>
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
                    ? 'Confirming Slot...'
                    : selectedDate && selectedSlot
                      ? `Confirm · ${formattedDate}, ${selectedSlot}`
                      : 'Select a Time Slot First'}
                </span>
                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
