import './App.css';
import RateCard from './components/rate-card';
import { useGetData } from './hooks/use-get-data';
import {CurrentSalary} from './components/current-salary';
import {getLocalStorageItem, LOCAL_STORAGE_KEY} from './utils/locale-storage.ts';

function App() {
 const { todayRate, yesterdayRate, tomorrowRate, isLoading, monthlyAverage } = useGetData();

 const salaryFromStorage = Number(getLocalStorageItem(LOCAL_STORAGE_KEY.CURRENT_SALARY));

  if (isLoading) {
    return (
      <div className="app">
        <div className="loading">Загрузка...</div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Курс валют BYN/USD</h1>
      </header>

      <main className="main-content">
        <section className="rates-section">
          <RateCard title="Вчера" value={yesterdayRate} />
          <RateCard title="Сегодня" value={todayRate} highlight />
          <RateCard title="Завтра" value={tomorrowRate} />
        </section>

        <section className="average-section">
          <div className="average-card">
            <h2>Средний курс за месяц</h2>
            <p className="average-value">{monthlyAverage.toFixed(4)}</p>
            <p className="average-label">BYN/USD</p>
          </div>
        </section>

        <section className="salary-section">
          <div className="salary-card">
            <h2>Зарплата BYN</h2>
            <div className="salary-info">
              <div className="salary-item">
                <span className="salary-value">{(salaryFromStorage * monthlyAverage).toFixed(2)} BYN</span>
              </div>
            </div>
          </div>
        </section>

        <CurrentSalary />
      </main>
    </div>
  );
}

export default App;
