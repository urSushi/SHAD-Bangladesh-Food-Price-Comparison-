import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../config/db.js";
import { ENV } from "../config/env.js";
import { AuthRequest } from "../middleware/auth.js";

export async function register(req: Request, res: Response): Promise<void> {
  try {
    const { name, email, password, phone, default_location, role } = req.body;

    if (!name || !email || !password) {
      res.status(400).json({ success: false, message: "Name, email and password are required." });
      return;
    }

    if (password.length < 6) {
      res.status(400).json({ success: false, message: "Password must be at least 6 characters long." });
      return;
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const assignedRole = role === "admin" && req.body.adminSecret === "shad-super-admin" ? "admin" : "user";

    // Check existing
    if (db.isPostgres) {
      const existing = await db.query("SELECT id FROM users WHERE email = $1", [normalizedEmail]);
      if (existing.rowCount && existing.rowCount > 0) {
        res.status(409).json({ success: false, message: "User with this email already exists." });
        return;
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const insertRes = await db.query(
        `INSERT INTO users (name, email, password_hash, role, phone, default_location)
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, name, email, role, phone, default_location, created_at`,
        [name, normalizedEmail, passwordHash, assignedRole, phone || null, default_location || "Dhanmondi, Dhaka"]
      );

      const user = insertRes.rows[0];
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role, name: user.name },
        ENV.JWT_SECRET,
        { expiresIn: "7d" }
      );

      res.status(201).json({
        success: true,
        message: "Account created successfully!",
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          phone: user.phone,
          default_location: user.default_location,
        },
      });
      return;
    }

    // Fallback store
    const store = db.getStore();
    const existing = store.users.find((u) => u.email.toLowerCase() === normalizedEmail);
    if (existing) {
      res.status(409).json({ success: false, message: "User with this email already exists." });
      return;
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const newId = store.users.length > 0 ? Math.max(...store.users.map((u) => u.id)) + 1 : 1;
    const newUser = {
      id: newId,
      name,
      email: normalizedEmail,
      password_hash: passwordHash,
      role: assignedRole,
      phone: phone || null,
      default_location: default_location || "Dhanmondi, Dhaka",
      avatar_url: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    store.users.push(newUser);
    db.saveMemoryStore();

    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, role: newUser.role, name: newUser.name },
      ENV.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      success: true,
      message: "Account created successfully!",
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        phone: newUser.phone,
        default_location: newUser.default_location,
      },
    });
  } catch (err: any) {
    console.error("Register Error:", err);
    res.status(500).json({ success: false, message: "Internal server error during registration." });
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ success: false, message: "Email and password are required." });
      return;
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    let user: any = null;

    if (db.isPostgres) {
      const result = await db.query("SELECT * FROM users WHERE email = $1", [normalizedEmail]);
      if (result.rowCount && result.rowCount > 0) {
        user = result.rows[0];
      }
    } else {
      user = db.getStore().users.find((u) => u.email.toLowerCase() === normalizedEmail);
    }

    if (!user) {
      res.status(401).json({ success: false, message: "Invalid email or password." });
      return;
    }

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) {
      res.status(401).json({ success: false, message: "Invalid email or password." });
      return;
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role, name: user.name },
      ENV.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({
      success: true,
      message: "Login successful!",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        default_location: user.default_location,
      },
    });
  } catch (err: any) {
    console.error("Login Error:", err);
    res.status(500).json({ success: false, message: "Internal server error during login." });
  }
}

export async function getMe(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.id;
    let user: any = null;

    if (db.isPostgres) {
      const result = await db.query(
        "SELECT id, name, email, role, phone, default_location, avatar_url, created_at FROM users WHERE id = $1",
        [userId]
      );
      if (result.rowCount && result.rowCount > 0) user = result.rows[0];
    } else {
      const u = db.getStore().users.find((x) => x.id === userId);
      if (u) {
        user = {
          id: u.id,
          name: u.name,
          email: u.email,
          role: u.role,
          phone: u.phone,
          default_location: u.default_location,
          avatar_url: u.avatar_url,
          created_at: u.created_at,
        };
      }
    }

    if (!user) {
      res.status(404).json({ success: false, message: "User not found." });
      return;
    }

    res.json({ success: true, user });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error fetching user profile." });
  }
}

export async function updateProfile(req: AuthRequest, res: Response): Promise<void> {
  try {
    const userId = req.user?.id;
    const { name, phone, default_location } = req.body;

    if (db.isPostgres) {
      const result = await db.query(
        `UPDATE users
         SET name = COALESCE($1, name),
             phone = COALESCE($2, phone),
             default_location = COALESCE($3, default_location),
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $4
         RETURNING id, name, email, role, phone, default_location`,
        [name, phone, default_location, userId]
      );
      res.json({ success: true, message: "Profile updated successfully!", user: result.rows[0] });
      return;
    }

    const store = db.getStore();
    const user = store.users.find((u) => u.id === userId);
    if (!user) {
      res.status(404).json({ success: false, message: "User not found." });
      return;
    }

    if (name) user.name = name;
    if (phone) user.phone = phone;
    if (default_location) user.default_location = default_location;
    user.updated_at = new Date().toISOString();
    db.saveMemoryStore();

    res.json({
      success: true,
      message: "Profile updated successfully!",
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        default_location: user.default_location,
      },
    });
  } catch (err: any) {
    res.status(500).json({ success: false, message: "Error updating profile." });
  }
}
