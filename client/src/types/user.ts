export type UserFilter = {
    role?: "event_owner" | "attendee";
    status?: "active" | "inactive";
    verified?: boolean;
    search?: string;
    page?: number;
    limit?: number;
};