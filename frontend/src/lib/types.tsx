export type SessionUserType = {
    email: string;
    flat: string;
    access: string;
    exp: number;
    iat: number;
    id: number;
    name: string;
    role: number;
};

export type CRUDType = {
    create: boolean,
    read: boolean,
    update: boolean,
    delete: boolean
}

export type RoleType = {
    rm_id: number;
    rm_name: string;
    rm_access: number[];
};

export type RoleAccessManageType = {
    mm_name: string;
    mm_id: number;
    ra_create: boolean;
    ra_read: boolean;
    ra_update: boolean;
    ra_delete: boolean
}

export type SidebarItemsType = {
    mm_id: number;
    mm_name: string;
    mm_parent_id: number | null;
    mm_label: string;
};

export type SidebarItemsTreeType = {
    name: string;
    children: number[];
    id: number,
    parent: number | null
};

export type MenuItemType = {
    mm_id: number;
    mm_name: string;
    mm_parent_id: number | null;
    mm_label: string;
    children?: MenuItemType[];
}