export const LOCAL_STORAGE_KEY = {
    CURRENT_SALARY: 'current_salary',
};

export const setLocalStorageItem = (key: string, value: unknown) => {
    localStorage.setItem(key, JSON.stringify(value));
};

export const getLocalStorageItem = (key: string): string | null => {
    const localStorageValue = localStorage.getItem(key);
    return localStorageValue ? JSON.parse(localStorageValue) : localStorageValue;
};

export const clearLocalStorageItem = (key: string): void => {
    localStorage.removeItem(key);
};
