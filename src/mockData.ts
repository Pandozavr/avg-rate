import type { CurrencyRate } from './types';

// Моковые данные для курса BYN/USD
export const mockRates: CurrencyRate[] = [
  { date: '2024-01-01', rate: 3.25 },
  { date: '2024-01-02', rate: 3.26 },
  { date: '2024-01-03', rate: 3.24 },
  { date: '2024-01-04', rate: 3.27 },
  { date: '2024-01-05', rate: 3.25 },
  { date: '2024-01-06', rate: 3.28 },
  { date: '2024-01-07', rate: 3.26 },
  { date: '2024-01-08', rate: 3.29 },
  { date: '2024-01-09', rate: 3.27 },
  { date: '2024-01-10', rate: 3.30 },
  { date: '2024-01-11', rate: 3.28 },
  { date: '2024-01-12', rate: 3.31 },
  { date: '2024-01-13', rate: 3.29 },
  { date: '2024-01-14', rate: 3.32 },
  { date: '2024-01-15', rate: 3.30 },
  { date: '2024-01-16', rate: 3.33 },
  { date: '2024-01-17', rate: 3.31 },
  { date: '2024-01-18', rate: 3.34 },
  { date: '2024-01-19', rate: 3.32 },
  { date: '2024-01-20', rate: 3.35 },
  { date: '2024-01-21', rate: 3.33 },
  { date: '2024-01-22', rate: 3.36 },
  { date: '2024-01-23', rate: 3.34 },
  { date: '2024-01-24', rate: 3.37 },
  { date: '2024-01-25', rate: 3.35 },
  { date: '2024-01-26', rate: 3.38 },
  { date: '2024-01-27', rate: 3.36 },
  { date: '2024-01-28', rate: 3.39 },
  { date: '2024-01-29', rate: 3.37 },
  { date: '2024-01-30', rate: 3.40 },
];

// Получить текущую дату и вычислить моковые данные
export const getMockExchangeRateData = (): {
  yesterday: number;
  today: number;
  tomorrow: number;
  monthlyAverage: number;
  salary: number; // Зарплата в BYN
} => {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  // Получаем курс на сегодня (или ближайший доступный)
  const todayRate = mockRates[mockRates.length - 1]?.rate || 3.35;
  // Курс на вчера (или предыдущий)
  const yesterdayRate = mockRates[mockRates.length - 2]?.rate || 3.34;
  // Курс на завтра (прогноз - немного выше)
  const tomorrowRate = todayRate + 0.01;
  
  // Вычисляем средний курс за месяц до текущего дня
  const currentDay = today.getDate();
  const monthlyRates = mockRates.slice(0, Math.min(currentDay, mockRates.length));
  const monthlyAverage = monthlyRates.length > 0
    ? monthlyRates.reduce((sum, r) => sum + r.rate, 0) / monthlyRates.length
    : todayRate;
  
  // Моковая зарплата в BYN (например, 3000 BYN)
  const salaryBYN = 3000;
  
  return {
    yesterday: yesterdayRate,
    today: todayRate,
    tomorrow: tomorrowRate,
    monthlyAverage: Math.round(monthlyAverage * 100) / 100,
    salary: salaryBYN,
  };
};

