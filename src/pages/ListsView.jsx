import { useState } from 'react';
import {
  DndContext,
  closestCenter,
  TouchSensor,
  MouseSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  ListTodo,
  ShoppingBag,
  CheckSquare,
  Briefcase,
  Sparkles,
  BookOpen,
  Coffee,
  Heart,
  Plus,
  Trash2,
  Copy,
  ChevronDown,
  ChevronUp,
  Check,
  Eraser,
  X,
  GripVertical,
  ClipboardList,
  Edit2,
} from 'lucide-react';
import { storageLists, storageListItems } from '../lib/storage.js';

const ICON_OPTIONS = [
  { name: 'ListTodo', icon: ListTodo },
  { name: 'ShoppingBag', icon: ShoppingBag },
  { name: 'CheckSquare', icon: CheckSquare },
  { name: 'Briefcase', icon: Briefcase },
  { name: 'Sparkles', icon: Sparkles },
  { name: 'BookOpen', icon: BookOpen },
  { name: 'Coffee', icon: Coffee },
  { name: 'Heart', icon: Heart },
];

const renderIcon = (iconName, className = 'w-4 h-4') => {
  const item = ICON_OPTIONS.find((i) => i.name === iconName);
  const IconComp = item ? item.icon : ListTodo;
  return <IconComp className={className} />;
};

