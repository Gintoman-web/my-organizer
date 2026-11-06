import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, CalendarDays } from 'lucide-react';
import { storageNotes } from '../lib/storage.js';

export default function NotesView() {
  const navigate = useNavigate();

  // 1. Мгновенная инициализация из локальной памяти с сортировкой по дате обновления
  const [notes] = useState(() => {
    const list = storageNotes.getAll();
    return Array.isArray(list)
      ? [...list].sort(
          (a, b) =>
            new Date(b.updated || b.created || 0) -
            new Date(a.updated || a.created || 0)
        )
      : [];
  });

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      return isNaN(date.getTime())
        ? ''
        : date.toLocaleDateString('ru-RU', {
            day: 'numeric',
            month: 'short',
          });
    } catch {
      return '';
    }
  };

  const safeNotes = Array.isArray(notes) ? notes : [];

  return (
    <div className="space-y-4 relative min-h-[calc(100vh-8.5rem)]">
      {/* Заголовок страницы и счетчик */}
      <div className="flex items-center justify-between pb-2 border-b border-stone-200/60">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center text-amber-800">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-stone-800 leading-tight">
              Блокнот
            </h2>
            <p className="text-xs text-stone-500">
              {safeNotes.length} {safeNotes.length === 1 ? 'заметка' : 'заметок'}
            </p>
          </div>
        </div>
      </div>

      {/* Список заметок без блокирующего лоадера */}
      {safeNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center py-16 px-4 space-y-3">
          <div className="w-14 h-14 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
            <FileText className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <p className="font-semibold text-stone-700 text-sm">
              У вас пока нет заметок
            </p>
            <p className="text-xs text-stone-500 max-w-xs">
              Нажмите на кнопку с плюсом внизу, чтобы быстро записать мысли.
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 pt-1">
          {safeNotes.map((note) => (
            <div
              key={note.id}
              onClick={() => navigate(`/notes/${note.id}`)}
              className="bg-[#FAF8F5] p-4 rounded-xl border border-stone-200/80 shadow-xs active:scale-[0.99] transition-transform duration-100 cursor-pointer flex flex-col justify-between group hover:border-amber-300"
            >
              <div className="space-y-1.5">
                <h3 className="font-bold text-stone-800 text-sm leading-snug group-hover:text-amber-900 transition-colors">
                  {note.title || 'Без названия'}
                </h3>
                <p className="text-xs text-stone-600 line-clamp-3 whitespace-pre-line leading-relaxed">
                  {note.content || 'Пустая заметка'}
                </p>
              </div>

              <div className="flex items-center justify-end gap-1 mt-3 pt-2 border-t border-stone-100 text-[11px] text-stone-400">
                <CalendarDays className="w-3 h-3" />
                <span>{formatDate(note.updated || note.created)}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Плавающая кнопка FAB (+) */}
      <div className="fixed bottom-20 left-0 right-0 max-w-md mx-auto px-4 pointer-events-none z-20">
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => navigate('/notes/new')}
            aria-label="Создать заметку"
            className="pointer-events-auto w-13 h-13 rounded-full bg-amber-700 hover:bg-amber-800 text-white shadow-lg shadow-amber-900/25 flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-600 focus:ring-offset-2"
          >
            <Plus className="w-6 h-6 stroke-3" />
          </button>
        </div>
      </div>
    </div>
  );
}