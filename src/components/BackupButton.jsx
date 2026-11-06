import { useState, useRef } from 'react';
import { Download, Upload, CheckCircle2, FileJson, AlertCircle } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { Filesystem, Directory, Encoding } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import {
  storageCategories,
  storageEvents,
  storageNotes,
  storageLists,
  storageListItems,
} from '../lib/storage.js';

export default function BackupButton() {
  const [isExported, setIsExported] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ text: '', isError: false });
  const fileInputRef = useRef(null);

  // 1. ЭКСПОРТ (Создание и нативное сохранение на телефон)
  const handleExportBackup = async () => {
    try {
      const nowStr = new Date().toISOString();
      const datePart = nowStr.slice(0, 10);
      const fileName = `organizer_backup_${datePart}.json`;

      const backupData = {
        _app: 'SmartOrganizer',
        _version: '1.0',
        _exportedAt: nowStr,
        categories: storageCategories.getAll(),
        events: storageEvents.getAll(),
        notes: storageNotes.getAll(),
        lists: storageLists.getAll(),
        listItems: storageListItems.getAll(),
      };

      const jsonString = JSON.stringify(backupData, null, 2);

      // Если запущено на телефоне в Android APK:
      if (Capacitor.isNativePlatform()) {
        // 1. Записываем файл в системный кэш приложения
        const savedFile = await Filesystem.writeFile({
          path: fileName,
          data: jsonString,
          directory: Directory.Cache,
          encoding: Encoding.UTF8,
        });

        // 2. Открываем системное меню Android: Сохранить в файлы / Загрузки / Telegram
        await Share.share({
          title: 'Резервная копия Органайзера',
          text: `Резервная копия от ${datePart}`,
          url: savedFile.uri,
          dialogTitle: 'Сохранить резервную копию',
        });

        setIsExported(true);
        setTimeout(() => setIsExported(false), 3000);
      } else {
        // Если запущено на компьютере в браузере:
        const blob = new Blob([jsonString], { type: 'application/json' });
        const downloadUrl = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = downloadUrl;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(downloadUrl);

        setIsExported(true);
        setTimeout(() => setIsExported(false), 3000);
      }
    } catch (error) {
      console.error('Ошибка экспорта:', error);
      setStatusMessage({ text: 'Не удалось сохранить файл', isError: true });
      setTimeout(() => setStatusMessage({ text: '', isError: false }), 3500);
    }
  };

  // 2. ИМПОРТ (Всеядное чтение файла)
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const rawContent = event.target?.result;
        if (typeof rawContent !== 'string') throw new Error('Пустой файл');

        const parsed = JSON.parse(rawContent);
        const rawDump = parsed.rawLocalStorageDump || parsed.allLocalStorage || {};

        const categories =
          parsed.categories ||
          parsed.org_categories ||
          parsed.cached_categories ||
          rawDump.org_categories ||
          rawDump.cached_categories;

        const events =
          parsed.events ||
          parsed.org_events ||
          parsed.cached_events ||
          rawDump.org_events ||
          rawDump.cached_events;

        const notes =
          parsed.notes ||
          parsed.org_notes ||
          parsed.cached_notes ||
          rawDump.org_notes ||
          rawDump.cached_notes;

        const lists =
          parsed.lists ||
          parsed.org_lists ||
          parsed.cached_lists ||
          rawDump.org_lists ||
          rawDump.cached_lists;

        const listItems =
          parsed.listItems ||
          parsed.list_items ||
          parsed.org_list_items ||
          parsed.cached_list_items ||
          rawDump.org_list_items ||
          rawDump.cached_list_items;

        if (!categories && !events && !notes && !lists && !listItems) {
          throw new Error('Файл не содержит распознаваемых данных');
        }

        const confirmed = window.confirm(
          `Найдено в файле:\n• Событий: ${events?.length || 0}\n• Заметок: ${notes?.length || 0}\n• Списков: ${lists?.length || 0}\n\nЗаменить текущие данные?`
        );

        if (!confirmed) {
          if (fileInputRef.current) fileInputRef.current.value = '';
          return;
        }

        if (Array.isArray(categories)) storageCategories.saveAll(categories);
        if (Array.isArray(events)) storageEvents.saveAll(events);
        if (Array.isArray(notes)) storageNotes.saveAll(notes);
        if (Array.isArray(lists)) storageLists.saveAll(lists);
        if (Array.isArray(listItems)) storageListItems.saveAll(listItems);

        setStatusMessage({
          text: 'Данные успешно восстановлены! Обновление...',
          isError: false,
        });

        setTimeout(() => {
          window.location.reload();
        }, 1200);
      } catch (err) {
        console.error('Ошибка восстановления:', err);
        setStatusMessage({
          text: 'Ошибка: некорректный или пустой JSON-файл',
          isError: true,
        });
        setTimeout(() => setStatusMessage({ text: '', isError: false }), 4000);
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };

    reader.readAsText(file);
  };

  return (
    <div className="bg-[#FAF8F5] border border-stone-200/80 rounded-2xl p-4 shadow-xs space-y-4">
      <div className="flex items-start gap-3">
        <div className="p-2.5 rounded-xl bg-amber-100/70 text-amber-800 shrink-0">
          <FileJson size={22} />
        </div>
        <div>
          <h3 className="text-stone-800 font-semibold text-base leading-tight">
            Резервное копирование
          </h3>
          <p className="text-stone-500 text-xs mt-1 leading-relaxed">
            Сохраняйте все свои события, заметки и чек-листы в один файл и переносите их на любое устройство.
          </p>
        </div>
      </div>

      {statusMessage.text && (
        <div
          className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-200 ${
            statusMessage.isError
              ? 'bg-rose-100/90 text-rose-800 border border-rose-200'
              : 'bg-emerald-100/90 text-emerald-800 border border-emerald-200'
          }`}
        >
          {statusMessage.isError ? (
            <AlertCircle size={16} className="shrink-0 text-rose-700" />
          ) : (
            <CheckCircle2 size={16} className="shrink-0 text-emerald-700" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="application/json,.json"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={handleExportBackup}
          className={`w-full py-2.5 px-3 rounded-xl font-semibold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer ${
            isExported
              ? 'bg-emerald-700 text-white'
              : 'bg-amber-800 hover:bg-amber-900 text-white shadow-2xs'
          }`}
        >
          {isExported ? (
            <>
              <CheckCircle2 size={16} />
              <span>Копия создана!</span>
            </>
          ) : (
            <>
              <Download size={16} />
              <span>Создать резервную копию</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="w-full py-2.5 px-3 rounded-xl font-semibold text-xs text-stone-700 bg-white hover:bg-stone-100/80 border border-stone-300 flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer shadow-2xs"
        >
          <Upload size={16} className="text-stone-500" />
          <span>Восстановить из копии</span>
        </button>
      </div>
    </div>
  );
}