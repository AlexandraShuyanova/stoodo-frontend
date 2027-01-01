export interface IUser {
    createdBy: string | null,
    createdAt: string | null,
    lastModifiedBy: string | null,
    lastModifiedAt: string | null,
    id: string,
    firstName: string,
    lastName: string,
    username: string,
    role: 'USER' | 'ADMIN'
}