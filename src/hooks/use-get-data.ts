import { useEffect, useState } from "react";
import { getExchangeRateByDate, getExchangeRateByDateRange } from "../api/nbrb-api";
import { getYesterdayDate, getTomorrowDate, getFirstDayOfMonth, getTodayDate } from "../helpers/date";
import type { IRate } from "../api/types";

const usdISO = 'USD';

export const useGetData = () => {
    const [todayRate, setTodayRate] = useState<number | null>(null);
    const [yesterdayRate, setYesterdayRate] = useState<number | null>(null);
    const [tomorrowRate, setTomorrowRate] = useState<number | null>(null);
    const [rates, setRates] = useState<IRate[] | null>(null);
    const [sumValue, setSumValue] = useState<number>(0);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        setIsLoading(true);
        Promise.all([getExchangeRateByDate(usdISO), getExchangeRateByDate(usdISO, getYesterdayDate()), getExchangeRateByDate(usdISO, getTomorrowDate()), getExchangeRateByDateRange(431, getFirstDayOfMonth(), getTodayDate())]).then(([todayRate, yesterdayRate, tomorrowRate, rates]) => {
            setTodayRate(todayRate.Cur_OfficialRate);
            setYesterdayRate(yesterdayRate.Cur_OfficialRate);
            setTomorrowRate(tomorrowRate.Cur_OfficialRate);
            setRates(rates);    
            rates.forEach((item) => setSumValue(prevState => prevState + item.Cur_OfficialRate));
            }).finally(() => setIsLoading(false));
    }, [])

    return { todayRate, yesterdayRate, tomorrowRate, rates, monthlyAverage: sumValue / (rates?.length || 0), isLoading }
}