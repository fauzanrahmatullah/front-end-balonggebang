import { ActivityStatus, VillageActivity } from '../types/village';

export type ActivityFilterStatus = 'semua' | ActivityStatus;

export function filterKegiatanList(
  activities: VillageActivity[],
  searchQuery: string,
  statusFilter: ActivityFilterStatus = 'semua'
): VillageActivity[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return activities.filter((item) => {
    const matchesStatus =
      statusFilter === 'semua' || item.status === statusFilter;

    if (!matchesStatus) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.location.toLowerCase().includes(normalizedQuery) ||
      item.dusun.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });
}
