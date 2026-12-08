class StorageAdapter<T> {
  set(key: string, value: T): void {
    localStorage.setItem(key, JSON.stringify(value));
  }

  get(key: string): T | null {
    const data = localStorage.getItem(key);
    return data === null ? null : JSON.parse(data);
  }
}
