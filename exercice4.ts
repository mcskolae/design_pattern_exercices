type User = {
  id: string;
  name: string;
};

type Environment = "production" | "development" | "test";

interface UserRepository {
  save(user: User): void;
}

class PostgresUserRepository implements UserRepository {
  save(user: User): void {}
}

class MongoUserRepository implements UserRepository {
  save(user: User): void {}
}

class MemoryUserRepository implements UserRepository {
  private readonly users = new Map<string, User>();

  save(user: User): void {
    this.users.set(user.id, user);
  }
}

function createUserRepository(environment: Environment): UserRepository {
  switch (environment) {
    case "production":
      return new PostgresUserRepository();
    case "development":
      return new MongoUserRepository();
    case "test":
      return new MemoryUserRepository();
  }
}

export {};
