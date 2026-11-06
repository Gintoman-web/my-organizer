import { useState } from 'react';
import {
  X,
  Clock,
  Plus,
  Check,
  Bell,
  Edit2,
  Sparkles,
  Tag,
  Briefcase,
  Dumbbell,
  BookOpen,
  ShoppingBag,
  Heart,
  Coffee,
} from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { storageEvents, storageCategories } from '../lib/storage.js';

const HOURS = [
  8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0, 1, 2, 3, 4, 5, 6, 7,
];
const MINUTES = [0, 10, 20, 30, 40, 50];

const REMINDER_OFFSETS = [
  { id: 'exact', label: 'В момент события' },
  { id: '15m', label: 'За 15 мин' },
  { id: '30m', label: 'За 30 мин' },
  { id: '1h', label: 'За 1 час' },
  { id: '1d', label: 'За 1 день' },
  { id: 'custom', label: 'Свое время' },
];

const ICON_OPTIONS = [
  { name: 'Tag', icon: Tag },
  { name: 'Briefcase', icon: Briefcase },
  { name: 'Dumbbell', icon: Dumbbell },
  { name: 'BookOpen', icon: BookOpen },
  { name: 'ShoppingBag', icon: ShoppingBag },
  { name: 'Heart', icon: Heart },
  { name: 'Coffee', icon: Coffee },
  { name: 'Sparkles', icon: Sparkles },
];

const COLOR_OPTIONS = [
  'bg-amber-600',
  'bg-indigo-600',
  'bg-emerald-600',
  'bg-rose-600',
  'bg-violet-600',
  'bg-cyan-600',
  'bg-pink-600',
  'bg-stone-600',
];

const generateNotificationId = () => {
  return Math.floor(Math.random() * 2147483647);
};

