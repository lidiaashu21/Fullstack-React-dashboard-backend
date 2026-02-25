import { Request, Response } from "express";
import { User } from "../types/user";
let users: User[] = [
  {
    id: 1,
    name: "Lidia",
    email: "lidiaashu@gmail.com",
  },
];
export const getUsers = (req: Request, res: Response) => {
  res.json(users);
};
export const createUsers = (req: Request, res: Response) => {
  const { name, email } = req.body;
  const newUser: User = {
    id: Date.now(),
    name,
    email,
  };
  users.push(newUser);
  res.status(201).json(newUser);
};
export const UpdateUsers = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const { name, email } = req.body;
  users = users.map((user) =>
    user.id === id ? { ...user, name, email } : user,
  );
  res.json({ message: "User update" });
};
export const DeleteUsers = (req: Request, res: Response) => {
  const id = Number(req.params.id);
  users = users.filter((user) => user.id !== id);
  res.json({ message: "User delete" });
};
