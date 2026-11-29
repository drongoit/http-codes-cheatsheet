import { useState, useEffect } from "react";

// === TYPES ===
interface GardenEntry {
  date: string;
  culture: string;
  stage: string;
  observe: string;
  actions: string;
  result: string;
  notes: string;
}

interface IndoorEntry {
  date: string;
  plant: string;
  condition: string;
  actions: string;
  changes: string;
  notes: string;
}

interface CalendarEntry {
  frequency: string;
  when: string;
  what: string;
  done: boolean;
}

interface CropEntry {
  name: string;
  variety: string;
  type: string;
  days: string;
  features: string;
}

interface AppData {
  garden: GardenEntry[];
  indoor: IndoorEntry[];
  calendar: CalendarEntry[];
  crops: CropEntry[];
}

// === DEFAULT DATA ===
const defaultData: AppData = {
  garden: [
    { date: "2027-05-15", culture: "Томаты (Санька)", stage: "Рассада, 55 дней", observe: "Высадили в ОГ, 3 растения", actions: "Полив 2 л под куст, мульча", result: "Прижились хорошо", notes: "Погода +18°C" },
    { date: "2027-05-20", culture: "Огурцы (Муромский)", stage: "Всходы, 5 дней", observe: "Появились 2 ростка из 3 лунок", actions: "Укрытие сняли днём", result: "Ростки зелёные, здоровые", notes: "" },
    { date: "2027-05-25", culture: "Томаты (Санька)", stage: "Через 10 дней после высадки", observe: "Новые листья появились", actions: "Подкормка: зола 1 ст.л. на куст", result: "Рост активный", notes: "" },
  ],
  indoor: [
    { date: "2026-12-02", plant: "Фикус", condition: "Листья тусклые", actions: "Протёр листья влажной тряпкой", changes: "Через неделю — блеск вернулся", notes: "Поставить напоминание на воскресенье" },
    { date: "2026-12-07", plant: "Герань", condition: "Бутоны появились", actions: "Подкормка: удобрение для цветущих", changes: "Цветение через 2 недели", notes: "" },
  ],
  calendar: [
    { frequency: "Еженедельно", when: "Воскресенье после обеда", what: "Проверка влажности комнатных растений, протирка листьев", done: false },
    { frequency: "Ежемесячно", when: "1-е число месяца", what: "Планирование подкормок и рыхления для сада-огорода", done: false },
    { frequency: "Ежемесячно", when: "15-е число месяца", what: "Проверка запасов удобрений, инвентаря", done: false },
    { frequency: "Ежесезонно", when: "Март", what: "Посев томатов на рассаду", done: false },
    { frequency: "Ежесезонно", when: "Апрель", what: "Посев огурцов на рассаду", done: false },
    { frequency: "Ежесезонно", when: "Май", what: "Высадка в открытый грунт", done: false },
    { frequency: "Ежесезонно", when: "Июнь-Август", what: "Регулярный сбор урожая, подкормки", done: false },
    { frequency: "Ежесезонно", when: "Сентябрь", what: "Посев горчицы (сидерат)", done: false },
  ],
  crops: [
    { name: "Томаты", variety: "Санька", type: "Ранний", days: "85-95 дней", features: "Ультраранний, успевает до фитофторы" },
    { name: "Томаты", variety: "Ямал", type: "Ранний", days: "90-100 дней", features: "Низкорослый, не требует пасынкования" },
    { name: "Огурцы", variety: "Муромский", type: "Ранний", days: "40-45 дней", features: "Скороспелый, для засолки" },
    { name: "Огурцы", variety: "Герман F1", type: "Ранний", days: "40-45 дней", features: "Партенокарпический, не требует опыления" },
    { name: "Картофель", variety: "Удача", type: "Ранний", days: "65-70 дней", features: "Белая, рассыпчатая" },
    { name: "Картофель", variety: "Невский", type: "Среднеранний", days: "80-90 дней", features: "Белая, отлично хранится" },
    { name: "Лук", variety: "Штутгартер Ризен", type: "Средний", days: "90-110 дней", features: "Крупные луковицы, хорошо хранится" },
  ],
};

const STORAGE_KEY = "plant_diary_kaidzen";

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length === 3) {
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
  }
  return dateStr;
}

// === TAB COMPONENT ===
type TabId = "garden" | "indoor" | "calendar" | "crops";

