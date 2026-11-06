import { useState } from 'react';
import {
  Tag,
  Briefcase,
  Dumbbell,
  BookOpen,
  ShoppingBag,
  Heart,
  Coffee,
  Sparkles,
  Plus,
  Trash2,
  Edit2,
  Eye,
  EyeOff,
  X,
  Check,
} from 'lucide-react';
import { storageCategories, storageEvents } from '../lib/storage.js';
import BackupButton from '../components/BackupButton';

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

// Фиксированная палитра из 10 проверенных Tailwind-цветов
const COLOR_OPTIONS = [
  'bg-amber-600',
  'bg-orange-600',
  'bg-rose-600',
  'bg-pink-600',
  'bg-violet-600',
  'bg-indigo-600',
  'bg-blue-600',
  'bg-teal-600',
  'bg-emerald-600',
  'bg-stone-600',
];

const getCategoriesWithUsage = () => {
  const cats = storageCategories.getAll();
  const events = storageEvents.getAll();

  const usageMap = {};
  events.forEach((ev) => {
    if (!ev.category_id) return;
    usageMap[ev.category_id] = (usageMap[ev.category_id] || 0) + 1;
  });

  return cats
    .filter((c) => c.is_active)
    .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
    .map((c) => ({
      ...c,
      totalEvents: usageMap[c.id] || 0,
    }));
};

