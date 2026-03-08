"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthvoraAuth = void 0;
class AuthvoraAuth {
    client;
    constructor(client) {
        this.client = client;
    }
    async register(params) {
        const response = await this.client.request("POST", "/auth/register", {
            body: params,
            authenticated: false,
        });
        this.client.setTokens(response.access_token, response.refresh_token, response.expires_in);
        return response;
    }
    async login(params) {
        const response = await this.client.request("POST", "/auth/login", {
            body: params,
            authenticated: false,
        });
        if ("mfa_required" in response && response.mfa_required) {
            return response;
        }
        const authResponse = response;
        this.client.setTokens(authResponse.access_token, authResponse.refresh_token, authResponse.expires_in);
        return authResponse;
    }
    async loginWithGoogle(params) {
        const response = await this.client.request("POST", "/auth/google", {
            body: params,
            authenticated: false,
        });
        this.client.setTokens(response.access_token, response.refresh_token, response.expires_in);
        return response;
    }
    async refreshToken(refreshToken) {
        const response = await this.client.request("POST", "/auth/refresh", {
            body: { refresh_token: refreshToken },
            authenticated: false,
        });
        this.client.setTokens(response.access_token, response.refresh_token, response.expires_in);
        return response;
    }
    async logout(refreshToken) {
        await this.client.request("POST", "/auth/logout", {
            body: { refresh_token: refreshToken },
            authenticated: false,
        });
    }
    async verifyMFA(mfaToken, code) {
        const response = await this.client.request("POST", "/auth/mfa/verify", {
            body: { mfa_token: mfaToken, code },
            authenticated: false,
        });
        this.client.setTokens(response.access_token, response.refresh_token, response.expires_in);
        return response;
    }
    async getUser() {
        return this.client.request("GET", "/auth/me", { authenticated: true });
    }
    async getUserById(userId) {
        return this.client.request("GET", `/auth/users/${encodeURIComponent(userId)}`, {
            authenticated: true,
        });
    }
    async getJWKS() {
        return this.client.request("GET", "/auth/jwks", {
            authenticated: false,
        });
    }
}
exports.AuthvoraAuth = AuthvoraAuth;
//# sourceMappingURL=auth.js.map