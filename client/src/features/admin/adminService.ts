import {UserFilter} from "../../types/user.ts";

export class AdminService {
    private baseUrl = 'http://localhost:8080';
    private _filter: UserFilter;

    constructor(filter: UserFilter = {}) {
        this._filter = filter;
    }

    private buildQueryParams(filter: UserFilter = {}): string {
        const params = new URLSearchParams();
        Object.entries(filter).forEach(([key, value]) => {
            if (value !== undefined && value !== null) {
                params.append(key, String(value));
            }
        });
        return params.toString();
    }

    async getAllUsers(filter: UserFilter) {
        this._filter = filter;
        const query = this.buildQueryParams(this._filter);
        return await fetch(`${this.baseUrl}/users?${query}`);
    }
}