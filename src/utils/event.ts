import type { EventStatus } from '../data/events';

export interface EventTimingInput {
  start: string;
  end: string;
  status: EventStatus;
}

export type EventPhase = 'upcoming' | 'ongoing' | 'past' | 'cancelled' | 'invalid';

export function getEventPhase(event: EventTimingInput, now: Date = new Date()): EventPhase {
  const startMs = Date.parse(event.start);
  const endMs = Date.parse(event.end);

  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs <= startMs) {
    return 'invalid';
  }

  if (event.status === 'cancelled') {
    return 'cancelled';
  }

  const nowMs = now.getTime();
  if (event.status === 'completed' || nowMs > endMs) {
    return 'past';
  }

  if (nowMs >= startMs && nowMs <= endMs) {
    return 'ongoing';
  }

  return 'upcoming';
}

export function formatEventSchedule(
  startIso: string,
  endIso: string,
  timeZone: string = 'Asia/Jakarta'
): { dateLabel: string; timeLabel: string } | null {
  const startDate = new Date(startIso);
  const endDate = new Date(endIso);

  if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
    return null;
  }

  try {
    const dateLabel = new Intl.DateTimeFormat('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone,
    }).format(startDate);

    const timeFormatter = new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone,
    });

    const timeLabel = `${timeFormatter.format(startDate)}–${timeFormatter.format(endDate)} WIB`;
    return { dateLabel, timeLabel };
  } catch {
    return null;
  }
}

export interface EventBannerDisplay {
  phase: EventPhase;
  badgeText: string;
  badgeTone: 'planned' | 'available' | 'muted';
  noteText: string;
  hideMapCta: boolean;
}

export function resolveEventBannerDisplay(
  event: EventTimingInput & { start: string; end: string },
  scheduleLabel?: { dateLabel: string; timeLabel: string } | null,
  now: Date = new Date()
): EventBannerDisplay | null {
  const phase = getEventPhase(event, now);
  if (phase === 'invalid') {
    return null;
  }

  const whenLabel = scheduleLabel
    ? `${scheduleLabel.dateLabel}, ${scheduleLabel.timeLabel}`
    : 'jadwal yang tercantum';

  switch (phase) {
    case 'cancelled':
      return {
        phase,
        badgeText: 'Dibatalkan',
        badgeTone: 'muted',
        noteText: 'Agenda ini dibatalkan dan tidak berlangsung sesuai jadwal.',
        hideMapCta: true,
      };
    case 'past':
      return {
        phase,
        badgeText: 'Agenda Terdahulu',
        badgeTone: 'muted',
        noteText: `Agenda terdahulu — jadwal ${whenLabel} telah terlewati.`,
        hideMapCta: true,
      };
    case 'ongoing':
      return {
        phase,
        badgeText: 'Berlangsung Hari Ini',
        badgeTone: 'available',
        noteText: `Sedang berlangsung sesuai jadwal ${whenLabel}.`,
        hideMapCta: false,
      };
    case 'upcoming':
    default:
      return {
        phase,
        badgeText: 'Agenda Terencana',
        badgeTone: 'planned',
        noteText: `Jadwal satu kali pada ${whenLabel} (bukan agenda mingguan otomatis). Status mengikuti waktu WIB.`,
        hideMapCta: false,
      };
  }
}
