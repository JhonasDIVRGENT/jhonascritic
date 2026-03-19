import { withDb, readDb } from "../database/db.js";

export const findUserByEmail = (email) => {
  const db = readDb();
  return db.users.find((user) => user.email.toLowerCase() === email.toLowerCase());
};

export const findUserById = (id) => {
  const db = readDb();
  return db.users.find((user) => user.id === id);
};

export const createUser = (userPayload) =>
  withDb((db) => {
    db.users.push(userPayload);
    return userPayload;
  });

export const listUsers = () => {
  const db = readDb();
  return db.users;
};

export const updateUser = (id, patch) =>
  withDb((db) => {
    const index = db.users.findIndex((user) => user.id === id);
    if (index === -1) return null;
    db.users[index] = { ...db.users[index], ...patch };
    return db.users[index];
  });

export const deleteUser = (id) =>
  withDb((db) => {
    const before = db.users.length;
    db.users = db.users.filter((user) => user.id !== id);
    db.comments = db.comments.filter((comment) => comment.userId !== id);
    db.userScores = db.userScores.filter((score) => score.userId !== id);
    db.editorReviews = db.editorReviews.filter((review) => review.editorId !== id);
    return db.users.length !== before;
  });
