import { Router } from "express";
import DialogsController from "./controller";
const router = Router();

router.post("/message/send", DialogsController.sendMessage);
router.post("/message/delete", DialogsController.deleteMessages);
router.post("/message/edit", DialogsController.changeMessage);
router.post("/message/read", DialogsController.readMessagesInCertainDialog);
router.post("/message/scroll", DialogsController.scrollToMessage);
router.get("/files", DialogsController.getDialogFiles);
router.get("/", DialogsController.getUserDialogsInfo);
router.post("/", DialogsController.createDialog);
router.delete("/", DialogsController.deleteDialog);
router.post("/exists", DialogsController.isDialogBetweenUsersExists);

export default router;