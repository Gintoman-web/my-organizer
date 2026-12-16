This file is a merged representation of a subset of the codebase, containing specifically included files, combined into a single document by Repomix.

# File Summary

## Purpose
This file contains a packed representation of a subset of the repository's contents that is considered the most important context.
It is designed to be easily consumable by AI systems for analysis, code review,
or other automated processes.

## File Format
The content is organized as follows:
1. This summary section
2. Repository information
3. Directory structure
4. Repository files (if enabled)
5. Multiple file entries, each consisting of:
  a. A header with the file path (## File: path/to/file)
  b. The full contents of the file in a code block

## Usage Guidelines
- This file should be treated as read-only. Any changes should be made to the
  original repository files, not this packed version.
- When processing this file, use the file path to distinguish
  between different files in the repository.
- Be aware that this file may contain sensitive information. Handle it with
  the same level of security as you would the original repository.

## Notes
- Some files may have been excluded based on .gitignore rules and Repomix's configuration
- Binary files are not included in this packed representation. Please refer to the Repository Structure section for a complete list of file paths, including binary files
- Only files matching these patterns are included: src/**, package.json, .gitignore, capacitor.config.*
- Files matching patterns in .gitignore are excluded
- Files matching default ignore patterns are excluded
- Files are sorted by Git change count (files with more changes are at the bottom)

# Directory Structure
```
src/
  assets/
    hero.png
    react.svg
    vite.svg
  components/
    BackupButton.jsx
    EventModal.jsx
    Layout.jsx
  lib/
    storage.js
  pages/
    AgendaList.jsx
    CalendarView.jsx
    CategoriesManager.jsx
    ListsView.jsx
    NoteDetail.jsx
    NotesView.jsx
  App.css
  App.jsx
  index.css
  main.jsx
.gitignore
capacitor.config.json
package.json
```

# Files

## File: src/assets/react.svg
```xml
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" aria-hidden="true" role="img" class="iconify iconify--logos" width="35.93" height="32" preserveAspectRatio="xMidYMid meet" viewBox="0 0 256 228"><path fill="#00D8FF" d="M210.483 73.824a171.49 171.49 0 0 0-8.24-2.597c.465-1.9.893-3.777 1.273-5.621c6.238-30.281 2.16-54.676-11.769-62.708c-13.355-7.7-35.196.329-57.254 19.526a171.23 171.23 0 0 0-6.375 5.848a155.866 155.866 0 0 0-4.241-3.917C100.759 3.829 77.587-4.822 63.673 3.233C50.33 10.957 46.379 33.89 51.995 62.588a170.974 170.974 0 0 0 1.892 8.48c-3.28.932-6.445 1.924-9.474 2.98C17.309 83.498 0 98.307 0 113.668c0 15.865 18.582 31.778 46.812 41.427a145.52 145.52 0 0 0 6.921 2.165a167.467 167.467 0 0 0-2.01 9.138c-5.354 28.2-1.173 50.591 12.134 58.266c13.744 7.926 36.812-.22 59.273-19.855a145.567 145.567 0 0 0 5.342-4.923a168.064 168.064 0 0 0 6.92 6.314c21.758 18.722 43.246 26.282 56.54 18.586c13.731-7.949 18.194-32.003 12.4-61.268a145.016 145.016 0 0 0-1.535-6.842c1.62-.48 3.21-.974 4.76-1.488c29.348-9.723 48.443-25.443 48.443-41.52c0-15.417-17.868-30.326-45.517-39.844Zm-6.365 70.984c-1.4.463-2.836.91-4.3 1.345c-3.24-10.257-7.612-21.163-12.963-32.432c5.106-11 9.31-21.767 12.459-31.957c2.619.758 5.16 1.557 7.61 2.4c23.69 8.156 38.14 20.213 38.14 29.504c0 9.896-15.606 22.743-40.946 31.14Zm-10.514 20.834c2.562 12.94 2.927 24.64 1.23 33.787c-1.524 8.219-4.59 13.698-8.382 15.893c-8.067 4.67-25.32-1.4-43.927-17.412a156.726 156.726 0 0 1-6.437-5.87c7.214-7.889 14.423-17.06 21.459-27.246c12.376-1.098 24.068-2.894 34.671-5.345a134.17 134.17 0 0 1 1.386 6.193ZM87.276 214.515c-7.882 2.783-14.16 2.863-17.955.675c-8.075-4.657-11.432-22.636-6.853-46.752a156.923 156.923 0 0 1 1.869-8.499c10.486 2.32 22.093 3.988 34.498 4.994c7.084 9.967 14.501 19.128 21.976 27.15a134.668 134.668 0 0 1-4.877 4.492c-9.933 8.682-19.886 14.842-28.658 17.94ZM50.35 144.747c-12.483-4.267-22.792-9.812-29.858-15.863c-6.35-5.437-9.555-10.836-9.555-15.216c0-9.322 13.897-21.212 37.076-29.293c2.813-.98 5.757-1.905 8.812-2.773c3.204 10.42 7.406 21.315 12.477 32.332c-5.137 11.18-9.399 22.249-12.634 32.792a134.718 134.718 0 0 1-6.318-1.979Zm12.378-84.26c-4.811-24.587-1.616-43.134 6.425-47.789c8.564-4.958 27.502 2.111 47.463 19.835a144.318 144.318 0 0 1 3.841 3.545c-7.438 7.987-14.787 17.08-21.808 26.988c-12.04 1.116-23.565 2.908-34.161 5.309a160.342 160.342 0 0 1-1.76-7.887Zm110.427 27.268a347.8 347.8 0 0 0-7.785-12.803c8.168 1.033 15.994 2.404 23.343 4.08c-2.206 7.072-4.956 14.465-8.193 22.045a381.151 381.151 0 0 0-7.365-13.322Zm-45.032-43.861c5.044 5.465 10.096 11.566 15.065 18.186a322.04 322.04 0 0 0-30.257-.006c4.974-6.559 10.069-12.652 15.192-18.18ZM82.802 87.83a323.167 323.167 0 0 0-7.227 13.238c-3.184-7.553-5.909-14.98-8.134-22.152c7.304-1.634 15.093-2.97 23.209-3.984a321.524 321.524 0 0 0-7.848 12.897Zm8.081 65.352c-8.385-.936-16.291-2.203-23.593-3.793c2.26-7.3 5.045-14.885 8.298-22.6a321.187 321.187 0 0 0 7.257 13.246c2.594 4.48 5.28 8.868 8.038 13.147Zm37.542 31.03c-5.184-5.592-10.354-11.779-15.403-18.433c4.902.192 9.899.29 14.978.29c5.218 0 10.376-.117 15.453-.343c-4.985 6.774-10.018 12.97-15.028 18.486Zm52.198-57.817c3.422 7.8 6.306 15.345 8.596 22.52c-7.422 1.694-15.436 3.058-23.88 4.071a382.417 382.417 0 0 0 7.859-13.026a347.403 347.403 0 0 0 7.425-13.565Zm-16.898 8.101a358.557 358.557 0 0 1-12.281 19.815a329.4 329.4 0 0 1-23.444.823c-7.967 0-15.716-.248-23.178-.732a310.202 310.202 0 0 1-12.513-19.846h.001a307.41 307.41 0 0 1-10.923-20.627a310.278 310.278 0 0 1 10.89-20.637l-.001.001a307.318 307.318 0 0 1 12.413-19.761c7.613-.576 15.42-.876 23.31-.876H128c7.926 0 15.743.303 23.354.883a329.357 329.357 0 0 1 12.335 19.695a358.489 358.489 0 0 1 11.036 20.54a329.472 329.472 0 0 1-11 20.722Zm22.56-122.124c8.572 4.944 11.906 24.881 6.52 51.026c-.344 1.668-.73 3.367-1.15 5.09c-10.622-2.452-22.155-4.275-34.23-5.408c-7.034-10.017-14.323-19.124-21.64-27.008a160.789 160.789 0 0 1 5.888-5.4c18.9-16.447 36.564-22.941 44.612-18.3ZM128 90.808c12.625 0 22.86 10.235 22.86 22.86s-10.235 22.86-22.86 22.86s-22.86-10.235-22.86-22.86s10.235-22.86 22.86-22.86Z"></path></svg>
```

## File: src/assets/vite.svg
```xml
<svg xmlns="http://www.w3.org/2000/svg" width="77" height="47" fill="none" aria-labelledby="vite-logo-title" viewBox="0 0 77 47"><title id="vite-logo-title">Vite</title><style>.parenthesis{fill:#000}@media (prefers-color-scheme:dark){.parenthesis{fill:#fff}}</style><path fill="#9135ff" d="M40.151 45.71c-.663.844-2.02.374-2.02-.699V34.708a2.26 2.26 0 0 0-2.262-2.262H24.493c-.92 0-1.457-1.04-.92-1.788l7.479-10.471c1.07-1.498 0-3.578-1.842-3.578H15.443c-.92 0-1.456-1.04-.92-1.788l9.696-13.576c.213-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.472c-1.07 1.497 0 3.578 1.842 3.578h11.376c.944 0 1.474 1.087.89 1.83L40.153 45.712z"/><mask id="a" width="48" height="47" x="14" y="0" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#000" d="M40.047 45.71c-.663.843-2.02.374-2.02-.699V34.708a2.26 2.26 0 0 0-2.262-2.262H24.389c-.92 0-1.457-1.04-.92-1.788l7.479-10.472c1.07-1.497 0-3.578-1.842-3.578H15.34c-.92 0-1.456-1.04-.92-1.788l9.696-13.575c.213-.297.556-.474.92-.474H53.93c.92 0 1.456 1.04.92 1.788L47.37 13.03c-1.07 1.498 0 3.578 1.842 3.578h11.376c.944 0 1.474 1.088.89 1.831L40.049 45.712z"/></mask><g mask="url(#a)"><g filter="url(#b)"><ellipse cx="5.508" cy="14.704" fill="#eee6ff" rx="5.508" ry="14.704" transform="rotate(269.814 20.96 11.29)scale(-1 1)"/></g><g filter="url(#c)"><ellipse cx="10.399" cy="29.851" fill="#eee6ff" rx="10.399" ry="29.851" transform="rotate(89.814 -16.902 -8.275)scale(1 -1)"/></g><g filter="url(#d)"><ellipse cx="5.508" cy="30.487" fill="#8900ff" rx="5.508" ry="30.487" transform="rotate(89.814 -19.197 -7.127)scale(1 -1)"/></g><g filter="url(#e)"><ellipse cx="5.508" cy="30.599" fill="#8900ff" rx="5.508" ry="30.599" transform="rotate(89.814 -25.928 4.177)scale(1 -1)"/></g><g filter="url(#f)"><ellipse cx="5.508" cy="30.599" fill="#8900ff" rx="5.508" ry="30.599" transform="rotate(89.814 -25.738 5.52)scale(1 -1)"/></g><g filter="url(#g)"><ellipse cx="14.072" cy="22.078" fill="#eee6ff" rx="14.072" ry="22.078" transform="rotate(93.35 31.245 55.578)scale(-1 1)"/></g><g filter="url(#h)"><ellipse cx="3.47" cy="21.501" fill="#8900ff" rx="3.47" ry="21.501" transform="rotate(89.009 35.419 55.202)scale(-1 1)"/></g><g filter="url(#i)"><ellipse cx="3.47" cy="21.501" fill="#8900ff" rx="3.47" ry="21.501" transform="rotate(89.009 35.419 55.202)scale(-1 1)"/></g><g filter="url(#j)"><ellipse cx="14.592" cy="9.743" fill="#8900ff" rx="4.407" ry="29.108" transform="rotate(39.51 14.592 9.743)"/></g><g filter="url(#k)"><ellipse cx="61.728" cy="-5.321" fill="#8900ff" rx="4.407" ry="29.108" transform="rotate(37.892 61.728 -5.32)"/></g><g filter="url(#l)"><ellipse cx="55.618" cy="7.104" fill="#00c2ff" rx="5.971" ry="9.665" transform="rotate(37.892 55.618 7.104)"/></g><g filter="url(#m)"><ellipse cx="12.326" cy="39.103" fill="#8900ff" rx="4.407" ry="29.108" transform="rotate(37.892 12.326 39.103)"/></g><g filter="url(#n)"><ellipse cx="12.326" cy="39.103" fill="#8900ff" rx="4.407" ry="29.108" transform="rotate(37.892 12.326 39.103)"/></g><g filter="url(#o)"><ellipse cx="49.857" cy="30.678" fill="#8900ff" rx="4.407" ry="29.108" transform="rotate(37.892 49.857 30.678)"/></g><g filter="url(#p)"><ellipse cx="52.623" cy="33.171" fill="#00c2ff" rx="5.971" ry="15.297" transform="rotate(37.892 52.623 33.17)"/></g></g><path d="M6.919 0c-9.198 13.166-9.252 33.575 0 46.789h6.215c-9.25-13.214-9.196-33.623 0-46.789zm62.424 0h-6.215c9.198 13.166 9.252 33.575 0 46.789h6.215c9.25-13.214 9.196-33.623 0-46.789" class="parenthesis"/><defs><filter id="b" width="60.045" height="41.654" x="-5.564" y="16.92" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="7.659"/></filter><filter id="c" width="90.34" height="51.437" x="-40.407" y="-6.762" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="7.659"/></filter><filter id="d" width="79.355" height="29.4" x="-35.435" y="2.801" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="e" width="79.579" height="29.4" x="-30.84" y="20.8" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="f" width="79.579" height="29.4" x="-29.307" y="21.949" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="g" width="74.749" height="58.852" x="29.961" y="-17.13" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="7.659"/></filter><filter id="h" width="61.377" height="25.362" x="37.754" y="3.055" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="i" width="61.377" height="25.362" x="37.754" y="3.055" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="j" width="56.045" height="63.649" x="-13.43" y="-22.082" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="k" width="54.814" height="64.646" x="34.321" y="-37.644" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="l" width="33.541" height="35.313" x="38.847" y="-10.552" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="m" width="54.814" height="64.646" x="-15.081" y="6.78" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="n" width="54.814" height="64.646" x="-15.081" y="6.78" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="o" width="54.814" height="64.646" x="22.45" y="-1.645" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter><filter id="p" width="39.409" height="43.623" x="32.919" y="11.36" color-interpolation-filters="sRGB" filterUnits="userSpaceOnUse"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feGaussianBlur result="effect1_foregroundBlur_2002_17286" stdDeviation="4.596"/></filter></defs></svg>
```

## File: src/components/BackupButton.jsx
```javascript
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
```

## File: src/components/EventModal.jsx
```javascript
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
```

## File: src/components/Layout.jsx
```javascript
import { useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import {
  Calendar,
  List,
  FileText,
  ListTodo,
  Settings,
} from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';

export default function Layout() {
  const navItems = [
    { to: '/', label: 'Календарь', icon: Calendar },
    { to: '/list', label: 'События', icon: List },
    { to: '/notes', label: 'Заметки', icon: FileText },
    { to: '/checklists', label: 'Списки', icon: ListTodo },
    { to: '/settings', label: 'Настройки', icon: Settings },
  ];

  // 1. Настройка системных разрешений и каналов будильника
  const initNotificationPermissions = async () => {
    if (Capacitor.isNativePlatform()) {
      // Запрос разрешения на показ уведомлений (Android 13+)
      const status = await LocalNotifications.checkPermissions();
      if (status.display !== 'granted') {
        await LocalNotifications.requestPermissions();
      }

      // Создаем системный канал высокой важности (IMPORTANCE_HIGH = 5)
      // Без него Android считает уведомление фоновым и не выводит на экран блокировки
      await LocalNotifications.createChannel({
        id: 'organizer-reminders',
        name: 'Напоминания органайзера',
        description: 'Важные напоминания о событиях',
        importance: 5,
        visibility: 1,
        vibration: true,
      });

      // Проверка системного разрешения на точные будильники (Android 12-14+)
      try {
        const exactStatus = await LocalNotifications.checkExactNotificationSetting();
        if (exactStatus.exact_alarm === 'denied') {
          // Если система заблокировала точные будильники, открываем системное окно для переключения
          await LocalNotifications.changeExactNotificationSetting();
        }
      } catch {
        // На старых версиях Android метод отсутствует
      }
    }
  };

  useEffect(() => {
    let ignore = false;

    initNotificationPermissions()
      .then(() => {
        if (!ignore) {
          // Инициализация завершена
        }
      })
      .catch(() => {});

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#F5F2EB] text-stone-800 max-w-md mx-auto shadow-2xl relative border-x border-stone-200/80">
      <header className="sticky top-0 z-20 flex items-center justify-between bg-[#FAF8F5] px-4 py-3.5 border-b border-stone-200/80 shadow-xs">
        <h1 className="text-base font-bold text-stone-800 tracking-tight">
          Органайзер
        </h1>
      </header>

      <main className="flex-1 pb-20 p-4">
        <Outlet />
      </main>

      <nav className="fixed bottom-0 left-0 right-0 z-20 bg-[#FAF8F5] border-t border-stone-200/80 max-w-md mx-auto">
        <div className="flex justify-around items-center h-16 px-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center w-full h-full text-[10px] sm:text-[11px] transition-colors ${
                    isActive
                      ? 'text-amber-800 font-bold'
                      : 'text-stone-500 hover:text-stone-700 font-medium'
                  }`
                }
              >
                <Icon className="w-5 h-5 mb-0.5" />
                <span className="truncate">{item.label}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
```

## File: src/lib/storage.js
```javascript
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
```

## File: src/pages/AgendaList.jsx
```javascript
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
```

## File: src/pages/CalendarView.jsx
```javascript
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
```

## File: src/pages/CategoriesManager.jsx
```javascript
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
```

## File: src/pages/ListsView.jsx
```javascript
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
```

## File: src/pages/NoteDetail.jsx
```javascript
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
```

## File: src/pages/NotesView.jsx
```javascript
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
```

## File: src/App.css
```css
.counter {
  font-size: 16px;
  padding: 5px 10px;
  border-radius: 5px;
  color: var(--accent);
  background: var(--accent-bg);
  border: 2px solid transparent;
  transition: border-color 0.3s;
  margin-bottom: 24px;

  &:hover {
    border-color: var(--accent-border);
  }
  &:focus-visible {
    outline: 2px solid var(--accent);
    outline-offset: 2px;
  }
}

.hero {
  position: relative;

  .base,
  .framework,
  .vite {
    inset-inline: 0;
    margin: 0 auto;
  }

  .base {
    width: 170px;
    position: relative;
    z-index: 0;
  }

  .framework,
  .vite {
    position: absolute;
  }

  .framework {
    z-index: 1;
    top: 34px;
    height: 28px;
    transform: perspective(2000px) rotateZ(300deg) rotateX(44deg) rotateY(39deg)
      scale(1.4);
  }

  .vite {
    z-index: 0;
    top: 107px;
    height: 26px;
    width: auto;
    transform: perspective(2000px) rotateZ(300deg) rotateX(40deg) rotateY(39deg)
      scale(0.8);
  }
}

#center {
  display: flex;
  flex-direction: column;
  gap: 25px;
  place-content: center;
  place-items: center;
  flex-grow: 1;

  @media (max-width: 1024px) {
    padding: 32px 20px 24px;
    gap: 18px;
  }
}

#next-steps {
  display: flex;
  border-top: 1px solid var(--border);
  text-align: left;

  & > div {
    flex: 1 1 0;
    padding: 32px;
    @media (max-width: 1024px) {
      padding: 24px 20px;
    }
  }

  .icon {
    margin-bottom: 16px;
    width: 22px;
    height: 22px;
  }

  @media (max-width: 1024px) {
    flex-direction: column;
    text-align: center;
  }
}

#docs {
  border-right: 1px solid var(--border);

  @media (max-width: 1024px) {
    border-right: none;
    border-bottom: 1px solid var(--border);
  }
}

#next-steps ul {
  list-style: none;
  padding: 0;
  display: flex;
  gap: 8px;
  margin: 32px 0 0;

  .logo {
    height: 18px;
  }

  a {
    color: var(--text-h);
    font-size: 16px;
    border-radius: 6px;
    background: var(--social-bg);
    display: flex;
    padding: 6px 12px;
    align-items: center;
    gap: 8px;
    text-decoration: none;
    transition: box-shadow 0.3s;

    &:hover {
      box-shadow: var(--shadow);
    }
    .button-icon {
      height: 18px;
      width: 18px;
    }
  }

  @media (max-width: 1024px) {
    margin-top: 20px;
    flex-wrap: wrap;
    justify-content: center;

    li {
      flex: 1 1 calc(50% - 8px);
    }

    a {
      width: 100%;
      justify-content: center;
      box-sizing: border-box;
    }
  }
}

#spacer {
  height: 88px;
  border-top: 1px solid var(--border);
  @media (max-width: 1024px) {
    height: 48px;
  }
}

.ticks {
  position: relative;
  width: 100%;

  &::before,
  &::after {
    content: '';
    position: absolute;
    top: -4.5px;
    border: 5px solid transparent;
  }

  &::before {
    left: 0;
    border-left-color: var(--border);
  }
  &::after {
    right: 0;
    border-right-color: var(--border);
  }
}
```

## File: src/App.jsx
```javascript
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import CalendarView from './pages/CalendarView.jsx';
import AgendaList from './pages/AgendaList.jsx';
import ListsView from './pages/ListsView.jsx';
import CategoriesManager from './pages/CategoriesManager.jsx';
import NotesView from './pages/NotesView.jsx';
import NoteDetail from './pages/NoteDetail.jsx';

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<CalendarView />} />
          <Route path="list" element={<AgendaList />} />
          <Route path="notes" element={<NotesView />} />
          <Route path="notes/new" element={<NoteDetail />} />
          <Route path="notes/:id" element={<NoteDetail />} />
          <Route path="checklists" element={<ListsView />} />
          <Route path="settings" element={<CategoriesManager />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
```

## File: src/index.css
```css
@import "tailwindcss";

@theme inline {
  --color-black: #000000;
  --color-white: #ffffff;

  /* Slate */
  --color-slate-50: #f8fafc;
  --color-slate-100: #f1f5f9;
  --color-slate-200: #e2e8f0;
  --color-slate-300: #cbd5e1;
  --color-slate-400: #94a3b8;
  --color-slate-500: #64748b;
  --color-slate-600: #475569;
  --color-slate-700: #334155;
  --color-slate-800: #1e293b;
  --color-slate-900: #0f172a;
  --color-slate-950: #020617;

  /* Gray */
  --color-gray-50: #f9fafb;
  --color-gray-100: #f3f4f6;
  --color-gray-200: #e5e7eb;
  --color-gray-300: #d1d5db;
  --color-gray-400: #9ca3af;
  --color-gray-500: #6b7280;
  --color-gray-600: #4b5563;
  --color-gray-700: #374151;
  --color-gray-800: #1f2937;
  --color-gray-900: #111827;
  --color-gray-950: #030712;

  /* Zinc */
  --color-zinc-50: #fafafa;
  --color-zinc-100: #f4f4f5;
  --color-zinc-200: #e4e4e7;
  --color-zinc-300: #d4d4d8;
  --color-zinc-400: #a1a1aa;
  --color-zinc-500: #71717a;
  --color-zinc-600: #52525b;
  --color-zinc-700: #3f3f46;
  --color-zinc-800: #27272a;
  --color-zinc-900: #18181b;
  --color-zinc-950: #09090b;

  /* Neutral */
  --color-neutral-50: #fafafa;
  --color-neutral-100: #f5f5f5;
  --color-neutral-200: #e5e5e5;
  --color-neutral-300: #d4d4d4;
  --color-neutral-400: #a3a3a3;
  --color-neutral-500: #737373;
  --color-neutral-600: #525252;
  --color-neutral-700: #404040;
  --color-neutral-800: #262626;
  --color-neutral-900: #171717;
  --color-neutral-950: #0a0a0a;

  /* Stone */
  --color-stone-50: #fafaf9;
  --color-stone-100: #f5f5f4;
  --color-stone-200: #e7e5e4;
  --color-stone-300: #d6d3d1;
  --color-stone-400: #a8a29e;
  --color-stone-500: #78716c;
  --color-stone-600: #57534e;
  --color-stone-700: #44403c;
  --color-stone-800: #292524;
  --color-stone-900: #1c1917;
  --color-stone-950: #0c0a09;

  /* Red */
  --color-red-50: #fef2f2;
  --color-red-100: #fee2e2;
  --color-red-200: #fecaca;
  --color-red-300: #fca5a5;
  --color-red-400: #f87171;
  --color-red-500: #ef4444;
  --color-red-600: #dc2626;
  --color-red-700: #b91c1c;
  --color-red-800: #991b1b;
  --color-red-900: #7f1d1d;
  --color-red-950: #450a0a;

  /* Orange */
  --color-orange-50: #fff7ed;
  --color-orange-100: #ffedd5;
  --color-orange-200: #fed7aa;
  --color-orange-300: #fdba74;
  --color-orange-400: #fb923c;
  --color-orange-500: #f97316;
  --color-orange-600: #ea580c;
  --color-orange-700: #c2410c;
  --color-orange-800: #9a3412;
  --color-orange-900: #7c2d12;
  --color-orange-950: #431407;

  /* Amber */
  --color-amber-50: #fffbeb;
  --color-amber-100: #fef3c7;
  --color-amber-200: #fde68a;
  --color-amber-300: #fcd34d;
  --color-amber-400: #fbbf24;
  --color-amber-500: #f59e0b;
  --color-amber-600: #d97706;
  --color-amber-700: #b45309;
  --color-amber-800: #92400e;
  --color-amber-900: #78350f;
  --color-amber-950: #451a03;

  /* Yellow */
  --color-yellow-50: #fefce8;
  --color-yellow-100: #fef9c3;
  --color-yellow-200: #fef08a;
  --color-yellow-300: #fde047;
  --color-yellow-400: #facc15;
  --color-yellow-500: #eab308;
  --color-yellow-600: #ca8a04;
  --color-yellow-700: #a16207;
  --color-yellow-800: #854d0e;
  --color-yellow-900: #713f12;
  --color-yellow-950: #422006;

  /* Lime */
  --color-lime-50: #f7fee7;
  --color-lime-100: #ecfccb;
  --color-lime-200: #d9f99d;
  --color-lime-300: #bef264;
  --color-lime-400: #a3e635;
  --color-lime-500: #84cc16;
  --color-lime-600: #65a30d;
  --color-lime-700: #4d7c0f;
  --color-lime-800: #3f6212;
  --color-lime-900: #365314;
  --color-lime-950: #1a2e05;

  /* Green */
  --color-green-50: #f0fdf4;
  --color-green-100: #dcfce7;
  --color-green-200: #bbf7d0;
  --color-green-300: #86efac;
  --color-green-400: #4ade80;
  --color-green-500: #22c55e;
  --color-green-600: #16a34a;
  --color-green-700: #15803d;
  --color-green-800: #166534;
  --color-green-900: #14532d;
  --color-green-950: #052e16;

  /* Emerald */
  --color-emerald-50: #ecfdf5;
  --color-emerald-100: #d1fae5;
  --color-emerald-200: #a7f3d0;
  --color-emerald-300: #6ee7b7;
  --color-emerald-400: #34d399;
  --color-emerald-500: #10b981;
  --color-emerald-600: #059669;
  --color-emerald-700: #047857;
  --color-emerald-800: #065f46;
  --color-emerald-900: #064e3b;
  --color-emerald-950: #022c22;

  /* Teal */
  --color-teal-50: #f0fdfa;
  --color-teal-100: #ccfbf1;
  --color-teal-200: #99f6e4;
  --color-teal-300: #5eead4;
  --color-teal-400: #2dd4bf;
  --color-teal-500: #14b8a6;
  --color-teal-600: #0d9488;
  --color-teal-700: #0f766e;
  --color-teal-800: #115e59;
  --color-teal-900: #134e4a;
  --color-teal-950: #042f2e;

  /* Cyan */
  --color-cyan-50: #ecfeff;
  --color-cyan-100: #cffafe;
  --color-cyan-200: #a5f3fc;
  --color-cyan-300: #67e8f9;
  --color-cyan-400: #22d3ee;
  --color-cyan-500: #06b6d4;
  --color-cyan-600: #0891b2;
  --color-cyan-700: #0e7490;
  --color-cyan-800: #155e75;
  --color-cyan-900: #164e63;
  --color-cyan-950: #083344;

  /* Sky */
  --color-sky-50: #f0f9ff;
  --color-sky-100: #e0f2fe;
  --color-sky-200: #bae6fd;
  --color-sky-300: #7dd3fc;
  --color-sky-400: #38bdf8;
  --color-sky-500: #0ea5e9;
  --color-sky-600: #0284c7;
  --color-sky-700: #0369a1;
  --color-sky-800: #075985;
  --color-sky-900: #0c4a6e;
  --color-sky-950: #082f49;

  /* Blue */
  --color-blue-50: #eff6ff;
  --color-blue-100: #dbeafe;
  --color-blue-200: #bfdbfe;
  --color-blue-300: #93c5fd;
  --color-blue-400: #60a5fa;
  --color-blue-500: #3b82f6;
  --color-blue-600: #2563eb;
  --color-blue-700: #1d4ed8;
  --color-blue-800: #1e40af;
  --color-blue-900: #1e3a8a;
  --color-blue-950: #172554;

  /* Indigo */
  --color-indigo-50: #eef2ff;
  --color-indigo-100: #e0e7ff;
  --color-indigo-200: #c7d2fe;
  --color-indigo-300: #a5b4fc;
  --color-indigo-400: #818cf8;
  --color-indigo-500: #6366f1;
  --color-indigo-600: #4f46e5;
  --color-indigo-700: #4338ca;
  --color-indigo-800: #3730a3;
  --color-indigo-900: #312e81;
  --color-indigo-950: #1e1b4b;

  /* Violet */
  --color-violet-50: #f5f3ff;
  --color-violet-100: #ede9fe;
  --color-violet-200: #ddd6fe;
  --color-violet-300: #c4b5fd;
  --color-violet-400: #a78bfa;
  --color-violet-500: #8b5cf6;
  --color-violet-600: #7c3aed;
  --color-violet-700: #6d28d9;
  --color-violet-800: #5b21b6;
  --color-violet-900: #4c1d95;
  --color-violet-950: #2e1065;

  /* Purple */
  --color-purple-50: #faf5ff;
  --color-purple-100: #f3e8ff;
  --color-purple-200: #e9d5ff;
  --color-purple-300: #d8b4fe;
  --color-purple-400: #c084fc;
  --color-purple-500: #a855f7;
  --color-purple-600: #9333ea;
  --color-purple-700: #7e22ce;
  --color-purple-800: #6b21a8;
  --color-purple-900: #581c87;
  --color-purple-950: #3b0764;

  /* Fuchsia */
  --color-fuchsia-50: #fdf4ff;
  --color-fuchsia-100: #fae8ff;
  --color-fuchsia-200: #f5d0fe;
  --color-fuchsia-300: #f0abfc;
  --color-fuchsia-400: #e879f9;
  --color-fuchsia-500: #d946ef;
  --color-fuchsia-600: #c026d3;
  --color-fuchsia-700: #a21caf;
  --color-fuchsia-800: #86198f;
  --color-fuchsia-900: #701a75;
  --color-fuchsia-950: #4a044e;

  /* Pink */
  --color-pink-50: #fdf2f8;
  --color-pink-100: #fce7f3;
  --color-pink-200: #fbcfe8;
  --color-pink-300: #f9a8d4;
  --color-pink-400: #f472b6;
  --color-pink-500: #ec4899;
  --color-pink-600: #db2777;
  --color-pink-700: #be185d;
  --color-pink-800: #9d174d;
  --color-pink-900: #831843;
  --color-pink-950: #500724;

  /* Rose */
  --color-rose-50: #fff1f2;
  --color-rose-100: #ffe4e6;
  --color-rose-200: #fecdd3;
  --color-rose-300: #fda4af;
  --color-rose-400: #fb7185;
  --color-rose-500: #f43f5e;
  --color-rose-600: #e11d48;
  --color-rose-700: #be123c;
  --color-rose-800: #9f1239;
  --color-rose-900: #881337;
  --color-rose-950: #4c0519;
}
```

## File: src/main.jsx
```javascript
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

