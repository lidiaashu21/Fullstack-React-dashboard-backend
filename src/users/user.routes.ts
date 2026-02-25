import { Router } from "express";
import {
  getUsers,
  createUsers,
  UpdateUsers,
  DeleteUsers,
} from "./user.controller";
const router = Router();
router.get("/", getUsers);
router.put("/:id", UpdateUsers);
router.post("/", createUsers);
router.delete("/:id", DeleteUsers);
export default router;
