export interface NavItem {
  label: string;
  href: string;
  exists: boolean;
  mobileOnly?: boolean;
}

export const primaryNavigation: NavItem[] = [
  { label: 'Beranda', href: '/', exists: true },
  { label: 'Koleksi', href: '/koleksi', exists: true },
  { label: 'Jahit', href: '/jahit', exists: true },
  { label: 'Tentang', href: '/tentang', exists: true, mobileOnly: true },
  { label: 'Agenda', href: '/agenda', exists: true, mobileOnly: true },
  { label: 'Kontak', href: '/kontak', exists: true },
];

export function getActiveNavigation(): NavItem[] {
  return primaryNavigation.filter((item) => item.exists);
}
