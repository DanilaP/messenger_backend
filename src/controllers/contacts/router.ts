import { Router } from "express";
import ContactsController from "./controller";
const router = Router();

router.get("/", ContactsController.getContacts);
router.post("/", ContactsController.createContact);
router.delete("/", ContactsController.deleteContact);
router.patch("/", ContactsController.changeContactName);

export default router;