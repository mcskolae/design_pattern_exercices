type User = {
  id: string;
  name: string;
};

interface StoragePort<T> {
  set(key: string, value: T): void;
  get(key: string): T | null;
}

class LocalStorageStrategy<T> implements StoragePort<T> {
  set(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  get(key: string): T | null {
    const data = localStorage.getItem(key);
    return data === null ? null : JSON.parse(data);
  }
}

class SessionStorageStrategy<T> implements StoragePort<T> {
  set(key: string, value: T): void {
    sessionStorage.setItem(key, JSON.stringify(value));
  }

  get(key: string): T | null {
    const data = sessionStorage.getItem(key);
    return data === null ? null : JSON.parse(data);
  }
}

function saveUser(user: User, storage: StoragePort<User>): void {
  storage.set("user", user);
}

saveUser({ id: "1", name: "Alice" }, new LocalStorageStrategy<User>());
saveUser({ id: "1", name: "Alice" }, new SessionStorageStrategy<User>());

export {};