// ПУНКТ СПИСКА (Drag-and-Drop + Разворачивание тапом + Редактирование по карандашу)
function SortableItem({
  item,
  onToggleItem,
  onUpdateText,
  onDeleteItem,
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const [isEditing, setIsEditing] = useState(false);
  const [textVal, setTextVal] = useState(item.text);
  const [isExpanded, setIsExpanded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleBlur = () => {
    setIsEditing(false);
    if (textVal.trim() && textVal.trim() !== item.text) {
      onUpdateText(item.id, textVal.trim());
    } else {
      setTextVal(item.text);
    }
  };

  const handleCopySingle = async () => {
    try {
      await navigator.clipboard.writeText(item.text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch (error) {
      console.error('Не удалось скопировать текст:', error);
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-start justify-between p-2.5 rounded-xl border transition-all ${
        isDragging
          ? 'opacity-50 border-amber-500 bg-amber-50 shadow-md z-30'
          : item.is_completed
          ? 'bg-stone-100/60 border-stone-200/60'
          : 'bg-white border-stone-200 shadow-2xs'
      }`}
    >
      <div className="flex items-start gap-2 flex-1 min-w-0 pt-0.5">
        {/* Ручка перетаскивания пункта */}
        <div
          {...attributes}
          {...listeners}
          className="touch-none cursor-grab active:cursor-grabbing p-1 -ml-1 text-stone-300 hover:text-stone-600 shrink-0"
          title="Потяните для изменения порядка пункта"
        >
          <GripVertical className="w-4 h-4" />
        </div>

        {/* Чекбокс */}
        <button
          type="button"
          onClick={() => onToggleItem(item)}
          className="p-0.5 rounded-md hover:bg-stone-100 transition-colors shrink-0 cursor-pointer"
        >
          <div
            className={`w-4 h-4 rounded-md border flex items-center justify-center transition-colors ${
              item.is_completed
                ? 'bg-amber-800 border-amber-800 text-white'
                : 'border-stone-300 bg-white hover:border-amber-700'
            }`}
          >
            {item.is_completed && <Check className="w-3 h-3 stroke-3" />}
          </div>
        </button>

        {/* Текст пункта (тап разворачивает/сворачивает, если не в режиме редактирования) */}
        <div className="flex-1 min-w-0 mx-1">
          {isEditing ? (
            <input
              type="text"
              autoFocus
              value={textVal}
              onChange={(e) => setTextVal(e.target.value)}
              onBlur={handleBlur}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleBlur();
                if (e.key === 'Escape') {
                  setTextVal(item.text);
                  setIsEditing(false);
                }
              }}
              className="w-full text-xs font-medium bg-amber-50/90 px-2 py-1 border border-amber-400 rounded-lg outline-none text-stone-800 shadow-2xs"
            />
          ) : (
            <span
              onClick={() => setIsExpanded((prev) => !prev)}
              className={`text-xs font-medium block leading-relaxed cursor-pointer select-none ${
                isExpanded ? 'wrap-break-word whitespace-pre-wrap' : 'truncate'
              } ${
                item.is_completed
                  ? 'line-through text-stone-400'
                  : 'text-stone-800 hover:text-amber-900'
              }`}
              title="Тапните, чтобы развернуть/свернуть текст"
            >
              {item.text}
            </span>
          )}
        </div>
      </div>

      {/* Кнопки действий: Карандаш, Копировать, Удалить */}
      <div className="flex items-center gap-0.5 -mr-1 shrink-0 pt-0.5">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="p-1 text-stone-400 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
          title="Редактировать пункт"
        >
          <Edit2 className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={handleCopySingle}
          className="p-1 text-stone-400 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
          title="Скопировать этот пункт"
        >
          {copied ? (
            <Check className="w-3.5 h-3.5 text-emerald-600 stroke-2" />
          ) : (
            <Copy className="w-3.5 h-3.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => onDeleteItem(item.id)}
          className="p-1 text-stone-300 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
          title="Удалить пункт"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export default function ListsView() {
  const [lists, setLists] = useState(() => storageLists.getAll());
  const [items, setItems] = useState(() => storageListItems.getAll());

  const [expandedListId, setExpandedListId] = useState(null);
  const [isCreatingList, setIsCreatingList] = useState(false);
  const [newListTitle, setNewListTitle] = useState('');
  const [newListIcon, setNewListIcon] = useState('ListTodo');
  const [newItemTextMap, setNewItemTextMap] = useState({});
  const [copiedListId, setCopiedListId] = useState(null);

  // Сенсоры dnd-kit для мобилок
  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: { distance: 5 },
    }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 5 },
    })
  );

  // Перетаскивание пунктов внутри конкретного списка
  const handleItemDragEnd = (event, listId) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const currentListItems = items.filter((i) => i.list_id === listId);
    const oldIndex = currentListItems.findIndex((i) => i.id === active.id);
    const newIndex = currentListItems.findIndex((i) => i.id === over.id);

    const reorderedListItems = arrayMove(currentListItems, oldIndex, newIndex);
    const otherItems = items.filter((i) => i.list_id !== listId);

    const fullNewItems = [...otherItems, ...reorderedListItems];
    setItems(fullNewItems);
    storageListItems.saveAll(fullNewItems);
  };

  // Удаление списка с предупреждением
  const handleDeleteList = (list, e) => {
    e.stopPropagation();

    const confirmed = window.confirm(
      `Вы уверены, что хотите удалить список «${list.title}» и все его пункты?`
    );
    if (!confirmed) return;

    storageLists.delete(list.id);
    setLists((prev) => prev.filter((l) => l.id !== list.id));
    setItems((prev) => prev.filter((i) => i.list_id !== list.id));

    if (expandedListId === list.id) {
      setExpandedListId(null);
    }
  };

  // Копирование всего списка разом
  const handleCopyEntireList = async (list, e) => {
    e.stopPropagation();

    const listItems = items.filter((i) => i.list_id === list.id);
    if (listItems.length === 0) {
      alert('Список пуст — нечего копировать.');
      return;
    }

    const textToCopy =
      `📋 ${list.title}:\n` +
      listItems
        .map((i) => `${i.is_completed ? '☑' : '☐'} ${i.text}`)
        .join('\n');

    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopiedListId(list.id);
      setTimeout(() => setCopiedListId(null), 2000);
    } catch {
      alert('Не удалось скопировать в буфер обмена.');
    }
  };

  const handleCreateList = (e) => {
    e.preventDefault();
    if (!newListTitle.trim()) return;

    const created = storageLists.create({
      title: newListTitle.trim(),
      icon: newListIcon,
      sort_order: lists.length + 1,
    });

    setLists((prev) => [...prev, created]);
    setNewListTitle('');
    setIsCreatingList(false);
  };

  const handleAddItem = (listId) => {
    const text = newItemTextMap[listId]?.trim();
    if (!text) return;

    const created = storageListItems.create({
      text,
      is_completed: false,
      list_id: listId,
    });

    setItems((prev) => [...prev, created]);
    setNewItemTextMap((prev) => ({ ...prev, [listId]: '' }));
  };

  const handleToggleItem = (item) => {
    const nextStatus = !item.is_completed;
    storageListItems.update(item.id, { is_completed: nextStatus });
    setItems((prev) =>
      prev.map((i) => (i.id === item.id ? { ...i, is_completed: nextStatus } : i))
    );
  };

  const handleUpdateItemText = (itemId, newText) => {
    storageListItems.update(itemId, { text: newText });
    setItems((prev) =>
      prev.map((i) => (i.id === itemId ? { ...i, text: newText } : i))
    );
  };

  const handleDeleteItem = (itemId) => {
    storageListItems.delete(itemId);
    setItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const handleClearCompleted = (listId) => {
    const remaining = items.filter(
      (i) => !(i.list_id === listId && i.is_completed)
    );
    storageListItems.saveAll(remaining);
    setItems(remaining);
  };

  return (
    <div className="space-y-4 pb-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-stone-800">Чек-листы и Списки</h1>
          <p className="text-xs text-stone-600 mt-0.5">
            Управляйте задачами, меняйте порядок пунктов и копируйте списки.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreatingList((prev) => !prev)}
          className="px-3 py-1.5 bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold rounded-xl shadow-2xs transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
        >
          {isCreatingList ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
          <span>{isCreatingList ? 'Отмена' : 'Новый список'}</span>
        </button>
      </div>

      {isCreatingList && (
        <form
          onSubmit={handleCreateList}
          className="bg-[#FAF8F5] p-4 rounded-xl border border-stone-200/80 shadow-2xs space-y-3"
        >
          <h2 className="text-xs font-bold text-stone-800 uppercase tracking-wider">
            Создать список
          </h2>

          <input
            type="text"
            required
            placeholder="Название списка..."
            value={newListTitle}
            onChange={(e) => setNewListTitle(e.target.value)}
            className="w-full px-3 py-2 text-xs bg-white border border-stone-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500/50 text-stone-800 font-bold"
          />

          <div>
            <label className="block text-[11px] font-semibold text-stone-600 mb-1">
              Иконка списка
            </label>
            <div className="flex flex-wrap gap-1.5">
              {ICON_OPTIONS.map(({ name: iconName, icon: IconComp }) => (
                <button
                  key={iconName}
                  type="button"
                  onClick={() => setNewListIcon(iconName)}
                  className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                    newListIcon === iconName
                      ? 'border-amber-700 bg-amber-100/80 text-amber-900 font-bold'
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
            className="w-full py-2 bg-amber-800 hover:bg-amber-900 text-white font-semibold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1 cursor-pointer"
          >
            Сохранить список
          </button>
        </form>
      )}

      {lists.length === 0 ? (
        <div className="bg-[#FAF8F5] border border-stone-200/80 rounded-xl p-8 text-center space-y-2">
          <ListTodo className="w-8 h-8 text-stone-300 mx-auto" />
          <p className="text-xs font-semibold text-stone-500">
            У вас пока нет списков. Нажмите «Новый список» выше!
          </p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {lists.map((list) => {
            const isExpanded = expandedListId === list.id;
            const listItems = items.filter((i) => i.list_id === list.id);
            const completedCount = listItems.filter((i) => i.is_completed).length;

            return (
              <div
                key={list.id}
                className="bg-[#FAF8F5] rounded-xl border border-stone-200/80 shadow-2xs hover:border-stone-300 transition-all select-none"
              >
                {/* Шапка списка */}
                <div
                  onClick={() =>
                    setExpandedListId(isExpanded ? null : list.id)
                  }
                  className="p-3 flex items-center justify-between cursor-pointer hover:bg-stone-100/40 transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="p-2 rounded-lg bg-amber-800 text-white shrink-0 shadow-2xs">
                      {renderIcon(list.icon)}
                    </span>

                    <div className="min-w-0">
                      <h2 className="text-sm font-bold text-stone-800 truncate">
                        {list.title}
                      </h2>
                      <span className="text-[11px] font-medium text-stone-500">
                        {listItems.length === 0
                          ? 'Пусто'
                          : `${completedCount} из ${listItems.length} выполнено`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {/* Копирование всего списка */}
                    <button
                      type="button"
                      onClick={(e) => handleCopyEntireList(list, e)}
                      className="p-1.5 text-stone-400 hover:text-amber-800 hover:bg-amber-50 rounded-lg transition-colors cursor-pointer"
                      title="Скопировать весь список в буфер"
                    >
                      {copiedListId === list.id ? (
                        <Check className="w-4 h-4 text-emerald-600 stroke-2" />
                      ) : (
                        <ClipboardList className="w-4 h-4" />
                      )}
                    </button>

                    {/* Удаление списка (с подтверждением) */}
                    <button
                      type="button"
                      onClick={(e) => handleDeleteList(list, e)}
                      className="p-1.5 text-stone-400 hover:text-rose-700 rounded-lg hover:bg-rose-100/60 transition-colors cursor-pointer"
                      title="Удалить список"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <div className="p-1 text-stone-400">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </div>
                  </div>
                </div>

                {/* Развернутые пункты */}
                {isExpanded && (
                  <div className="p-3.5 pt-0 border-t border-stone-200/60 space-y-3 mt-1">
                    <div className="flex gap-1.5 pt-2">
                      <input
                        type="text"
                        placeholder="Добавить пункт..."
                        value={newItemTextMap[list.id] || ''}
                        onChange={(e) =>
                          setNewItemTextMap({
                            ...newItemTextMap,
                            [list.id]: e.target.value,
                          })
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAddItem(list.id);
                        }}
                        className="flex-1 px-3 py-1.5 text-xs bg-white border border-stone-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-amber-500/50 text-stone-800 font-medium"
                      />
                      <button
                        type="button"
                        onClick={() => handleAddItem(list.id)}
                        disabled={!newItemTextMap[list.id]?.trim()}
                        className="px-3 py-1.5 bg-amber-800 hover:bg-amber-900 text-white font-semibold text-xs rounded-xl shadow-2xs disabled:opacity-50 transition-colors shrink-0 cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {listItems.length === 0 ? (
                      <p className="text-xs text-stone-400 italic py-2 text-center">
                        Нет пунктов.
                      </p>
                    ) : (
                      <DndContext
                        sensors={sensors}
                        collisionDetection={closestCenter}
                        onDragEnd={(e) => handleItemDragEnd(e, list.id)}
                      >
                        <SortableContext
                          items={listItems.map((i) => i.id)}
                          strategy={verticalListSortingStrategy}
                        >
                          <div className="space-y-1.5">
                            {listItems.map((item) => (
                              <SortableItem
                                key={item.id}
                                item={item}
                                onToggleItem={handleToggleItem}
                                onUpdateText={handleUpdateItemText}
                                onDeleteItem={handleDeleteItem}
                              />
                            ))}
                          </div>
                        </SortableContext>
                      </DndContext>
                    )}

                    {completedCount > 0 && (
                      <div className="pt-1 flex justify-end">
                        <button
                          type="button"
                          onClick={() => handleClearCompleted(list.id)}
                          className="text-[11px] font-semibold text-stone-500 hover:text-stone-800 flex items-center gap-1 bg-stone-200/60 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                        >
                          <Eraser className="w-3.5 h-3.5" />
                          Очистить выполненные ({completedCount})
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}