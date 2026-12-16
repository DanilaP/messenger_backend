import { Request, Response } from "express";
import { changeContactName, createContact, deleteContact, getContacts } from "../../models/contacts/model-helpers";
import userHelpers from "../../helpers/user-helpers";

class ContactsController {
	static async getContacts(req: Request, res: Response) {
		try {
			const userId = userHelpers.getUserIdFromToken(req);
			const contacts = await getContacts(userId);
			res.status(200).json({
				message: "Контакты успешно получены",
				contacts
			});
			return;
		}
		catch (error) {
			console.error(error);
			res.status(500).send("Ошибка получения контактов");
			return;
		}
	}
	static async createContact(req: Request, res: Response) {
		try {
			const { userName, contactName } = req.body;
			const userId = userHelpers.getUserIdFromToken(req);

			if (userName && contactName) {
				const createdContact = await createContact(userId, userName, contactName);
				res.status(200).json({ 
					message: "Контакт успешно создан",
					contact: createdContact 
				});
			    return;
			}
            
			res.status(400).json({ message: "Ошибка создания контакта. Укажите корректные данные" });
			return;
		}
		catch (error) {
			console.error(error);
			res.status(500).send("Ошиба создания контакта");
			return;
		}
	}
	static async deleteContact(req: Request, res: Response) {
		try {
			const contactId = Number(req.query.contactId);
			const userId = userHelpers.getUserIdFromToken(req);

			if (contactId) {
				const deletedContactId = await deleteContact(userId, contactId);
				if (deletedContactId) {
					res.status(200).json({ message: "Контакт успешно удален" });
			        return;
				}
				res.status(400).json({ message: "Ошибка удаления контакта. Контакт не найден" });
			    return;
			}
            
			res.status(400).json({ message: "Ошибка удаления контакта. Укажите верные данные" });
			return;
		}
		catch (error) {
			console.error(error);
			res.status(500).send("Ошиба удаления контакта");
			return;
		}
	}
	static async changeContactName(req: Request, res: Response) {
		try {
			const { contactId, contactName } = req.body;
			const userId = userHelpers.getUserIdFromToken(req);

			if (contactId && contactName) {
				const updatedContactInfo = await changeContactName(userId, contactId, contactName);
				res.status(200).json({ 
					message: "Контакт успешно изменён",
					updatedContactInfo
				});
			    return;
			}
            
			res.status(400).json({ message: "Ошибка изменения контакта. Укажите корректные данные" });
			return;
		}
		catch (error) {
			console.error(error);
			res.status(500).send("Ошиба изменения контакта");
			return;
		}
	}
}

export default ContactsController;