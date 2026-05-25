import { tokenStorage } from "@/storages";
import { apiInstance } from "../core";

class AuthService {
    private apiInstance: any;

    constructor(apiInstance: any) {
        this.apiInstance = apiInstance;
    };

    register = async (payload: any) => {
        const res = await this.apiInstance.post("/auth/register", payload);
        return res.data;
    };

    login = async (payload: any) => {
        const res = await this.apiInstance.post("/auth/login", payload);
      
        const { access_token } = res.data;

        await tokenStorage.setToken(access_token)

        return res.data;
    };

    getProfile = async () => {
        const res = await this.apiInstance.post("/auth/profile");
        return res.data;
    };

    refreshToken = async () => {
        const res = await this.apiInstance.post("/auth/refresh");

        const { access_token } = res.data;

        await tokenStorage.setToken(access_token);

        return res.data;
    };

    logout = async () => {
        const refreshToken = await tokenStorage.getRefreshToken();
        const res = await this.apiInstance.post("/auth/logout", {
            "refresh_token": refreshToken,
        });

        await tokenStorage.clear();

        return res.data;
    }
};

export const authService = new AuthService(apiInstance);