import { useCallback, useState } from "react";

type Storage = Record<string, any>;

function readStorage(storageName: string): Storage {
  try {
    return JSON.parse(window.localStorage.getItem(storageName) ?? "{}") ?? {};
  } catch (e: any) {
    console.error(`Could not retrieve localStorage\n${e.message}`);
    return {};
  }
}

const useLocalStorage = (storageName = "storedData") => {
  const [storageData, setStorage] = useState(() => readStorage(storageName));

  const setStorageItems = useCallback(
    (items: Storage) =>
      setStorage((previousStorage) => {
        const newStorage = { ...previousStorage, ...items };
        window.localStorage.setItem(storageName, JSON.stringify(newStorage));
        return newStorage;
      }),
    [storageName],
  );

  const setStorageItem = (name: string, value: any) =>
    setStorageItems({ [name]: value });

  return { storageData, setStorageItem, setStorageItems };
};

export default useLocalStorage;
