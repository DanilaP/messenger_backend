import { db } from "../../../db";

export const getContacts = async (userId: number) => {
	const selectResult = await db.query(
		`
            SELECT 
                contacts.id,
                contacts.contact_name as "contactName",
                json_build_object(
                    'id', users.id,
                    'username', users.username,
                    'avatar', users.avatar
                ) as "userInfo"
            FROM contacts
            JOIN users ON users.username = contacts.contact_username
            WHERE user_id = $1
        `,
		[userId]
	);
	const contacts = selectResult.rows;
	return contacts;
};

export const createContact = async (userId: number, userName: string, contactName: string) => {
	const insertResult = await db.query(
		`
            WITH inserted AS (
                INSERT INTO contacts (user_id, contact_username, contact_name)
                VALUES ($1, $2, $3)
                RETURNING id, user_id, contact_username, contact_name
            )
            SELECT
                inserted.id,
                inserted.contact_name AS "contactName",
                json_build_object(
                    'id',       users.id,
                    'username', users.username,
                    'avatar',   users.avatar
                ) AS "userInfo"
            FROM inserted
            JOIN users ON users.username = inserted.contact_username
            WHERE inserted.user_id = $1;
        `,
		[userId, userName, contactName]
	);
	const contactInfo = insertResult.rows[0];
	return contactInfo;
};

export const deleteContact = async (userId: number, contactId: number) => {
	const deleteResult = await db.query(
		`
            DELETE FROM contacts
            WHERE user_id = $1 and id = $2
            RETURNING id
        `,
		[userId, contactId]
	);	
	const deletedContactId = deleteResult.rows[0].id; 
	return deletedContactId;
};

export const changeContactName = async (userId: number, contactId: number, contactName: string) => {
	const updateResult = await db.query(
		`
            UPDATE contacts
            SET contact_name = $1
            WHERE contacts.id = $2 and contacts.user_id = $3
            RETURNING contact_name
        `,
		[contactName, contactId, userId]
	);
	const updatedContactName = updateResult.rows[0].contact_name;
	return updatedContactName;
};