## File: .gitignore
```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
```

## File: capacitor.config.json
```json
{
  "appId": "ru.smartorganizer.app",
  "appName": "Мои задачи",
  "webDir": "dist",
  "plugins": {
    "LocalNotifications": {
      "smallIcon": "ic_stat_notification",
      "iconColor": "#B45309"
    }
  }
}
```

## File: package.json
```json
{
  "name": "my-organizer",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint .",
    "preview": "vite preview",
    "deploy": "npm run build && ssh root@176.12.77.168 'mkdir -p /root/pb_public/organizer && rm -rf /root/pb_public/organizer/*' && scp -r dist/* root@176.12.77.168:/root/pb_public/organizer/"
  },
  "dependencies": {
    "@capacitor/android": "^8.5.0",
    "@capacitor/core": "^8.5.0",
    "@capacitor/filesystem": "^8.1.5",
    "@capacitor/local-notifications": "^8.3.0",
    "@capacitor/share": "^8.0.3",
    "@dnd-kit/core": "^6.3.1",
    "@dnd-kit/sortable": "^10.0.0",
    "@dnd-kit/utilities": "^3.2.2",
    "lucide-react": "^1.28.0",
    "pocketbase": "^0.27.1",
    "react": "^19.2.8",
    "react-dom": "^19.2.8",
    "react-router-dom": "^7.18.2",
    "vite-plugin-pwa": "^1.3.0"
  },
  "devDependencies": {
    "@capacitor/cli": "^8.4.2",
    "@eslint/js": "^10.0.1",
    "@tailwindcss/vite": "^4.3.3",
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.4",
    "eslint": "^10.8.0",
    "eslint-plugin-react-hooks": "^7.1.1",
    "eslint-plugin-react-refresh": "^0.5.3",
    "globals": "^17.7.0",
    "tailwindcss": "^4.3.3",
    "vite": "^8.2.0"
  }
}
```
