import {getLocalStorageItem, LOCAL_STORAGE_KEY, setLocalStorageItem} from '../../utils/locale-storage.ts';
import {useEffect, useState} from 'react';


export const CurrentSalary = () => {
    const [value, setValue] = useState<string>('');

    useEffect(() => {
        setValue(getLocalStorageItem(LOCAL_STORAGE_KEY.CURRENT_SALARY) || '')
    }, []);

    return (
        <section className="salary-section">
            <div className="salary-card">
                <h2>Зарплата USD</h2>
                <div className="salary-info">
                    <div className="salary-item">
                        <input
                            className="current-salary"
                            value={value}
                            onChange={(e) => setValue(e.target.value)}
                            onBlur={(e) => setLocalStorageItem(LOCAL_STORAGE_KEY.CURRENT_SALARY, e.target.value)}
                        />
                    </div>
                </div>
            </div>
        </section>
    )
}
