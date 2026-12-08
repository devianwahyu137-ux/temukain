import { businessConfig } from '../config/business';

export type EventStatus = 'planned' | 'cancelled' | 'completed';

export interface StructuredEvent {
  id: string;
  title: string;
  venue: string;
  start: string;
  end: string;
  timezone: string;
  status: EventStatus;
  mapUrl?: string | null;
}

export const publicEvents: StructuredEvent[] = [
  {
    id: 'halo-wonosari-2026-12-13',
    title: businessConfig.event.title,
    venue: businessConfig.event.location,
    start: businessConfig.event.start,
    end: businessConfig.event.end,
    timezone: businessConfig.brand.timezone,
    status: businessConfig.event.status,
    mapUrl: businessConfig.event.mapsUrl,
  },
];