const tabs: { id: TabId; label: string; emoji: string }[] = [
  { id: "garden", label: "Сад-Огород", emoji: "🌾" },
  { id: "indoor", label: "Комнатные", emoji: "🪴" },
  { id: "calendar", label: "Календарь", emoji: "📅" },
  { id: "crops", label: "Культуры", emoji: "📋" },
];

// === MAIN APP ===
export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("garden");
  const [data, setData] = useState<AppData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return defaultData;
      }
    }
    return defaultData;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-900 via-green-800 to-purple-800 text-white py-8 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(255,255,255,0.1)_0%,transparent_70%)] animate-pulse" />
        <h1 className="text-2xl md:text-3xl font-bold relative z-10">
          🌱 Дневник наблюдений за растениями
        </h1>
        <p className="text-sm md:text-base opacity-90 italic mt-2 relative z-10">
          Философия Кайдзен: малые шаги, регулярные наблюдения, без стресса
        </p>
        <div className="text-2xl mt-2 relative z-10">🌿 🌻 🍅 🥒 🌵 🌺</div>
      </header>

      {/* Tabs */}
      <nav className="flex flex-wrap justify-center gap-2 p-3 bg-white shadow-sm sticky top-0 z-50">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium border-2 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md ${
              activeTab === tab.id
                ? "text-white border-transparent " +
                  (tab.id === "garden"
                    ? "bg-blue-900"
                    : tab.id === "indoor"
                    ? "bg-green-800"
                    : tab.id === "calendar"
                    ? "bg-orange-500"
                    : "bg-purple-700")
                : "border-gray-200 bg-white text-gray-700"
            }`}
          >
            {tab.emoji} {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="max-w-6xl mx-auto p-4">
        {activeTab === "garden" && (
          <GardenTab data={data} setData={setData} />
        )}
        {activeTab === "indoor" && (
          <IndoorTab data={data} setData={setData} />
        )}
        {activeTab === "calendar" && (
          <CalendarTab data={data} setData={setData} />
        )}
        {activeTab === "crops" && (
          <CropsTab data={data} setData={setData} />
        )}

        {/* Export */}
        <div className="text-center py-6 mt-4">
          <button
            onClick={() => {
              const blob = new Blob([JSON.stringify(data, null, 2)], {
                type: "application/json",
              });
              const url = URL.createObjectURL(blob);
              const a = document.createElement("a");
              a.href = url;
              a.download = "Дневник_растений_Кайдзен.json";
              a.click();
              URL.revokeObjectURL(url);
            }}
            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all hover:-translate-y-0.5"
          >
            📥 Экспорт данных (JSON)
          </button>
          <button
            onClick={() => {
              if (confirm("Вы уверены? Все данные будут удалены!")) {
                localStorage.removeItem(STORAGE_KEY);
                setData(defaultData);
              }
            }}
            className="bg-red-500 text-white px-6 py-3 rounded-lg font-semibold ml-2 hover:shadow-lg transition-all hover:-translate-y-0.5"
          >
            🗑️ Сбросить
          </button>
        </div>
      </main>
    </div>
  );
}

// === GARDEN TAB ===
function GardenTab({ data, setData }: { data: AppData; setData: (d: AppData) => void }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],
    culture: "",
    stage: "",
    observe: "",
    actions: "",
    result: "",
    notes: "",
  });

  const addEntry = () => {
    if (!form.date && !form.culture) {
      alert("Заполните хотя бы дату и культуру");
      return;
    }
    setData({
      ...data,
      garden: [...data.garden, { ...form }],
    });
    setForm({ date: new Date().toISOString().split("T")[0], culture: "", stage: "", observe: "", actions: "", result: "", notes: "" });
    setShowForm(false);
  };

  const deleteEntry = (i: number) => {
    if (confirm("Удалить запись?")) {
      setData({ ...data, garden: data.garden.filter((_, idx) => idx !== i) });
    }
  };

  const cultures = new Set(data.garden.map((e) => e.culture));

  return (
    <div className="animate-fadeIn">
      {/* Section Header */}
      <div className="bg-gradient-to-r from-blue-900 to-blue-600 text-white p-5 rounded-xl mb-5">
        <h2 className="text-xl font-bold">🌾 Дневник наблюдений — Сад-Огород</h2>
        <p className="text-sm opacity-90 italic mt-1">
          Регулярные записи помогают понять ритм природы и вовремя реагировать
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard value={data.garden.length} label="Записей" color="blue" />
        <StatCard value={cultures.size} label="Культур" color="blue" />
        <StatCard value={data.garden.filter((e) => e.actions).length} label="Действий" color="blue" />
      </div>

      {/* Toggle Form */}
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg p-3 text-gray-500 hover:border-blue-400 hover:text-blue-700 hover:bg-gray-50 transition-all mb-4"
        >
          ➕ Добавить новую запись
        </button>
      )}

      {/* Form */}
      {showForm && (
        <div className="bg-white rounded-xl p-5 shadow-md mb-5">
          <h3 className="font-bold text-lg mb-4">📝 Новая запись наблюдения</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <FormField label="Дата" value={form.date} onChange={(v) => setForm({ ...form, date: v })} type="date" />
            <FormField label="Культура" value={form.culture} onChange={(v) => setForm({ ...form, culture: v })} placeholder="Томаты (Санька)" />
            <FormField label="Этап роста" value={form.stage} onChange={(v) => setForm({ ...form, stage: v })} placeholder="Рассада, 55 дней" />
            <FormField label="Заметки" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} placeholder="Погода, температура..." />
            <div className="md:col-span-2">
              <FormField label="Что наблюдаю" value={form.observe} onChange={(v) => setForm({ ...form, observe: v })} placeholder="Опишите наблюдения..." textarea />
            </div>
            <div className="md:col-span-2">
              <FormField label="Действия" value={form.actions} onChange={(v) => setForm({ ...form, actions: v })} placeholder="Что сделали..." textarea />
            </div>
            <div className="md:col-span-2">
              <FormField label="Результат" value={form.result} onChange={(v) => setForm({ ...form, result: v })} placeholder="Какой результат..." textarea />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={addEntry} className="bg-blue-900 text-white px-5 py-2 rounded-lg font-semibold hover:shadow-lg transition-all">
              💾 Сохранить
            </button>
            <button onClick={() => setShowForm(false)} className="bg-gray-200 px-5 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all">
              Отмена
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden mb-5">
        <h3 className="p-4 border-b font-bold flex items-center gap-2">📊 Журнал наблюдений</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-blue-500 text-white">
                <th className="px-3 py-2 text-left text-xs font-semibold">Дата</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Культура</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Этап</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Наблюдения</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Действия</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Результат</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Заметки</th>
                <th className="px-3 py-2 w-8"></th>
              </tr>
            </thead>
            <tbody>
              {data.garden.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-gray-400">
                    <div className="text-3xl mb-2">🌱</div>
                    Пока нет записей
                  </td>
                </tr>
              ) : (
                data.garden.map((entry, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-3 py-2 text-sm whitespace-nowrap">{formatDate(entry.date)}</td>
                    <td className="px-3 py-2 text-sm">{entry.culture}</td>
                    <td className="px-3 py-2 text-sm">{entry.stage}</td>
                    <td className="px-3 py-2 text-sm">{entry.observe}</td>
                    <td className="px-3 py-2 text-sm">{entry.actions}</td>
                    <td className="px-3 py-2 text-sm">{entry.result}</td>
                    <td className="px-3 py-2 text-sm">{entry.notes}</td>
                    <td className="px-3 py-2">
                      <button onClick={() => deleteEntry(i)} className="text-red-500 hover:bg-red-50 rounded p-1 text-sm">
                        ✕
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// === INDOOR TAB ===
function IndoorTab({ data, setData }: { data: AppData; setData: (d: AppData) => void }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],
    plant: "",
    condition: "",
    actions: "",
    changes: "",
    notes: "",
  });

  const addEntry = () => {
    if (!form.date && !form.plant) {
      alert("Заполните хотя бы дату и название растения");
      return;
    }
    setData({ ...data, indoor: [...data.indoor, { ...form }] });
    setForm({ date: new Date().toISOString().split("T")[0], plant: "", condition: "", actions: "", changes: "", notes: "" });
    setShowForm(false);
  };

  const deleteEntry = (i: number) => {
    if (confirm("Удалить запись?")) {
      setData({ ...data, indoor: data.indoor.filter((_, idx) => idx !== i) });
    }
  };

  const plants = new Set(data.indoor.map((e) => e.plant));

  return (
    <div className="animate-fadeIn">
      <div className="bg-gradient-to-r from-green-800 to-green-500 text-white p-5 rounded-xl mb-5">
        <h2 className="text-xl font-bold">🪴 Дневник наблюдений — Комнатные растения</h2>
        <p className="text-sm opacity-90 italic mt-1">
          Напоминания: воскресенье после обеда — проверка влажности, 1-е число — подкормки
        </p>
      </div>

      {/* Tips */}
      <div className="bg-gradient-to-br from-green-50 to-teal-50 border-2 border-green-200 rounded-xl p-4 mb-5">
        <h4 className="font-bold text-green-800 flex items-center gap-1 mb-2">💡 Советы Кайдзен</h4>
        <ul className="space-y-1 text-sm">
          <li className="flex items-start gap-2"><span className="text-green-600 font-bold">✓</span> Каждое воскресенье — обход всех растений</li>
          <li className="flex items-start gap-2"><span className="text-green-600 font-bold">✓</span> 1-е число месяца — подкормка по расписанию</li>
          <li className="flex items-start gap-2"><span className="text-green-600 font-bold">✓</span> Протирайте листья — растения дышат лучше</li>
          <li className="flex items-start gap-2"><span className="text-green-600 font-bold">✓</span> Малые ежедневные наблюдения лучше редких больших уходов</li>
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <StatCard value={data.indoor.length} label="Записей" color="green" />
        <StatCard value={plants.size} label="Растений" color="green" />
      </div>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg p-3 text-gray-500 hover:border-green-400 hover:text-green-700 hover:bg-gray-50 transition-all mb-4"
        >
          ➕ Добавить новую запись
        </button>
      )}

      {showForm && (
        <div className="bg-white rounded-xl p-5 shadow-md mb-5">
          <h3 className="font-bold text-lg mb-4">📝 Новая запись наблюдения</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <FormField label="Дата" value={form.date} onChange={(v) => setForm({ ...form, date: v })} type="date" />
            <FormField label="Растение" value={form.plant} onChange={(v) => setForm({ ...form, plant: v })} placeholder="Фикус" />
            <FormField label="Состояние" value={form.condition} onChange={(v) => setForm({ ...form, condition: v })} placeholder="Листья тусклые" />
            <FormField label="Заметки" value={form.notes} onChange={(v) => setForm({ ...form, notes: v })} placeholder="Дополнительно..." />
            <div className="md:col-span-2">
              <FormField label="Действия" value={form.actions} onChange={(v) => setForm({ ...form, actions: v })} placeholder="Что сделали..." textarea />
            </div>
            <div className="md:col-span-2">
              <FormField label="Изменения" value={form.changes} onChange={(v) => setForm({ ...form, changes: v })} placeholder="Что изменилось..." textarea />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={addEntry} className="bg-green-800 text-white px-5 py-2 rounded-lg font-semibold hover:shadow-lg transition-all">
              💾 Сохранить
            </button>
            <button onClick={() => setShowForm(false)} className="bg-gray-200 px-5 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all">
              Отмена
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md overflow-hidden mb-5">
        <h3 className="p-4 border-b font-bold flex items-center gap-2">📊 Журнал наблюдений</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-green-500 text-white">
                <th className="px-3 py-2 text-left text-xs font-semibold">Дата</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Растение</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Состояние</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Действия</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Изменения</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Заметки</th>
                <th className="px-3 py-2 w-8"></th>
              </tr>
            </thead>
            <tbody>
              {data.indoor.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-400">
                    <div className="text-3xl mb-2">🪴</div>
                    Пока нет записей
                  </td>
                </tr>
              ) : (
                data.indoor.map((entry, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-3 py-2 text-sm whitespace-nowrap">{formatDate(entry.date)}</td>
                    <td className="px-3 py-2 text-sm">{entry.plant}</td>
                    <td className="px-3 py-2 text-sm">{entry.condition}</td>
                    <td className="px-3 py-2 text-sm">{entry.actions}</td>
                    <td className="px-3 py-2 text-sm">{entry.changes}</td>
                    <td className="px-3 py-2 text-sm">{entry.notes}</td>
                    <td className="px-3 py-2">
                      <button onClick={() => deleteEntry(i)} className="text-red-500 hover:bg-red-50 rounded p-1 text-sm">
                        ✕
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// === CALENDAR TAB ===
function CalendarTab({ data, setData }: { data: AppData; setData: (d: AppData) => void }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ frequency: "Еженедельно", when: "", what: "" });

  const addEntry = () => {
    if (!form.what) {
      alert("Опишите, что нужно делать");
      return;
    }
    setData({ ...data, calendar: [...data.calendar, { ...form, done: false }] });
    setForm({ frequency: "Еженедельно", when: "", what: "" });
    setShowForm(false);
  };

  const deleteEntry = (i: number) => {
    if (confirm("Удалить напоминание?")) {
      setData({ ...data, calendar: data.calendar.filter((_, idx) => idx !== i) });
    }
  };

  const toggleStatus = (i: number) => {
    const updated = [...data.calendar];
    updated[i] = { ...updated[i], done: !updated[i].done };
    setData({ ...data, calendar: updated });
  };

  return (
    <div className="animate-fadeIn">
      <div className="bg-gradient-to-r from-orange-500 to-yellow-400 text-white p-5 rounded-xl mb-5">
        <h2 className="text-xl font-bold">📅 Календарь напоминаний</h2>
        <p className="text-sm opacity-90 italic mt-1">
          Кайдзен — малые шаги: регулярность важнее интенсивности
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-5">
        <StatCard value={data.calendar.length} label="Напоминаний" color="orange" />
        <StatCard value={data.calendar.filter((e) => e.done).length} label="Выполнено" color="orange" />
        <StatCard value={data.calendar.filter((e) => !e.done).length} label="Ожидает" color="orange" />
      </div>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg p-3 text-gray-500 hover:border-orange-400 hover:text-orange-700 hover:bg-gray-50 transition-all mb-4"
        >
          ➕ Добавить напоминание
        </button>
      )}

      {showForm && (
        <div className="bg-white rounded-xl p-5 shadow-md mb-5">
          <h3 className="font-bold text-lg mb-4">📝 Новое напоминание</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Периодичность</label>
              <select
                value={form.frequency}
                onChange={(e) => setForm({ ...form, frequency: e.target.value })}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-sm focus:border-orange-400 focus:outline-none"
              >
                <option value="Ежедневно">Ежедневно</option>
                <option value="Еженедельно">Еженедельно</option>
                <option value="Ежемесячно">Ежемесячно</option>
                <option value="Ежесезонно">Ежесезонно</option>
              </select>
            </div>
            <FormField label="Когда" value={form.when} onChange={(v) => setForm({ ...form, when: v })} placeholder="Воскресенье после обеда" />
            <div className="md:col-span-2">
              <FormField label="Что делать" value={form.what} onChange={(v) => setForm({ ...form, what: v })} placeholder="Описание задачи..." textarea />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={addEntry} className="bg-orange-500 text-white px-5 py-2 rounded-lg font-semibold hover:shadow-lg transition-all">
              💾 Сохранить
            </button>
            <button onClick={() => setShowForm(false)} className="bg-gray-200 px-5 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all">
              Отмена
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md overflow-hidden mb-5">
        <h3 className="p-4 border-b font-bold flex items-center gap-2">📋 Список напоминаний</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-yellow-400 text-gray-800">
                <th className="px-3 py-2 text-left text-xs font-semibold">Периодичность</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Когда</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Что делать</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Статус</th>
                <th className="px-3 py-2 w-8"></th>
              </tr>
            </thead>
            <tbody>
              {data.calendar.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-gray-400">
                    <div className="text-3xl mb-2">📅</div>
                    Нет напоминаний
                  </td>
                </tr>
              ) : (
                data.calendar.map((entry, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-3 py-2 text-sm">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${entry.frequency === "Еженедельно" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                        {entry.frequency}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-sm">{entry.when}</td>
                    <td className="px-3 py-2 text-sm">{entry.what}</td>
                    <td className="px-3 py-2">
                      <button
                        onClick={() => toggleStatus(i)}
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium cursor-pointer border-none ${entry.done ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}
                      >
                        {entry.done ? "✅ Выполнено" : "⬜ Ожидает"}
                      </button>
                    </td>
                    <td className="px-3 py-2">
                      <button onClick={() => deleteEntry(i)} className="text-red-500 hover:bg-red-50 rounded p-1 text-sm">
                        ✕
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// === CROPS TAB ===
function CropsTab({ data, setData }: { data: AppData; setData: (d: AppData) => void }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: "", variety: "", type: "Ранний", days: "", features: "" });

  const addEntry = () => {
    if (!form.name || !form.variety) {
      alert("Заполните название культуры и сорт");
      return;
    }
    setData({ ...data, crops: [...data.crops, { ...form }] });
    setForm({ name: "", variety: "", type: "Ранний", days: "", features: "" });
    setShowForm(false);
  };

  const deleteEntry = (i: number) => {
    if (confirm("Удалить сорт?")) {
      setData({ ...data, crops: data.crops.filter((_, idx) => idx !== i) });
    }
  };

  const types = new Set(data.crops.map((e) => e.name));

  return (
    <div className="animate-fadeIn">
      <div className="bg-gradient-to-r from-purple-700 to-purple-400 text-white p-5 rounded-xl mb-5">
        <h2 className="text-xl font-bold">📋 Список культур и сортов</h2>
        <p className="text-sm opacity-90 italic mt-1">
          Татарстан, открытый грунт — проверенные сорта для вашего региона
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <StatCard value={data.crops.length} label="Сортов" color="purple" />
        <StatCard value={types.size} label="Культур" color="purple" />
      </div>

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="w-full border-2 border-dashed border-gray-300 rounded-lg p-3 text-gray-500 hover:border-purple-400 hover:text-purple-700 hover:bg-gray-50 transition-all mb-4"
        >
          ➕ Добавить культуру/сорт
        </button>
      )}

      {showForm && (
        <div className="bg-white rounded-xl p-5 shadow-md mb-5">
          <h3 className="font-bold text-lg mb-4">📝 Новая культура</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <FormField label="Культура" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Томаты" />
            <FormField label="Сорт" value={form.variety} onChange={(v) => setForm({ ...form, variety: v })} placeholder="Санька" />
            <div>
              <label className="text-xs font-semibold text-gray-500 mb-1 block">Тип</label>
              <select
                value={form.type}
                onChange={(e) => setForm({ ...form, type: e.target.value })}
                className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-sm focus:border-purple-400 focus:outline-none"
              >
                <option value="Ранний">Ранний</option>
                <option value="Среднеранний">Среднеранний</option>
                <option value="Средний">Средний</option>
                <option value="Среднепоздний">Среднепоздний</option>
                <option value="Поздний">Поздний</option>
              </select>
            </div>
            <FormField label="Срок созревания" value={form.days} onChange={(v) => setForm({ ...form, days: v })} placeholder="85-95 дней" />
            <div className="md:col-span-2">
              <FormField label="Особенности" value={form.features} onChange={(v) => setForm({ ...form, features: v })} placeholder="Описание особенностей сорта..." textarea />
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={addEntry} className="bg-purple-700 text-white px-5 py-2 rounded-lg font-semibold hover:shadow-lg transition-all">
              💾 Сохранить
            </button>
            <button onClick={() => setShowForm(false)} className="bg-gray-200 px-5 py-2 rounded-lg font-semibold hover:bg-gray-300 transition-all">
              Отмена
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md overflow-hidden mb-5">
        <h3 className="p-4 border-b font-bold flex items-center gap-2">🌱 Каталог сортов</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-purple-500 text-white">
                <th className="px-3 py-2 text-left text-xs font-semibold">Культура</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Сорт</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Тип</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Срок</th>
                <th className="px-3 py-2 text-left text-xs font-semibold">Особенности</th>
                <th className="px-3 py-2 w-8"></th>
              </tr>
            </thead>
            <tbody>
              {data.crops.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-8 text-gray-400">
                    <div className="text-3xl mb-2">📋</div>
                    Список пуст
                  </td>
                </tr>
              ) : (
                data.crops.map((entry, i) => (
                  <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-3 py-2 text-sm">{entry.name}</td>
                    <td className="px-3 py-2 text-sm">{entry.variety}</td>
                    <td className="px-3 py-2 text-sm">
                      <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        {entry.type}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-sm">{entry.days}</td>
                    <td className="px-3 py-2 text-sm">{entry.features}</td>
                    <td className="px-3 py-2">
                      <button onClick={() => deleteEntry(i)} className="text-red-500 hover:bg-red-50 rounded p-1 text-sm">
                        ✕
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// === HELPER COMPONENTS ===
function StatCard({ value, label, color }: { value: number; label: string; color: string }) {
  const colorMap: Record<string, string> = {
    blue: "text-blue-900",
    green: "text-green-800",
    orange: "text-orange-500",
    purple: "text-purple-700",
  };
  return (
    <div className="bg-white rounded-xl p-4 text-center shadow-md">
      <div className={`text-2xl font-bold ${colorMap[color] || "text-gray-700"}`}>{value}</div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
    </div>
  );
}

function FormField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  textarea = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  textarea?: boolean;
}) {
  const baseClass =
    "w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-sm focus:border-blue-400 focus:outline-none transition-colors";

  return (
    <div>
      <label className="text-xs font-semibold text-gray-500 mb-1 block">{label}</label>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`${baseClass} min-h-[60px] resize-y`}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={baseClass}
        />
      )}
    </div>
  );
}
