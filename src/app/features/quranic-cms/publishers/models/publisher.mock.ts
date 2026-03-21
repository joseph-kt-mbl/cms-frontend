import { Publisher } from './module.models';
import publishersJson from './publisher.mock.json';

// Load static seed data from the JSON file (in the same folder)
// Updated data is kept in localStorage to simulate real mutation behavior.
const STATIC_PUBLISHERS = publishersJson as Publisher[];
const STORAGE_KEY = 'qcms_mock_publishers';

const stored = localStorage.getItem(STORAGE_KEY);
const initialData = stored ? (JSON.parse(stored) as Publisher[]) : STATIC_PUBLISHERS;
if (!stored) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialData));
}

export const MOCK_PUBLISHERS: Publisher[] = initialData;
