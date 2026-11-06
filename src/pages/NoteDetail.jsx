import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Save,
  ListPlus,
  Eraser,
  Trash2,
  MoreVertical,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import {
  storageNotes,
  storageLists,
  storageListItems,
} from '../lib/storage.js';

export default function NoteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id || id === 'new';

  // 1. Ленивая инициализация стейта напрямую из storage (0 мс)
  const [title, setTitle] = useState(() => {
    if (isNew) return '';
    const found = storageNotes.getById(id);
    return found?.title || '';
  });

  const [content, setContent] = useState(() => {
    if (isNew) return '';
    const found = storageNotes.getById(id);
    return found?.content || '';
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState({ text: '', isError: false });

  // Мгновенное сохранение заметки
  const handleSave = () => {
    const finalTitle = title.trim() || 'Без названия';

    if (isNew) {
      storageNotes.create({
        title: finalTitle,
        content: content,
      });
    } else {
      storageNotes.update(id, {
        title: finalTitle,
        content: content,
      });
    }

    // Мгновенно возвращаемся к списку заметок
    navigate('/notes');
  };

  // Мгновенная конвертация текста заметки в чек-лист
  const handleExportToList = () => {
    const lines = content
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (lines.length === 0) {
      setToastMessage({ text: 'Заметка пуста! Напишите строки для списка', isError: true });
      setTimeout(() => setToastMessage({ text: '', isError: false }), 2500);
      return;
    }

    // 1. Создаем список локально
    const createdList = storageLists.create({
      title: title.trim() || 'Список из заметки',
      icon: 'ListTodo',
      sort_order: Date.now(),
    });

    // 2. Создаем элементы списка
    lines.forEach((lineText) => {
      storageListItems.create({
        text: lineText,
        is_completed: false,
        list_id: createdList.id,
      });
    });

    // 3. Мгновенный переход к спискам
    navigate('/checklists');
  };

  // Очистка текста заметки с подтверждением
  const handleClearContent = () => {
    setIsMenuOpen(false);
    if (!content.trim()) return;

    if (window.confirm('Точно очистить весь текст?')) {
      setContent('');
      setToastMessage({ text: 'Текст заметки очищен', isError: false });
      setTimeout(() => setToastMessage({ text: '', isError: false }), 2000);
    }
  };

  // Удаление заметки с подтверждением
  const handleDeleteNote = () => {
    setIsMenuOpen(false);

    if (isNew) {
      navigate('/notes');
      return;
    }

    if (window.confirm('Безвозвратно удалить заметку?')) {
      storageNotes.delete(id);
      navigate('/notes');
    }
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-8.5rem)] space-y-3 relative">
      {/* Шапка редактора заметок */}
      <div className="flex items-center justify-between gap-1 pb-2.5 border-b border-stone-200/80 sticky top-0 bg-[#F5F2EB] z-10">
        <button
          type="button"
          onClick={() => navigate('/notes')}
          className="p-1.5 -ml-1 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 active:scale-95 transition-all cursor-pointer shrink-0"
          aria-label="Назад к заметкам"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          {/* Кнопка "В список" */}
          <button
            type="button"
            onClick={handleExportToList}
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-amber-900 bg-amber-100 hover:bg-amber-200/90 active:scale-95 rounded-lg transition-all cursor-pointer shadow-xs shrink-0"
            title="Превратить строки заметки в пункты чек-листа"
          >
            <ListPlus className="w-3.5 h-3.5 text-amber-800" />
            <span>В список</span>
          </button>

          {/* Кнопка "Сохранить" */}
          <button
            type="button"
            onClick={handleSave}
            className="flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-amber-700 hover:bg-amber-800 active:scale-95 rounded-lg shadow-xs transition-all cursor-pointer shrink-0"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Сохранить</span>
          </button>

          {/* Меню действий (...) */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-200/60 active:scale-95 transition-all cursor-pointer"
              aria-label="Дополнительные действия"
            >
              <MoreVertical className="w-5 h-5" />
            </button>

            {/* Оверлей закрытия меню */}
            {isMenuOpen && (
              <div
                className="fixed inset-0 z-20"
                onClick={() => setIsMenuOpen(false)}
              />
            )}

            {/* Выпадающий список опций */}
            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-1.5 w-44 bg-[#FAF8F5] border border-stone-200/90 rounded-xl shadow-lg py-1 z-30 transition-all">
                <button
                  type="button"
                  onClick={handleClearContent}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-stone-700 hover:bg-stone-100 active:bg-stone-200/60 transition-colors text-left cursor-pointer"
                >
                  <Eraser className="w-4 h-4 text-stone-500 shrink-0" />
                  <span>Очистить текст</span>
                </button>

                <div className="my-0.5 border-t border-stone-200/60" />

                <button
                  type="button"
                  onClick={handleDeleteNote}
                  className="w-full flex items-center gap-2 px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 active:bg-rose-100 transition-colors text-left cursor-pointer"
                >
                  <Trash2 className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>Удалить заметку</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Поле заголовка */}
      <input
        type="text"
        placeholder="Заголовок заметки"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full bg-transparent border-0 border-none outline-none focus:outline-none focus:ring-0 p-0 text-lg font-bold text-stone-900 placeholder:text-stone-400/80"
      />

      {/* Поле содержимого */}
      <textarea
        placeholder="Начните писать здесь... Каждая новая строка станет пунктом списка при экспорте."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="flex-1 w-full min-h-[55vh] bg-transparent border-0 border-none outline-none focus:outline-none focus:ring-0 p-0 text-sm leading-relaxed text-stone-800 placeholder:text-stone-400/70 resize-none"
      />

      {/* Всплывающий Toast уведомлений */}
      {toastMessage.text && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 max-w-xs w-full px-4 pointer-events-none transition-all duration-300">
          <div
            className={`px-4 py-2.5 rounded-xl shadow-xl backdrop-blur-xs flex items-center justify-center gap-2 text-xs font-medium border text-center ${
              toastMessage.isError
                ? 'bg-rose-900/95 text-rose-100 border-rose-800'
                : 'bg-stone-900/95 text-stone-100 border-stone-800'
            }`}
          >
            {toastMessage.isError ? (
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span>{toastMessage.text}</span>
          </div>
        </div>
      )}
    </div>
  );
}