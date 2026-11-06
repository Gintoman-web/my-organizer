// src/lib/storage.js

// Очистка старых рудиментов PocketBase и очередей синхронизации
try {
  localStorage.removeItem('sync_queue');
  localStorage.removeItem('pocketbase_auth');
} catch {
  // игнорируем ошибки в изолированных средах
}

// Ключи совпадают с нашими проверенными коллекциями, сохраняя существующие данные
const STORAGE_KEYS = {
  CATEGORIES: 'org_categories',
  EVENTS: 'org_events',
  NOTES: 'org_notes',
  LISTS: 'org_lists',
  LIST_ITEMS: 'org_list_items',
};

// Генератор уникальных ID (crypto.randomUUID с надежным фоллбэком)
export const generateId = () => {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
};

// Безопасное чтение данных
const getRawData = (key, fallback = []) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    console.error(`[storage] Ошибка чтения ключа "${key}":`, error);
    return fallback;
  }
};

// Безопасная запись данных
const setRawData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`[storage] Ошибка записи ключа "${key}":`, error);
    return false;
  }
};

// Универсальный CRUD-слой
export const storageCollection = {
  getAll: (key) => getRawData(key, []),

  getById: (key, id) => {
    const items = getRawData(key, []);
    return items.find((item) => item.id === id) || null;
  },

  create: (key, itemData) => {
    const items = getRawData(key, []);
    const now = new Date().toISOString();
    const newItem = {
      ...itemData,
      id: itemData.id || generateId(),
      created: itemData.created || now,
      updated: now,
    };
    items.push(newItem);
    setRawData(key, items);
    return newItem;
  },

  update: (key, id, updateData) => {
    const items = getRawData(key, []);
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const updatedItem = {
      ...items[index],
      ...updateData,
      updated: new Date().toISOString(),
    };
    items[index] = updatedItem;
    setRawData(key, items);
    return updatedItem;
  },

  delete: (key, id) => {
    const items = getRawData(key, []);
    const filtered = items.filter((item) => item.id !== id);
    setRawData(key, filtered);
    return true;
  },

  saveAll: (key, items) => {
    return setRawData(key, items);
  },
};

// Дефолтные категории на случай первого запуска с нуля
const DEFAULT_CATEGORIES = [
  { id: 'cat-work', name: 'Работа', color: '#B45309', icon: 'Briefcase', is_active: true, sort_order: 1 },
  { id: 'cat-personal', name: 'Личное', color: '#15803D', icon: 'User', is_active: true, sort_order: 2 },
  { id: 'cat-sport', name: 'Спорт', color: '#0369A1', icon: 'Dumbbell', is_active: true, sort_order: 3 },
  { id: 'cat-buy', name: 'Покупки', color: '#B91C1C', icon: 'ShoppingBag', is_active: false, sort_order: 4 },
];

// --- СПЕЦИФИЧЕСКИЕ CRUD МЕТОДЫ ---

// 1. Категории
export const storageCategories = {
  getAll: () => {
    const categories = storageCollection.getAll(STORAGE_KEYS.CATEGORIES);
    if (categories.length === 0) {
      storageCollection.saveAll(STORAGE_KEYS.CATEGORIES, DEFAULT_CATEGORIES);
      return DEFAULT_CATEGORIES;
    }
    return categories;
  },
  getById: (id) => storageCollection.getById(STORAGE_KEYS.CATEGORIES, id),
  create: (data) => storageCollection.create(STORAGE_KEYS.CATEGORIES, data),
  update: (id, data) => storageCollection.update(STORAGE_KEYS.CATEGORIES, id, data),
  delete: (id) => storageCollection.delete(STORAGE_KEYS.CATEGORIES, id),
  saveAll: (items) => storageCollection.saveAll(STORAGE_KEYS.CATEGORIES, items),
};

// 2. События
export const storageEvents = {
  getAll: () => storageCollection.getAll(STORAGE_KEYS.EVENTS),
  getById: (id) => storageCollection.getById(STORAGE_KEYS.EVENTS, id),
  create: (data) => storageCollection.create(STORAGE_KEYS.EVENTS, data),
  update: (id, data) => storageCollection.update(STORAGE_KEYS.EVENTS, id, data),
  delete: (id) => storageCollection.delete(STORAGE_KEYS.EVENTS, id),
  saveAll: (items) => storageCollection.saveAll(STORAGE_KEYS.EVENTS, items),
};

// 3. Заметки
export const storageNotes = {
  getAll: () => storageCollection.getAll(STORAGE_KEYS.NOTES),
  getById: (id) => storageCollection.getById(STORAGE_KEYS.NOTES, id),
  create: (data) => storageCollection.create(STORAGE_KEYS.NOTES, data),
  update: (id, data) => storageCollection.update(STORAGE_KEYS.NOTES, id, data),
  delete: (id) => storageCollection.delete(STORAGE_KEYS.NOTES, id),
  saveAll: (items) => storageCollection.saveAll(STORAGE_KEYS.NOTES, items),
};

// 4. Списки (Чек-листы)
export const storageLists = {
  getAll: () => storageCollection.getAll(STORAGE_KEYS.LISTS),
  getById: (id) => storageCollection.getById(STORAGE_KEYS.LISTS, id),
  create: (data) => storageCollection.create(STORAGE_KEYS.LISTS, data),
  update: (id, data) => storageCollection.update(STORAGE_KEYS.LISTS, id, data),
  delete: (id) => {
    // Каскадное удаление пунктов удаляемого списка
    const items = storageCollection.getAll(STORAGE_KEYS.LIST_ITEMS);
    const remainingItems = items.filter((item) => item.list_id !== id);
    storageCollection.saveAll(STORAGE_KEYS.LIST_ITEMS, remainingItems);
    return storageCollection.delete(STORAGE_KEYS.LISTS, id);
  },
  saveAll: (items) => storageCollection.saveAll(STORAGE_KEYS.LISTS, items),
};

// 5. Пункты списков
export const storageListItems = {
  getAll: () => storageCollection.getAll(STORAGE_KEYS.LIST_ITEMS),
  getByListId: (listId) => {
    const items = storageCollection.getAll(STORAGE_KEYS.LIST_ITEMS);
    return items.filter((item) => item.list_id === listId);
  },
  create: (data) => storageCollection.create(STORAGE_KEYS.LIST_ITEMS, data),
  update: (id, data) => storageCollection.update(STORAGE_KEYS.LIST_ITEMS, id, data),
  delete: (id) => storageCollection.delete(STORAGE_KEYS.LIST_ITEMS, id),
  saveAll: (items) => storageCollection.saveAll(STORAGE_KEYS.LIST_ITEMS, items),
};