export interface IContact {
    id: number, //PK
    user_id: number, //FK,
    contact_username: string,
    contact_name: string
}