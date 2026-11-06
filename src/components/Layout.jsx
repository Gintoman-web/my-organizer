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