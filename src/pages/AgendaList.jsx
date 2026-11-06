import { useState } from 'react';
import {
  Calendar as CalendarIcon,
  Clock,
  Tag,
  Briefcase,
  Dumbbell,
  BookOpen,
  ShoppingBag,
  Heart,
  Coffee,
  Sparkles,
  Trash2,
  Edit2,
  Search,
  Filter,
  X,
  Bell,
} from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { storageEvents, storageCategories } from '../lib/storage.js';
import EventModal from '../components/EventModal.jsx';

const ICON_MAP = {
  Tag,
  Briefcase,
  Dumbbell,
  BookOpen,
  ShoppingBag,
  Heart,
  Coffee,
  Sparkles,
};

const getLocalDateString = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDisplayDate = (dateStr) => {
  if (!dateStr) return '';
  const dateObj = new Date(dateStr + 'T00:00:00');
  const todayStr = getLocalDateString();

  if (dateStr === todayStr) {
    return 'Сегодня, ' + dateObj.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' });
  }

  return dateObj.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    weekday: 'short',
  });
};

const getInitialAgendaEvents = () => {
  const todayStr = getLocalDateString();
  const allEvents = storageEvents.getAll();
  return allEvents
    .filter((ev) => ev.date >= todayStr)
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return (a.time || '').localeCompare(b.time || '');
    });
};

const getColorStyle = (colorStr) => {
  if (colorStr?.startsWith('#')) {
    return {
      style: { backgroundColor: colorStr },
      className: 'text-white',
    };
  }
  return {
    className: `${colorStr || 'bg-stone-600'} text-white`,
  };
};

const getDotStyle = (colorStr) => {
  if (colorStr?.startsWith('#')) {
    return { style: { backgroundColor: colorStr } };
  }
  return { className: colorStr || 'bg-amber-600' };
};

