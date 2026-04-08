import { UsersService } from '@src/modules/users/services/users.service';
export declare class ProfileController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getProfile(id: string): Promise<import("@src/utils/controllers/fn").IResponse>;
    updateStats(id: string, body: any): Promise<import("@src/utils/controllers/fn").IResponse>;
}
