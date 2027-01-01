import { test, describe } from "node:test";
import assert from "node:assert/strict";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const TEST_JWT_SECRET = "shad-test-secret-2026";

describe("SHAD Automated Testing: Authentication & Security", () => {
  test("Password hashing and comparison with bcrypt", async () => {
    const rawPassword = "SecureFoodiePassword123!";
    const hash = await bcrypt.hash(rawPassword, 10);

    assert.notEqual(rawPassword, hash, "Hash must not equal plaintext password");
    const isMatch = await bcrypt.compare(rawPassword, hash);
    assert.equal(isMatch, true, "Valid password must match hash");

    const isWrongMatch = await bcrypt.compare("WrongPassword", hash);
    assert.equal(isWrongMatch, false, "Invalid password must not match hash");
  });

  test("JWT Token signing and verification for Foodie and Admin", () => {
    const userPayload = {
      id: 42,
      email: "testfoodie@shad.com",
      name: "Trivago Foodie",
      role: "user" as const,
    };

    const token = jwt.sign(userPayload, TEST_JWT_SECRET, { expiresIn: "1h" });
    assert.ok(token && typeof token === "string", "Token must be a non-empty string");

    const decoded = jwt.verify(token, TEST_JWT_SECRET) as typeof userPayload;
    assert.equal(decoded.id, 42);
    assert.equal(decoded.email, "testfoodie@shad.com");
    assert.equal(decoded.role, "user");
  });

  test("Admin privileges token validation", () => {
    const adminPayload = {
      id: 1,
      email: "admin@shad.com",
      name: "Shad Admin",
      role: "admin" as const,
    };

    const token = jwt.sign(adminPayload, TEST_JWT_SECRET, { expiresIn: "1h" });
    const decoded = jwt.verify(token, TEST_JWT_SECRET) as typeof adminPayload;

    assert.equal(decoded.role, "admin");
    assert.equal(decoded.email, "admin@shad.com");
  });
});
