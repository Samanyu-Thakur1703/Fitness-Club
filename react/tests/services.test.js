import { test, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { KEYS, readStore } from "../src/services/storage.js";
import { register, login, currentUser, logout } from "../src/services/auth.js";
import { saveInquiry } from "../src/services/inquiries.js";
import { seed } from "../src/data/seed.js";

class MemoryStorage {
  #values = new Map();
  get length() {
    return this.#values.size;
  }
  key(index) {
    return [...this.#values.keys()][index] ?? null;
  }
  getItem(key) {
    return this.#values.get(String(key)) ?? null;
  }
  setItem(key, value) {
    this.#values.set(String(key), String(value));
  }
  removeItem(key) {
    this.#values.delete(String(key));
  }
  clear() {
    this.#values.clear();
  }
}

const originalStorage = Object.getOwnPropertyDescriptor(
  globalThis,
  "localStorage",
);
let storage;
beforeEach(() => {
  storage = new MemoryStorage();
  Object.defineProperty(globalThis, "localStorage", {
    configurable: true,
    value: storage,
  });
});
afterEach(() => {
  if (originalStorage)
    Object.defineProperty(globalThis, "localStorage", originalStorage);
  else delete globalThis.localStorage;
});

// Every top-level test is serial because all services share globalThis.localStorage.
const serial = { concurrency: false };
const credentials = { email: "athlete@thevybe.com", password: "password" };
const registration = {
  name: "  Alex Jordan  ",
  email: "  ALEX@EXAMPLE.COM  ",
  password: "Unique-demo-secret-42!",
};
const inquiryInput = {
  name: "  Alex Jordan  ",
  email: "  alex@example.com  ",
  phone: "  +1 555 010 2020  ",
  program: "strength",
  message: "  Please help me build a training plan.  ",
};
const readUsers = () => JSON.parse(storage.getItem(KEYS.users));
function assertPublic(account) {
  assert.ok(account && typeof account.id === "string");
  for (const key of [
    "password",
    "passwordHash",
    "passwordSalt",
    "passwordAlgorithm",
  ]) {
    assert.equal(
      Object.hasOwn(account, key),
      false,
      `Returned account must omit ${key}`,
    );
  }
}
function legacyAccount() {
  const passwordSalt = "legacy-salt";
  return {
    id: "legacy-user",
    name: "Legacy Athlete",
    email: "legacy@example.com",
    passwordSalt,
    passwordHash: createHash("sha256")
      .update(passwordSalt + ":legacy-password")
      .digest("hex"),
    createdAt: "2025-01-01T00:00:00.000Z",
    memberSince: "January 2025",
  };
}

test(
  "seeded demo credentials actually sign in and return a sanitized account",
  serial,
  async () => {
    const account = await login(credentials);
    assert.equal(account.id, "usr_0001");
    assert.equal(account.email, credentials.email);
    assert.equal(account.name, "Alex Morgan");
    assertPublic(account);
    assert.equal(storage.getItem(KEYS.session), account.id);
    assert.equal(readUsers().users.length, seed.users.length);
  },
);

test(
  "incorrect passwords and unknown accounts reject without creating a session",
  serial,
  async () => {
    for (const input of [
      { ...credentials, password: "wrong-password" },
      { ...credentials, email: "nobody@example.com" },
    ]) {
      await assert.rejects(login(input), {
        message: "Incorrect email or password.",
      });
      assert.equal(storage.getItem(KEYS.session), null);
    }
  },
);

test("login requires both email and password", serial, async () => {
  for (const input of [
    { email: " ", password: "password" },
    { email: credentials.email, password: "" },
  ]) {
    await assert.rejects(login(input), {
      message: "Email and password are required.",
    });
  }
  assert.equal(storage.length, 0);
});

test(
  "registration normalizes identity, persists only hashed credentials, and supports login",
  serial,
  async () => {
    const account = await register(registration);
    assertPublic(account);
    assert.equal(account.name, "Alex Jordan");
    assert.equal(account.email, "alex@example.com");
    assert.ok(Number.isFinite(Date.parse(account.createdAt)));
    assert.ok(account.memberSince);
    const persisted = readUsers().users.find((user) => user.id === account.id);
    assert.match(persisted.passwordHash, /^[a-f0-9]{64}$/);
    assert.match(persisted.passwordSalt, /^[a-f0-9]{32}$/);
    assert.equal(persisted.passwordAlgorithm, "PBKDF2-SHA256-210000");
    assert.equal(Object.hasOwn(persisted, "password"), false);
    assert.equal(
      storage.getItem(KEYS.users).includes(registration.password),
      false,
    );
    const signedIn = await login({
      email: "  ALEX@EXAMPLE.COM ",
      password: registration.password,
    });
    assert.deepEqual(signedIn, account);
    assertPublic(signedIn);
    await assert.rejects(
      login({ email: account.email, password: "incorrect-password" }),
      /Incorrect email or password/,
    );
  },
);

test(
  "duplicate registration rejects case-insensitively without changing saved accounts",
  serial,
  async () => {
    await register(registration);
    const before = storage.getItem(KEYS.users);
    await assert.rejects(
      register({ ...registration, email: "Alex@Example.Com" }),
      { message: "An account with that email already exists." },
    );
    assert.equal(storage.getItem(KEYS.users), before);
  },
);

for (const [label, patch, message] of [
  ["blank name", { name: "  " }, "Please enter your full name."],
  [
    "missing email domain",
    { email: "alex@" },
    "Please enter a valid email address.",
  ],
  [
    "email containing whitespace",
    { email: "alex name@example.com" },
    "Please enter a valid email address.",
  ],
  [
    "email without a domain dot",
    { email: "alex@example" },
    "Please enter a valid email address.",
  ],
  [
    "short password",
    { password: "1234567" },
    "Password must be at least 8 characters.",
  ],
]) {
  test(
    `registration rejects ${label} without persisting data`,
    serial,
    async () => {
      await assert.rejects(register({ ...registration, ...patch }), {
        message,
      });
      assert.equal(storage.length, 0);
    },
  );
}

test("a valid email containing the letter s is accepted", serial, async () => {
  const account = await register({ ...registration, email: "sam@example.com" });
  assert.equal(account.email, "sam@example.com");
});

test(
  "currentUser restores a persisted session and logout clears it without deleting accounts",
  serial,
  async () => {
    assert.equal(await currentUser(), null);
    const account = await login({
      ...credentials,
      email: "  ATHLETE@THEVYBE.COM  ",
    });
    const usersBefore = storage.getItem(KEYS.users);
    const session = storage.getItem(KEYS.session);
    const restoredStorage = new MemoryStorage();
    restoredStorage.setItem(KEYS.users, usersBefore);
    restoredStorage.setItem(KEYS.session, session);
    Object.defineProperty(globalThis, "localStorage", {
      configurable: true,
      value: restoredStorage,
    });
    const restored = await currentUser();
    assert.deepEqual(restored, account);
    assertPublic(restored);
    await logout();
    assert.equal(restoredStorage.getItem(KEYS.session), null);
    assert.equal(restoredStorage.getItem(KEYS.users), usersBefore);
    assert.equal(await currentUser(), null);
  },
);

test(
  "currentUser removes an invalid persisted session without changing accounts",
  serial,
  async () => {
    readStore();
    const before = storage.getItem(KEYS.users);
    storage.setItem(KEYS.session, "nonexistent-account");
    assert.equal(await currentUser(), null);
    assert.equal(storage.getItem(KEYS.session), null);
    assert.equal(storage.getItem(KEYS.users), before);
  },
);

test("legacy salted SHA256 accounts remain usable", serial, async () => {
  const legacy = legacyAccount();
  storage.setItem(KEYS.users, JSON.stringify({ users: [legacy] }));
  const account = await login({
    email: "LEGACY@EXAMPLE.COM",
    password: "legacy-password",
  });
  assert.equal(account.id, legacy.id);
  assertPublic(account);
  assert.deepEqual(await currentUser(), account);
  await assert.rejects(
    login({ email: legacy.email, password: "wrong-password" }),
    /Incorrect email or password/,
  );
});

test(
  "the broken legacy demo hash is repaired while other accounts and metadata survive",
  serial,
  async () => {
    const other = legacyAccount();
    const brokenDemo = {
      ...seed.users[0],
      passwordHash:
        "5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8",
      passwordSalt: "vybe-salt-a1b2",
    };
    storage.setItem(
      KEYS.users,
      JSON.stringify({
        users: [brokenDemo, other],
        note: "keep this metadata",
      }),
    );
    assert.equal((await login(credentials)).id, brokenDemo.id);
    const repaired = readUsers();
    assert.deepEqual(repaired.users[1], other);
    assert.equal(repaired.note, "keep this metadata");
    assert.equal(repaired.users[0].passwordHash, seed.users[0].passwordHash);
    assert.equal(
      (await login({ email: other.email, password: "legacy-password" })).id,
      other.id,
    );
  },
);

test(
  "malformed account JSON rejects without overwriting the original bytes",
  serial,
  async () => {
    const raw = '{"users": [broken JSON';
    storage.setItem(KEYS.users, raw);
    await assert.rejects(
      currentUser(),
      /Saved data is invalid \(vybe-users\).*back up/,
    );
    await assert.rejects(
      login(credentials),
      /Saved data is invalid \(vybe-users\)/,
    );
    await assert.rejects(
      register(registration),
      /Saved data is invalid \(vybe-users\)/,
    );
    assert.equal(storage.getItem(KEYS.users), raw);
  },
);

for (const [label, value] of [
  ["null store", null],
  ["array store", []],
  ["non-array users", { users: {} }],
  ["null account", { users: [null] }],
  [
    "missing credential fields",
    { users: [{ id: "bad", email: "alex@example.com", name: "Alex" }] },
  ],
  ["blank account name", { users: [{ ...legacyAccount(), name: "  " }] }],
]) {
  test(
    `malformed account data (${label}) rejects without replacing saved data`,
    serial,
    async () => {
      const raw = JSON.stringify(value);
      storage.setItem(KEYS.users, raw);
      await assert.rejects(
        currentUser(),
        /Saved accounts have an invalid format/,
      );
      assert.equal(storage.getItem(KEYS.users), raw);
    },
  );
}

test(
  "denied storage reads reject with actionable messages",
  serial,
  async () => {
    storage.getItem = () => {
      throw new Error("SecurityError");
    };
    for (const operation of [
      () => currentUser(),
      () => login(credentials),
      () => register(registration),
      () => saveInquiry(inquiryInput),
    ]) {
      await assert.rejects(operation(), {
        message:
          "Browser storage is unavailable. Please enable local storage for this site.",
      });
    }
  },
);

test(
  "denied account, session, and inquiry writes reject rather than reporting success",
  serial,
  async () => {
    readStore();
    const before = storage.getItem(KEYS.users);
    storage.setItem = () => {
      throw new Error("QuotaExceededError");
    };
    for (const operation of [
      () => register(registration),
      () => login(credentials),
      () => saveInquiry(inquiryInput),
    ]) {
      await assert.rejects(operation(), {
        message:
          "Your data could not be saved. Browser storage may be full or disabled.",
      });
    }
    assert.equal(storage.getItem(KEYS.users), before);
    assert.equal(storage.getItem(KEYS.session), null);
    assert.equal(storage.getItem(KEYS.inquiries), null);
  },
);

test(
  "denied storage during initial seeding produces a meaningful rejection",
  serial,
  async () => {
    storage.setItem = () => {
      throw new Error("QuotaExceededError");
    };
    await assert.rejects(
      currentUser(),
      /Your data could not be saved.*full or disabled/,
    );
  },
);

test(
  "denied session removal rejects logout and invalid-session cleanup meaningfully",
  serial,
  async () => {
    await login(credentials);
    storage.removeItem = () => {
      throw new Error("SecurityError");
    };
    await assert.rejects(logout(), {
      message:
        "Browser storage is unavailable. Your session could not be cleared.",
    });
    assert.equal(storage.getItem(KEYS.session), "usr_0001");
    storage.setItem(KEYS.session, "invalid-session");
    await assert.rejects(currentUser(), /Your session could not be cleared/);
  },
);

test(
  "inquiries persist every submitted field, generated metadata, and previous records",
  serial,
  async () => {
    const previous = {
      id: "previous",
      name: "Earlier Athlete",
      message: "Keep this record",
    };
    storage.setItem(KEYS.inquiries, JSON.stringify([previous]));
    const result = await saveInquiry(inquiryInput);
    assert.deepEqual(
      {
        name: result.name,
        email: result.email,
        phone: result.phone,
        program: result.program,
        message: result.message,
      },
      {
        name: "Alex Jordan",
        email: "alex@example.com",
        phone: "+1 555 010 2020",
        program: "strength",
        message: "Please help me build a training plan.",
      },
    );
    assert.match(result.id, /^[a-f0-9-]{36}$/i);
    assert.ok(Number.isFinite(Date.parse(result.createdAt)));
    assert.deepEqual(JSON.parse(storage.getItem(KEYS.inquiries)), [
      previous,
      result,
    ]);
  },
);

for (const [label, patch, message] of [
  [
    "blank name",
    { name: " " },
    "Please fill in your name, phone number, and message.",
  ],
  [
    "blank phone",
    { phone: " " },
    "Please fill in your name, phone number, and message.",
  ],
  [
    "blank message",
    { message: " " },
    "Please fill in your name, phone number, and message.",
  ],
  [
    "invalid email",
    { email: "not-an-email" },
    "Please enter a valid email address.",
  ],
  [
    "email containing whitespace",
    { email: "alex name@example.com" },
    "Please enter a valid email address.",
  ],
  [
    "email without a domain dot",
    { email: "alex@example" },
    "Please enter a valid email address.",
  ],
  ["missing program", { program: "" }, "Please select a valid program."],
  [
    "unknown program",
    { program: "unsupported" },
    "Please select a valid program.",
  ],
]) {
  test(
    `inquiry validation rejects ${label} without writing`,
    serial,
    async () => {
      await assert.rejects(saveInquiry({ ...inquiryInput, ...patch }), {
        message,
      });
      assert.equal(storage.getItem(KEYS.inquiries), null);
    },
  );
}

test(
  "inquiry validation accepts ordinary email addresses containing s",
  serial,
  async () => {
    const result = await saveInquiry({
      ...inquiryInput,
      email: "sam@example.com",
    });
    assert.equal(result.email, "sam@example.com");
  },
);

for (const [label, raw, expected] of [
  ["malformed JSON", "{broken", /Saved data is invalid \(vybe-inquiries\)/],
  [
    "non-array data",
    '{"records":[]}',
    /Saved inquiries have an invalid format/,
  ],
]) {
  test(
    `inquiry ${label} rejects without overwriting existing data`,
    serial,
    async () => {
      storage.setItem(KEYS.inquiries, raw);
      await assert.rejects(saveInquiry(inquiryInput), expected);
      assert.equal(storage.getItem(KEYS.inquiries), raw);
    },
  );
}
