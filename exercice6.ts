class User {
  constructor(
    readonly id: string,
    readonly email: string,
    readonly name: string,
  ) {}
}

interface UserRepository {
  save(user: User): Promise<void>;
}

interface EmailSender {
  send(to: string, subject: string, content: string): Promise<void>;
}

async function registerUser(
  email: string,
  name: string,
  userRepository: UserRepository,
  emailSender: EmailSender,
): Promise<User> {
  const user = new User(crypto.randomUUID(), email, name);
  await userRepository.save(user);
  await emailSender.send(user.email, "Bienvenue", `Bonjour ${user.name}`);
  return user;
}

class PostgresUserRepository implements UserRepository {
  async save(user: User): Promise<void> {}
}

class SmtpEmailSender implements EmailSender {
  async send(to: string, subject: string, content: string): Promise<void> {}
}

registerUser("alice@example.com", "Alice", new PostgresUserRepository(), new SmtpEmailSender());

export {};