export default function EventModal({
  isOpen,
  onClose,
  dateStr,
  categories,
  onSaveSuccess,
  eventToEdit = null,
}) {
  const initialCat = categories.find((c) => c.id === eventToEdit?.category_id);
  const initialName = initialCat?.name || eventToEdit?.text || '';

  const [titleName, setTitleName] = useState(initialName);
  const [selectedCategoryId, setSelectedCategoryId] = useState(
    eventToEdit?.category_id || ''
  );
  const [saveAsChip, setSaveAsChip] = useState(false);

  const [customColor, setCustomColor] = useState(COLOR_OPTIONS[0]);
  const [customIcon, setCustomIcon] = useState(ICON_OPTIONS[0].name);

  // Время события
  const initialTime = eventToEdit?.time || '';
  const [initH, initM] = initialTime ? initialTime.split(':').map(Number) : [12, 0];
  const [hasTime, setHasTime] = useState(Boolean(initialTime));
  const [selectedHour, setSelectedHour] = useState(isNaN(initH) ? 12 : initH);
  const [selectedMinute, setSelectedMinute] = useState(isNaN(initM) ? 0 : initM);

  // Напоминания
  const initialHasReminder = Boolean(
    eventToEdit?.reminder_time || eventToEdit?.notification_id
  );

  const [hasReminder, setHasReminder] = useState(initialHasReminder);
  const [reminderOffset, setReminderOffset] = useState('exact');

  // Кастомные параметры напоминания
  const [reminderDayOffset, setReminderDayOffset] = useState(0);
  const [reminderHour, setReminderHour] = useState(9);
  const [reminderMinute, setReminderMinute] = useState(0);

  const [error, setError] = useState('');

  if (!isOpen) return null;

  // Безопасный срез даты (убирает время ISO, если оно было)
  const activeDateStr = (eventToEdit?.date || dateStr || '').slice(0, 10);
  const formattedDate = activeDateStr
    ? new Date(activeDateStr + 'T00:00:00').toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        weekday: 'short',
      })
    : '';

  const formattedTimeStr = hasTime
    ? `${String(selectedHour).padStart(2, '0')}:${String(selectedMinute).padStart(2, '0')}`
    : '';

  const handleSelectChip = (cat) => {
    setSelectedCategoryId(cat.id);
    setTitleName(cat.name);
  };

  const handleInputChange = (val) => {
    setTitleName(val);
    const matched = categories.find(
      (c) => c.name.toLowerCase() === val.trim().toLowerCase()
    );
    if (matched) {
      setSelectedCategoryId(matched.id);
    } else {
      setSelectedCategoryId('');
    }
  };

  const getReminderDateObject = () => {
    if (!hasReminder || !activeDateStr) return null;

    let eventDate;

    if (reminderOffset === 'custom') {
      eventDate = new Date(`${activeDateStr}T00:00:00`);
      eventDate.setDate(eventDate.getDate() - reminderDayOffset);
      eventDate.setHours(reminderHour, reminderMinute, 0, 0);
    } else {
      const h = hasTime ? selectedHour : 9;
      const m = hasTime ? selectedMinute : 0;
      eventDate = new Date(`${activeDateStr}T00:00:00`);
      eventDate.setHours(h, m, 0, 0);

      if (reminderOffset === '15m') {
        eventDate.setMinutes(eventDate.getMinutes() - 15);
      } else if (reminderOffset === '30m') {
        eventDate.setMinutes(eventDate.getMinutes() - 30);
      } else if (reminderOffset === '1h') {
        eventDate.setHours(eventDate.getHours() - 1);
      } else if (reminderOffset === '1d') {
        eventDate.setDate(eventDate.getDate() - 1);
      }
    }

    return eventDate;
  };

  // Мгновенное сохранение с гарантированным системным будильником
  const handleSave = (e) => {
    e.preventDefault();
    if (!titleName.trim()) {
      setError('Пожалуйста, введите название события');
      return;
    }

    setError('');

    let finalCategoryId = selectedCategoryId;
    let createdCategoryObj;

    // 1. Создание категории (если новая)
    if (!finalCategoryId) {
      const nameTrimmed = titleName.trim();
      const existing = categories.find(
        (c) => c.name.toLowerCase() === nameTrimmed.toLowerCase()
      );

      if (existing) {
        finalCategoryId = existing.id;
        createdCategoryObj = existing;
      } else {
        createdCategoryObj = storageCategories.create({
          name: nameTrimmed,
          color: customColor,
          icon: customIcon,
          is_active: saveAsChip,
          sort_order: categories.length + 1,
        });
        finalCategoryId = createdCategoryObj.id;
      }
    } else {
      createdCategoryObj = categories.find((c) => c.id === finalCategoryId);
    }

    // 2. Системные пуши через AlarmManager Android
    const reminderDateObj = getReminderDateObject();
    let notificationId = eventToEdit?.notification_id || null;

    if (hasReminder && reminderDateObj) {
      notificationId = notificationId || generateNotificationId();

      if (Capacitor.isNativePlatform()) {
        if (eventToEdit?.notification_id) {
          LocalNotifications.cancel({
            notifications: [{ id: eventToEdit.notification_id }],
          }).catch(() => {});
        }

        if (reminderDateObj.getTime() > Date.now()) {
          LocalNotifications.schedule({
  notifications: [
    {
      id: notificationId,
      title: titleName.trim(),
      body: hasTime
        ? `Событие началось в ${formattedTimeStr}`
        : `Событие запланировано на сегодня (${formattedDate})`,
      schedule: {
        at: reminderDateObj,
        allowWhileIdle: true, // будит телефон в фоновом сне Doze Mode
      },
      channelId: 'organizer-reminders', // привязка к системному каналу с важностью 5
      smallIcon: 'ic_stat_notification', // <--- ДОБАВЛЯЕМ (имя созданной иконки СТРОГО без .png)
      iconColor: '#B45309',              // <--- ДОБАВЛЯЕМ (наш фирменный теплый янтарный цвет)
    },
  ],
}).catch((err) => {
  console.error('Ошибка планирования будильника:', err);
});
        }
      }
    } else if (!hasReminder && eventToEdit?.notification_id) {
      if (Capacitor.isNativePlatform()) {
        LocalNotifications.cancel({
          notifications: [{ id: eventToEdit.notification_id }],
        }).catch(() => {});
      }
      notificationId = null;
    }

    // 3. Формирование и сохранение события в LocalStorage
    const eventPayload = {
      date: activeDateStr,
      time: formattedTimeStr,
      text: '',
      category_id: finalCategoryId,
      reminder_time: reminderDateObj ? reminderDateObj.toISOString() : '',
      notification_id: notificationId,
      expand: { category_id: createdCategoryObj },
    };

    let savedRecord;
    if (eventToEdit) {
      savedRecord = storageEvents.update(eventToEdit.id, eventPayload);
    } else {
      savedRecord = storageEvents.create(eventPayload);
    }

    onSaveSuccess(savedRecord, createdCategoryObj);
    onClose();
  };

  const activeCategories = categories.filter(
    (c) => c.is_active || c.id === selectedCategoryId
  );

  const matchedCategory = categories.find(
    (c) => c.name.toLowerCase() === titleName.trim().toLowerCase()
  );
  const isCreatingNewChip = titleName.trim() !== '' && !matchedCategory;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <div className="bg-[#FAF8F5] border border-stone-200 rounded-2xl w-full max-w-md shadow-xl overflow-hidden max-h-[90vh] flex flex-col animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between p-4 border-b border-stone-200/80 bg-[#F5F2EB] shrink-0">
          <div>
            <h2 className="text-sm font-bold text-stone-800 flex items-center gap-1.5">
              {eventToEdit ? (
                <>
                  <Edit2 className="w-4 h-4 text-amber-800" /> Редактирование
                </>
              ) : (
                'Новое событие'
              )}
            </h2>
            <p className="text-xs text-amber-900 font-semibold capitalize">
              {formattedDate}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-stone-400 hover:text-stone-700 rounded-lg hover:bg-stone-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-4 space-y-4 overflow-y-auto flex-1">
          {error && (
            <div className="p-2.5 bg-rose-100/80 border border-rose-300 text-rose-800 text-xs rounded-lg font-medium">
              {error}
            </div>
          )}

          <div className="space-y-2">
            <label className="block text-xs font-bold text-stone-800">
              Название события
            </label>

            <input
              type="text"
              required
              placeholder="Например: Врач, Тренировка, Покупки..."
              value={titleName}
              onChange={(e) => handleInputChange(e.target.value)}
              className="w-full px-3 py-2.5 text-xs bg-white border border-stone-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500/50 text-stone-800 font-bold"
            />

            {isCreatingNewChip && (
              <div className="pt-2 pb-1 border-t border-stone-200/50 space-y-2.5 animate-in fade-in slide-in-from-top-2">
                <span className="text-[10px] font-bold text-amber-900 uppercase block">
                  Оформление новой метки:
                </span>

                <div className="flex overflow-x-auto gap-1.5 pb-1 no-scrollbar">
                  {COLOR_OPTIONS.map((colorClass) => (
                    <button
                      key={colorClass}
                      type="button"
                      onClick={() => setCustomColor(colorClass)}
                      className={`flex-none w-6 h-6 rounded-full ${colorClass} transition-transform cursor-pointer ${
                        customColor === colorClass
                          ? 'ring-2 ring-offset-1 ring-amber-700 scale-110 shadow-xs'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex overflow-x-auto gap-1.5 pb-1 no-scrollbar">
                  {ICON_OPTIONS.map(({ name: iconName, icon: IconComp }) => (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() => setCustomIcon(iconName)}
                      className={`flex-none p-1.5 rounded-lg border transition-colors cursor-pointer ${
                        customIcon === iconName
                          ? 'border-amber-700 bg-amber-100/70 text-amber-900 font-bold'
                          : 'border-stone-200 bg-white text-stone-600'
                      }`}
                    >
                      <IconComp className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>

                <label className="flex items-center gap-2 text-xs font-medium text-stone-700 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={saveAsChip}
                    onChange={(e) => setSaveAsChip(e.target.checked)}
                    className="rounded border-stone-300 text-amber-600"
                  />
                  <span className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-800" />
                    Закрепить как чипс в Настройках
                  </span>
                </label>
              </div>
            )}

            {!isCreatingNewChip && activeCategories.length > 0 && (
              <div>
                <span className="text-[10px] font-semibold text-stone-500 block mb-1">
                  Или выберите сохраненное:
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1 bg-stone-100/60 rounded-xl border border-stone-200/60">
                  {activeCategories.map((cat) => {
                    const isSelected = selectedCategoryId === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => handleSelectChip(cat)}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                          cat.color
                        } text-white ${
                          isSelected
                            ? 'ring-2 ring-offset-1 ring-amber-600 scale-102 shadow-xs'
                            : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                        <span>{cat.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* ВРЕМЯ СОБЫТИЯ */}
          <div className="p-3 bg-stone-100/70 border border-stone-200/80 rounded-xl space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-amber-800" />
                Время события
              </span>
              <button
                type="button"
                onClick={() => setHasTime((prev) => !prev)}
                className={`w-10 h-5 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  hasTime ? 'bg-amber-800' : 'bg-stone-300'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    hasTime ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {hasTime && (
              <div className="space-y-2 pt-1 border-t border-stone-200/60">
                <div className="flex items-center justify-between bg-amber-100/60 px-3 py-1.5 rounded-lg border border-amber-200">
                  <span className="text-xs font-bold text-amber-900">
                    Время:
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedMinute((prev) => (prev === 0 ? 59 : prev - 1))
                      }
                      className="w-6 h-6 flex items-center justify-center bg-white border border-amber-300 rounded-md text-amber-900 font-bold hover:bg-amber-50 cursor-pointer"
                    >
                      -
                    </button>
                    <span className="text-sm font-bold text-amber-900 tracking-wider w-12 text-center">
                      {formattedTimeStr}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setSelectedMinute((prev) => (prev === 59 ? 0 : prev + 1))
                      }
                      className="w-6 h-6 flex items-center justify-center bg-white border border-amber-300 rounded-md text-amber-900 font-bold hover:bg-amber-50 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-stone-500 uppercase block mb-1">
                    Часы:
                  </span>
                  <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar">
                    {HOURS.map((h) => (
                      <button
                        key={h}
                        type="button"
                        onClick={() => setSelectedHour(h)}
                        className={`flex-none w-8 h-8 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          selectedHour === h
                            ? 'bg-amber-800 text-white shadow-2xs'
                            : 'bg-white text-stone-700 border border-stone-200'
                        }`}
                      >
                        {String(h).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-stone-500 uppercase block mb-1">
                    Минуты:
                  </span>
                  <div className="grid grid-cols-6 gap-1">
                    {MINUTES.map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setSelectedMinute(m)}
                        className={`py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          selectedMinute === m
                            ? 'bg-amber-800 text-white shadow-2xs'
                            : 'bg-white text-stone-700 border border-stone-200'
                        }`}
                      >
                        :{String(m).padStart(2, '0')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* НАПОМИНАНИЯ */}
          <div className="p-3 bg-amber-50/60 border border-amber-200/80 rounded-xl space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                <Bell className="w-4 h-4 text-amber-800" />
                Напоминание
              </span>
              <button
                type="button"
                onClick={() => setHasReminder((prev) => !prev)}
                className={`w-10 h-5 rounded-full transition-colors relative p-0.5 cursor-pointer ${
                  hasReminder ? 'bg-amber-800' : 'bg-stone-300'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    hasReminder ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {hasReminder && (
              <div className="space-y-2.5 pt-1 border-t border-amber-200/60">
                <div>
                  <span className="text-[10px] font-bold text-amber-900 uppercase block mb-1">
                    Когда напомнить:
                  </span>
                  <div className="grid grid-cols-3 gap-1">
                    {REMINDER_OFFSETS.map((off) => (
                      <button
                        key={off.id}
                        type="button"
                        onClick={() => setReminderOffset(off.id)}
                        className={`py-1.5 px-1 rounded-lg text-[11px] font-bold border transition-all text-center cursor-pointer ${
                          reminderOffset === off.id
                            ? 'bg-amber-800 text-white border-amber-800 shadow-2xs'
                            : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                        }`}
                      >
                        {off.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* КАСТОМНЫЙ ТАЙМПИКЕР */}
                {reminderOffset === 'custom' && (
                  <div className="p-2.5 bg-white border border-amber-300 rounded-xl space-y-2">
                    <div>
                      <span className="text-[10px] font-bold text-stone-500 uppercase block mb-1">
                        День отправки:
                      </span>
                      <div className="grid grid-cols-3 gap-1">
                        {[
                          { days: 0, label: 'В день ивента' },
                          { days: 1, label: 'За 1 день' },
                          { days: 2, label: 'За 2 дня' },
                        ].map((d) => (
                          <button
                            key={d.days}
                            type="button"
                            onClick={() => setReminderDayOffset(d.days)}
                            className={`py-1 px-1 rounded-md text-[10px] font-bold border cursor-pointer ${
                              reminderDayOffset === d.days
                                ? 'bg-amber-100 text-amber-900 border-amber-400'
                                : 'bg-stone-50 text-stone-600 border-stone-200'
                            }`}
                          >
                            {d.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold text-amber-900 mb-1">
                        <span>Время отправки:</span>
                        <span>
                          {String(reminderHour).padStart(2, '0')}:
                          {String(reminderMinute).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="flex items-center gap-1 overflow-x-auto pb-1 no-scrollbar mb-1">
                        {HOURS.map((h) => (
                          <button
                            key={h}
                            type="button"
                            onClick={() => setReminderHour(h)}
                            className={`flex-none w-6 h-6 rounded text-[10px] font-bold cursor-pointer ${
                              reminderHour === h
                                ? 'bg-amber-800 text-white'
                                : 'bg-stone-100 text-stone-700'
                            }`}
                          >
                            {String(h).padStart(2, '0')}
                          </button>
                        ))}
                      </div>

                      <div className="grid grid-cols-6 gap-1">
                        {MINUTES.map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setReminderMinute(m)}
                            className={`py-0.5 rounded text-[10px] font-bold cursor-pointer ${
                              reminderMinute === m
                                ? 'bg-amber-800 text-white'
                                : 'bg-stone-100 text-stone-700'
                            }`}
                          >
                            :{String(m).padStart(2, '0')}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-stone-200/80">
            <button
              type="button"
              onClick={onClose}
              className="w-1/2 py-2.5 px-3 text-xs font-semibold text-stone-600 bg-stone-200/70 hover:bg-stone-200 rounded-xl cursor-pointer"
            >
              Отмена
            </button>
            <button
              type="submit"
              className="w-1/2 flex items-center justify-center gap-1.5 py-2.5 px-3 text-xs font-semibold text-white bg-amber-800 hover:bg-amber-900 rounded-xl shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}