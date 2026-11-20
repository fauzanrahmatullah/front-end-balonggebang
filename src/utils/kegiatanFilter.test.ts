import test from 'node:test';
import assert from 'node:assert/strict';
import { filterKegiatanList } from './kegiatanFilter';
import { VillageActivity } from '../types/village';

const sampleActivities: VillageActivity[] = [
  {
    id: 1,
    slug: 'kerja-bakti-dusun-3',
    title: 'Kerja Bakti Dusun 3',
    dateTime: 'Minggu, 20 September 2026 - 07.00 WIB',
    location: 'Lapangan Dusun 3',
    dusun: 'Dusun Kedungdowo',
    category: 'Gotong Royong',
    status: 'akan_datang',
    description: 'Membersihkan saluran irigasi dan lapangan desa bersama warga.',
    organizer: 'Karang Taruna & Kepala Dusun 3',
  },
  {
    id: 2,
    slug: 'posyandu-dusun-krajan',
    title: 'Posyandu Balita & Lansia',
    dateTime: 'Rabu, 12 November 2026 - 08.30 WIB',
    location: 'Poskesdes Dusun Krajan',
    dusun: 'Dusun Balonggebang Krajan',
    category: 'Kesehatan',
    status: 'selesai',
    description: 'Pemeriksaan kesehatan rutin dan pembagian vitamin.',
    organizer: 'Kader Posyandu & Bidan Desa',
  },
];

test('filterKegiatanList returns all items when query is empty and filter is semua', () => {
  const result = filterKegiatanList(sampleActivities, '', 'semua');
  assert.equal(result.length, 2);
});

test('filterKegiatanList filters by status and case-insensitive search query', () => {
  const upcoming = filterKegiatanList(sampleActivities, '', 'akan_datang');
  assert.equal(upcoming.length, 1);
  assert.equal(upcoming[0].title, 'Kerja Bakti Dusun 3');

  const byLocation = filterKegiatanList(sampleActivities, 'lapangan dusun 3', 'semua');
  assert.equal(byLocation.length, 1);
  assert.equal(byLocation[0].id, 1);
});