export default function AgendaList() {
  // Мгновенная инициализация из локальной памяти (0 мс)
  const [events, setEvents] = useState(() => getInitialAgendaEvents());
  const [categories, setCategories] = useState(() => storageCategories.getAll());

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCatId, setSelectedCatId] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);

  const handleDeleteEvent = (eventItem) => {
    if (Capacitor.isNativePlatform() && eventItem?.notification_id) {
      LocalNotifications.cancel({
        notifications: [{ id: eventItem.notification_id }],
      }).catch(() => {});
    }

    storageEvents.delete(eventItem.id);
    setEvents((prev) => prev.filter((item) => item.id !== eventItem.id));
  };

  const handleEditClick = (eventItem) => {
    setEditingEvent(eventItem);
    setIsModalOpen(true);
  };

  const handleModalSaveSuccess = (updatedEvent, updatedCategory) => {
    setEvents((prev) => {
      const exists = prev.some((item) => item.id === updatedEvent.id);
      const next = exists
        ? prev.map((item) => (item.id === updatedEvent.id ? updatedEvent : item))
        : [...prev, updatedEvent];

      return next.sort((a, b) => {
        if (a.date !== b.date) return a.date.localeCompare(b.date);
        return (a.time || '').localeCompare(b.time || '');
      });
    });

    if (updatedCategory && !categories.some((c) => c.id === updatedCategory.id)) {
      setCategories((prev) => [...prev, updatedCategory]);
    }
  };

  const renderIcon = (iconName, className = 'w-3.5 h-3.5') => {
    const IconComp = ICON_MAP[iconName] || Tag;
    return <IconComp className={className} />;
  };

  const filteredEvents = events.filter((ev) => {
    const category =
      ev.expand?.category_id || categories.find((c) => c.id === ev.category_id);
    const catName = category?.name || '';

    const matchesSearch = catName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCatId ? ev.category_id === selectedCatId : true;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-xl font-bold text-stone-800">Предстоящие события</h1>
        <p className="text-xs text-stone-600 mt-0.5">
          Хронологический список ваших планов на ближайшие дни.
        </p>
      </div>

      <div className="bg-[#FAF8F5] p-3 rounded-xl border border-stone-200/80 shadow-2xs space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Поиск по событиям..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-8 py-1.5 text-xs bg-white border border-stone-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500/50 text-stone-800 font-medium"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-2 text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {categories.length > 0 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar">
            <button
              type="button"
              onClick={() => setSelectedCatId('')}
              className={`flex-none px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors flex items-center gap-1 cursor-pointer ${
                !selectedCatId
                  ? 'bg-amber-800 text-white border-amber-800'
                  : 'bg-white text-stone-600 border-stone-200 hover:bg-stone-100'
              }`}
            >
              <Filter className="w-3 h-3" />
              Все ({events.length})
            </button>

            {categories.map((cat) => {
              const count = events.filter((e) => e.category_id === cat.id).length;
              if (count === 0) return null;
              const isSelected = selectedCatId === cat.id;
              const dotProps = getDotStyle(cat.color);

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCatId(isSelected ? '' : cat.id)}
                  className={`flex-none flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-100/90 border-amber-400 text-amber-900 ring-1 ring-amber-400'
                      : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  <span
                    {...dotProps}
                    className={`w-2 h-2 rounded-full shrink-0 ${dotProps.className || ''}`}
                  />
                  <span>{cat.name}</span>
                  <span className="text-[10px] opacity-75">({count})</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {filteredEvents.length === 0 ? (
        <div className="bg-[#FAF8F5] border border-stone-200/80 rounded-xl p-8 text-center space-y-2">
          <CalendarIcon className="w-8 h-8 text-stone-300 mx-auto" />
          <p className="text-xs font-semibold text-stone-500">
            {searchQuery || selectedCatId
              ? 'Ничего не найдено по вашим фильтрам.'
              : 'Предстоящих событий не запланировано.'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filteredEvents.map((ev) => {
            const category =
              ev.expand?.category_id || categories.find((c) => c.id === ev.category_id);
            const colorProps = getColorStyle(category?.color);
            const catName = category?.name || 'Без категории';
            const iconName = category?.icon;

            return (
              <div
                key={ev.id}
                className="p-3.5 bg-[#FAF8F5] rounded-xl border border-stone-200/80 shadow-2xs flex items-center justify-between gap-3 hover:border-stone-300 transition-colors"
              >
                <div className="flex flex-wrap items-center gap-2 min-w-0 flex-1">
                  <span className="text-xs font-bold text-stone-800 flex items-center gap-1">
                    <CalendarIcon className="w-3.5 h-3.5 text-amber-800" />
                    {formatDisplayDate(ev.date)}
                  </span>

                  {ev.time && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-600 bg-stone-200/60 px-2 py-0.5 rounded-md">
                      <Clock className="w-3 h-3 text-stone-500" />
                      {ev.time}
                    </span>
                  )}

                  <span
                    {...colorProps}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold shadow-2xs ${colorProps.className}`}
                  >
                    {iconName && renderIcon(iconName)}
                    <span>{catName}</span>
                  </span>

                  {Boolean(ev.notification_id || ev.reminder_time) && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-900 bg-amber-100 px-1.5 py-0.5 rounded-md border border-amber-200">
                      <Bell className="w-2.5 h-2.5 text-amber-800" />
                      Пуш
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleEditClick(ev)}
                    className="p-1.5 text-stone-600 hover:text-stone-900 rounded-lg hover:bg-stone-200/60 transition-colors cursor-pointer"
                    title="Редактировать событие"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteEvent(ev)}
                    className="p-1.5 text-stone-400 hover:text-rose-700 rounded-lg hover:bg-rose-100/60 transition-colors cursor-pointer"
                    title="Удалить событие"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <EventModal
        key={editingEvent?.id || 'new_event'}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingEvent(null);
        }}
        dateStr={editingEvent?.date || ''}
        categories={categories}
        onSaveSuccess={handleModalSaveSuccess}
        eventToEdit={editingEvent}
      />
    </div>
  );
}