export default function CategoriesManager() {
  const [categories, setCategories] = useState(() => getCategoriesWithUsage());
  const [error, setError] = useState('');

  // Форма создания (только фиксированная палитра)
  const [name, setName] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLOR_OPTIONS[0]);
  const [selectedIcon, setSelectedIcon] = useState(ICON_OPTIONS[0].name);

  const [editingCategory, setEditingCategory] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      const createdCat = storageCategories.create({
        name: name.trim(),
        color: selectedColor,
        icon: selectedIcon,
        is_active: true,
        sort_order: categories.length + 1,
      });

      setCategories((prev) => [
        ...prev,
        {
          ...createdCat,
          totalEvents: 0,
        },
      ]);

      setName('');
    } catch {
      setError('Ошибка при сохранении чипса');
    }
  };

  const handleToggleActive = (category) => {
    const updatedStatus = !category.is_active;
    storageCategories.update(category.id, { is_active: updatedStatus });
    setCategories((prev) => prev.filter((c) => c.id !== category.id));
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingCategory || !editingCategory.name.trim()) return;

    try {
      const updated = storageCategories.update(editingCategory.id, {
        name: editingCategory.name.trim(),
        color: editingCategory.color,
        icon: editingCategory.icon,
      });

      if (updated) {
        setCategories((prev) =>
          prev.map((c) =>
            c.id === updated.id
              ? {
                  ...updated,
                  totalEvents: c.totalEvents,
                }
              : c
          )
        );
      }
      setEditingCategory(null);
    } catch {
      setError('Ошибка при обновлении чипса');
    }
  };

  const handleDelete = (id) => {
    storageCategories.delete(id);
    setCategories((prev) => prev.filter((item) => item.id !== id));
  };

  const renderIcon = (iconName, className = 'w-4 h-4') => {
    const item = ICON_OPTIONS.find((i) => i.name === iconName);
    const IconComp = item ? item.icon : Tag;
    return <IconComp className={className} />;
  };

  const getBgStyle = (colorVal) => {
    if (colorVal?.startsWith('#')) {
      return { style: { backgroundColor: colorVal } };
    }
    return { className: colorVal || 'bg-amber-600' };
  };

  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-xl font-bold text-stone-800">Настройки чипсов</h1>
        <p className="text-xs text-stone-600 mt-1">
          Создавайте и управляйте постоянными закрепленными кнопками-чипсами (хранятся локально).
        </p>
      </div>

      {error && (
        <div className="p-3 bg-rose-100/80 border border-rose-300 text-rose-800 text-xs rounded-lg font-medium">
          {error}
        </div>
      )}

      {/* СОЗДАНИЕ ЗАКРЕПЛЕННОГО ЧИПСА */}
      <form
        onSubmit={handleSubmit}
        className="bg-[#FAF8F5] p-4 rounded-xl border border-stone-200/80 shadow-2xs space-y-4"
      >
        <h2 className="text-sm font-bold text-stone-800">Создать постоянный чипс</h2>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">
            Название
          </label>
          <input
            type="text"
            required
            placeholder="Например: Спорт, Работа, Встреча..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-xl focus:outline-hidden text-stone-800 font-bold"
          />
        </div>

        {/* ФИКСИРОВАННЫЙ ВЫБОР ЦВЕТА */}
        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1.5">
            Цвет плашки
          </label>
          <div className="flex flex-wrap gap-2">
            {COLOR_OPTIONS.map((colorClass) => (
              <button
                key={colorClass}
                type="button"
                onClick={() => setSelectedColor(colorClass)}
                className={`w-7 h-7 rounded-full ${colorClass} transition-transform cursor-pointer ${
                  selectedColor === colorClass
                    ? 'ring-2 ring-offset-2 ring-amber-700 scale-110 shadow-xs'
                    : 'opacity-75 hover:opacity-100'
                }`}
              />
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-stone-700 mb-1">
            Иконка
          </label>
          <div className="flex flex-wrap gap-2">
            {ICON_OPTIONS.map(({ name: iconName, icon: IconComp }) => (
              <button
                key={iconName}
                type="button"
                onClick={() => setSelectedIcon(iconName)}
                className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                  selectedIcon === iconName
                    ? 'border-amber-700 bg-amber-100/70 text-amber-900 font-bold'
                    : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-100'
                }`}
              >
                <IconComp className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!name.trim()}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 bg-amber-800 text-white font-semibold text-sm rounded-xl hover:bg-amber-900 disabled:opacity-50 transition-colors shadow-xs cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Добавить закрепленный чипс
        </button>
      </form>

      {/* СПИСОК ЗАКРЕПЛЕННЫХ ЧИПСОВ */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-stone-800">
          Закрепленные чипсы ({categories.length})
        </h2>

        {categories.length === 0 ? (
          <p className="text-xs text-stone-500 text-center py-6">
            Закрепленных чипсов пока нет.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-2">
            {categories.map((cat) => {
              const bgProps = getBgStyle(cat.color);
              return (
                <div
                  key={cat.id}
                  className="flex items-center justify-between p-3 bg-[#FAF8F5] rounded-xl border border-stone-200/80 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      {...bgProps}
                      className={`p-2 rounded-lg text-white shrink-0 ${bgProps.className || ''}`}
                    >
                      {renderIcon(cat.icon)}
                    </span>
                    <div className="min-w-0">
                      <span className="text-sm font-bold text-stone-800 block truncate">
                        {cat.name}
                      </span>
                      <span className="text-[10px] font-medium text-stone-500">
                        {`Событий в календаре: ${cat.totalEvents}`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleActive(cat)}
                      className="p-1.5 text-amber-800 hover:bg-amber-100/60 rounded-lg transition-colors cursor-pointer"
                      title={cat.is_active ? 'Скрыть чипс' : 'Показать чипс'}
                    >
                      {cat.is_active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => setEditingCategory(cat)}
                      className="p-1.5 text-stone-600 hover:text-stone-900 rounded-lg hover:bg-stone-200/60 transition-colors cursor-pointer"
                      title="Редактировать"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(cat.id)}
                      className="p-1.5 text-stone-400 hover:text-rose-700 rounded-lg hover:bg-rose-100/60 transition-colors cursor-pointer"
                      title="Удалить"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* БЭКАП ДАННЫХ */}
      <div className="pt-4 border-t border-stone-200">
        <BackupButton />
      </div>

      {/* МОДАЛКА РЕДАКТИРОВАНИЯ */}
      {editingCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-[#FAF8F5] border border-stone-200 rounded-2xl w-full max-w-md shadow-xl overflow-hidden p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-2">
              <h3 className="text-sm font-bold text-stone-800">
                Редактирование чипса
              </h3>
              <button
                type="button"
                onClick={() => setEditingCategory(null)}
                className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Название
                </label>
                <input
                  type="text"
                  required
                  value={editingCategory.name}
                  onChange={(e) =>
                    setEditingCategory({
                      ...editingCategory,
                      name: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-sm bg-white border border-stone-300 rounded-xl focus:outline-hidden text-stone-800 font-bold"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Цвет
                </label>
                <div className="flex flex-wrap gap-2">
                  {COLOR_OPTIONS.map((colorClass) => (
                    <button
                      key={colorClass}
                      type="button"
                      onClick={() =>
                        setEditingCategory({
                          ...editingCategory,
                          color: colorClass,
                        })
                      }
                      className={`w-7 h-7 rounded-full ${colorClass} transition-transform cursor-pointer ${
                        editingCategory.color === colorClass
                          ? 'ring-2 ring-offset-2 ring-amber-700 scale-110 shadow-xs'
                          : 'opacity-75 hover:opacity-100'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 mb-1">
                  Иконка
                </label>
                <div className="flex flex-wrap gap-2">
                  {ICON_OPTIONS.map(({ name: iconName, icon: IconComp }) => (
                    <button
                      key={iconName}
                      type="button"
                      onClick={() =>
                        setEditingCategory({
                          ...editingCategory,
                          icon: iconName,
                        })
                      }
                      className={`p-2 rounded-xl border transition-colors cursor-pointer ${
                        editingCategory.icon === iconName
                          ? 'border-amber-700 bg-amber-100/70 text-amber-900 font-bold'
                          : 'border-stone-200 bg-white text-stone-600 hover:bg-stone-100'
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setEditingCategory(null)}
                  className="w-1/2 py-2 px-3 text-xs font-semibold text-stone-600 bg-stone-200/70 hover:bg-stone-200 rounded-xl cursor-pointer"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="w-1/2 flex items-center justify-center gap-1.5 py-2 px-3 text-xs font-semibold text-white bg-amber-800 hover:bg-amber-900 rounded-xl shadow-xs cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  Сохранить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}