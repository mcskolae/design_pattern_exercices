type User = {
  id: string;
  name: string;
};

interface StoragePort<T> {
  set(key: string, value: T): void;
  get(key: string): T | null;
}

class LocalStorageAdapter<T> implements StoragePort<T> {
  set(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  get(key: string): T | null {
    const data = localStorage.getItem(key);
    return data === null ? null : JSON.parse(data);
  }
}

function saveUser(storage: StoragePort<User>, user: User): void {
  storage.set("user", user);
}

export {};
