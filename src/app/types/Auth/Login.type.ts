import { RoleType } from "./Role.type";

 export type LoginType = {
    login_field ?: string;
    role ?: RoleType;
}

export type LoginResType = {
        uuid ?: string;
        mobile_number ?: string;
}