import bcrypt from "bcryptjs";

export interface User {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export type PublicUser = Omit<User, "passwordHash">;

class UserStore {
  private users = new Map<string, User>();

  async create(input: { name: string; email: string; password: string }): Promise<PublicUser> {
    if (this.findByEmail(input.email)) {
      throw new Error("Email already registered");
    }
    const passwordHash = await bcrypt.hash(input.password, 10);
    const user: User = {
      id: crypto.randomUUID(),
      name: input.name,
      email: input.email.toLowerCase(),
      passwordHash,
      createdAt: new Date().toISOString(),
    };
    this.users.set(user.id, user);
    return this.toPublic(user);
  }

  async verify(email: string, password: string): Promise<PublicUser | null> {
    const user = this.findByEmail(email);
    if (!user) return null;
    const ok = await bcrypt.compare(password, user.passwordHash);
    return ok ? this.toPublic(user) : null;
  }

  getById(id: string): PublicUser | undefined {
    const user = this.users.get(id);
    return user ? this.toPublic(user) : undefined;
  }

  private findByEmail(email: string): User | undefined {
    const lower = email.toLowerCase();
    return [...this.users.values()].find((u) => u.email === lower);
  }

  private toPublic(user: User): PublicUser {
    const { passwordHash: _, ...pub } = user;
    return pub;
  }
}

const g = globalThis as unknown as { __userStore?: UserStore };
export const userStore = g.__userStore ?? new UserStore();
if (process.env.NODE_ENV !== "production") g.__userStore = userStore;
