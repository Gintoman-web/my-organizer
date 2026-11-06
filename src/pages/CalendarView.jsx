import { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  Tag,
  Briefcase,
  Dumbbell,
  BookOpen,
  ShoppingBag,
  Heart,
  Coffee,
  Sparkles,
  Clock,
  Paintbrush,
  X,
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

const formatYMD = (year, monthZeroIndexed, day) => {
  const m = String(monthZeroIndexed + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
};

const isPastEvent = (dateStr, timeStr) => {
  if (!dateStr) return false;
  const now = new Date();
  if (timeStr) {
    const [h, m] = timeStr.split(':').map(Number);
    const eventDate = new Date(`${dateStr}T00:00:00`);
    eventDate.setHours(h, m, 0, 0);
    return eventDate < now;
  } else {
    const eventDate = new Date(`${dateStr}T23:59:59`);
    return eventDate < now;
  }
};

const getChipColorProps = (colorStr, isPast) => {
  if (isPast) {
    return { className: 'bg-stone-400 text-stone-100 opacity-75 shadow-none' };
  }
  if (colorStr?.startsWith('#')) {
    return {
      style: { backgroundColor: colorStr },
      className: 'text-white shadow-2xs',
    };
  }
  return {
    className: `${colorStr || 'bg-stone-600'} text-white shadow-2xs`,
  };
};

export default function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Мгновенная инициализация из локальной памяти (0 мс)
  const [allCategories, setAllCategories] = useState(() => storageCategories.getAll());
  const [categories, setCategories] = useState(() =>
    storageCategories.getAll().filter((c) => c.is_active)
  );
  const [events, setEvents] = useState(() => storageEvents.getAll());

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalDateStr, setModalDateStr] = useState('');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const handleSelectBrush = (category) => {
    if (selectedCategory?.id === category.id) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(category);
    }
  };

  // Мгновенный синхронный тап кистью (Local-only)
  const handleDayClick = (dateStr) => {
    if (selectedCategory) {
      const existingEvent = events.find(
        (e) => e.date === dateStr && e.category_id === selectedCategory.id
      );

      if (existingEvent) {
        // Локальная отмена уведомления в Capacitor, если было
        if (Capacitor.isNativePlatform() && existingEvent.notification_id) {
          LocalNotifications.cancel({
            notifications: [{ id: existingEvent.notification_id }],
          }).catch(() => {});
        }

        // Мгновенное удаление из локального хранилища и стейта
        storageEvents.delete(existingEvent.id);
        setEvents((prev) => prev.filter((e) => e.id !== existingEvent.id));
      } else {
        // Мгновенное сохранение в локальное хранилище и стейт
        const newRecord = storageEvents.create({
          date: dateStr,
          category_id: selectedCategory.id,
          time: '',
          text: '',
          expand: { category_id: selectedCategory },
        });

        setEvents((prev) => [...prev, newRecord]);
      }
    } else {
      setModalDateStr(dateStr);
      setIsModalOpen(true);
    }
  };

  const handleModalSaveSuccess = (newEvent, categoryObj) => {
    setEvents((prev) => {
      const exists = prev.some((e) => e.id === newEvent.id);
      return exists
        ? prev.map((e) => (e.id === newEvent.id ? newEvent : e))
        : [...prev, newEvent];
    });

    if (categoryObj) {
      setAllCategories((prev) => {
        const exists = prev.some((c) => c.id === categoryObj.id);
        return exists ? prev.map((c) => (c.id === categoryObj.id ? categoryObj : c)) : [...prev, categoryObj];
      });
      if (categoryObj.is_active) {
        setCategories((prev) => {
          const exists = prev.some((c) => c.id === categoryObj.id);
          return exists ? prev.map((c) => (c.id === categoryObj.id ? categoryObj : c)) : [...prev, categoryObj];
        });
      }
    }
  };

  const handlePrevMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysList = Array.from({ length: daysInMonth }, (_, i) => {
    const dayNumber = i + 1;
    const dateStr = formatYMD(year, month, dayNumber);
    const dayDate = new Date(year, month, dayNumber);
    const dayEvents = events.filter((e) => e.date === dateStr);
    const isToday = new Date().toDateString() === dayDate.toDateString();

    return {
      dateStr,
      dayNumber,
      dayDate,
      weekday: dayDate.toLocaleDateString('ru-RU', { weekday: 'short' }),
      isToday,
      events: dayEvents,
    };
  });

  const monthTitle = currentDate.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' });

  const renderIcon = (iconName, className = 'w-3.5 h-3.5') => {
    const IconComp = ICON_MAP[iconName] || Tag;
    return <IconComp className={className} />;
  };

  const activeBrushCategories = categories.filter((c) => c.is_active);

  return (
    <div className="space-y-4">
      {/* ПАНЕЛЬ КИСТЕЙ */}
      <div className="bg-[#FAF8F5] p-3 rounded-xl border border-stone-200/80 shadow-2xs space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs font-bold text-stone-700">
            <Paintbrush className="w-4 h-4 text-amber-700" />
            <span>Режим кисти (быстрый тап):</span>
          </div>
          {selectedCategory && (
            <button
              type="button"
              onClick={() => setSelectedCategory(null)}
              className="text-[11px] font-semibold text-stone-500 hover:text-stone-800 flex items-center gap-0.5 bg-stone-200/60 px-2 py-0.5 rounded-md cursor-pointer"
            >
              <X className="w-3 h-3" />
              Сбросить
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
          {activeBrushCategories.length === 0 ? (
            <span className="text-xs text-stone-500 py-1">
              Нет закрепленных категорий. Закрепите их в Настройках.
            </span>
          ) : (
            activeBrushCategories.map((cat) => {
              const isSelected = selectedCategory?.id === cat.id;
              const colorProps = getChipColorProps(cat.color, false);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectBrush(cat)}
                  {...colorProps}
                  className={`flex-none flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    colorProps.className
                  } ${
                    isSelected
                      ? 'ring-3 ring-amber-500/80 scale-105 shadow-md'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  {renderIcon(cat.icon)}
                  <span>{cat.name}</span>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Шапка календаря */}
      <div className="bg-[#FAF8F5] p-3.5 rounded-xl border border-stone-200/80 shadow-2xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-amber-800" />
            <h1 className="text-base font-bold text-stone-800 capitalize">
              {monthTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={handleToday}
            className="px-2.5 py-1 text-xs font-semibold text-amber-900 bg-amber-100/80 hover:bg-amber-200/80 rounded-lg transition-colors border border-amber-200 cursor-pointer"
          >
            Сегодня
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-stone-200/60 pt-2.5">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-1.5 text-stone-700 hover:bg-stone-200/50 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            Пред. месяц
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-1.5 text-stone-700 hover:bg-stone-200/50 rounded-lg transition-colors flex items-center gap-1 text-xs font-medium cursor-pointer"
          >
            След. месяц
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Список дней */}
      <div className="space-y-2">
        {daysList.map((day) => {
          const isWeekend = day.dayDate.getDay() === 0 || day.dayDate.getDay() === 6;

          return (
            <div
              key={day.dateStr}
              onClick={() => handleDayClick(day.dateStr)}
              className={`p-3 rounded-xl border transition-all cursor-pointer hover:border-amber-400 ${
                day.isToday
                  ? 'bg-amber-100/40 border-amber-300 ring-1 ring-amber-300/80'
                  : 'bg-[#FAF8F5] border-stone-200/80 hover:bg-amber-50/20'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="flex flex-col items-center justify-center min-w-10">
                  <span
                    className={`text-lg font-bold leading-tight ${
                      day.isToday ? 'text-amber-900' : isWeekend ? 'text-rose-600' : 'text-stone-800'
                    }`}
                  >
                    {day.dayNumber}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase ${
                      day.isToday ? 'text-amber-800' : isWeekend ? 'text-rose-500' : 'text-stone-500'
                    }`}
                  >
                    {day.weekday}
                  </span>
                </div>

                <div className="flex-1 min-w-0 pt-0.5">
                  {day.events.length === 0 ? (
                    <span className="text-xs font-semibold text-stone-400/90 italic">
                      — Нет событий
                    </span>
                  ) : (
                    <div className="flex flex-col items-start gap-1.5">
                      {day.events.map((ev) => {
                        const category =
                          ev.expand?.category_id ||
                          allCategories.find((c) => c.id === ev.category_id);
                        const isPast = isPastEvent(ev.date, ev.time);
                        const colorProps = getChipColorProps(category?.color, isPast);

                        const name = category?.name || 'Без категории';
                        const iconName = category?.icon;

                        return (
                          <div
                            key={ev.id}
                            {...colorProps}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold max-w-full ${colorProps.className}`}
                          >
                            <div className="flex items-center gap-1.5 min-w-0 truncate">
                              {iconName && renderIcon(iconName)}
                              <span className="truncate">{name}</span>
                            </div>

                            {ev.time && (
                              <span
                                className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0 ml-1 ${
                                  isPast
                                    ? 'bg-black/15 text-stone-200'
                                    : 'bg-black/25 text-white'
                                }`}
                              >
                                <Clock className="w-2.5 h-2.5" />
                                {ev.time}
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <EventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        dateStr={modalDateStr}
        categories={activeBrushCategories}
        onSaveSuccess={handleModalSaveSuccess}
      />
    </div>
  );
}