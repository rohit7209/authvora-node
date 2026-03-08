"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthvoraClient = void 0;
const types_js_1 = require("./types.js");
class AuthvoraClient {
    _baseUrl;
    _tenantId;
    apiKey;
    accessToken;
    refreshToken;
    tokenExpiresAt;
    baseUrl;
    tenantId;
    constructor(config) {
        this._baseUrl = (config.baseUrl ?? types_js_1.DEFAULT_BASE_URL).replace(/\/$/, "");
        this._tenantId = config.tenantId;
        this.apiKey = config.apiKey;
        this.baseUrl = this._baseUrl;
        this.tenantId = this._tenantId;
    }
    setTokens(accessToken, refreshToken, expiresIn) {
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.tokenExpiresAt = Math.floor(Date.now() / 1000) + expiresIn;
    }
    clearTokens() {
        this.accessToken = undefined;
        this.refreshToken = undefined;
        this.tokenExpiresAt = undefined;
    }
    async getAccessToken() {
        const now = Math.floor(Date.now() / 1000);
        const bufferSeconds = 60;
        if (this.accessToken && this.tokenExpiresAt && this.tokenExpiresAt > now + bufferSeconds) {
            return this.accessToken;
        }
        if (this.refreshToken) {
            try {
                const pair = await this.refreshTokens();
                return pair.access_token;
            }
            catch {
                this.clearTokens();
                return null;
            }
        }
        return this.accessToken ?? null;
    }
    async refreshTokens() {
        if (!this.refreshToken) {
            throw new Error("No refresh token available");
        }
        const response = await fetch(`${this._baseUrl}/auth/refresh`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-Tenant-ID": this._tenantId,
            },
            body: JSON.stringify({ refresh_token: this.refreshToken }),
        });
        if (!response.ok) {
            const error = await this.parseErrorResponse(response);
            throw error;
        }
        const data = (await this.parseJsonResponse(response));
        this.setTokens(data.access_token, data.refresh_token, data.expires_in);
        return data;
    }
    async request(method, path, options) {
        const { body, headers = {}, authenticated = false, query } = options ?? {};
        let url = `${this._baseUrl}${path.startsWith("/") ? path : `/${path}`}`;
        if (query && Object.keys(query).length > 0) {
            const searchParams = new URLSearchParams(query);
            url += `?${searchParams.toString()}`;
        }
        const requestHeaders = {
            "Content-Type": "application/json",
            "X-Tenant-ID": this._tenantId,
            ...headers,
        };
        if (this.apiKey) {
            requestHeaders["X-API-Key"] = this.apiKey;
        }
        if (authenticated) {
            const token = await this.getAccessToken();
            if (!token) {
                throw this.createError("TOKEN_REQUIRED", "Authentication required", 401);
            }
            requestHeaders["Authorization"] = `Bearer ${token}`;
        }
        const init = {
            method,
            headers: requestHeaders,
        };
        if (body !== undefined && body !== null) {
            init.body = JSON.stringify(body);
        }
        let response;
        try {
            response = await fetch(url, init);
        }
        catch (err) {
            const message = err instanceof Error ? err.message : "Network request failed";
            throw this.createError("NETWORK_ERROR", message, 0);
        }
        if (!response.ok) {
            throw await this.parseErrorResponse(response);
        }
        if (response.status === 204 || response.headers.get("content-length") === "0") {
            return undefined;
        }
        return this.parseJsonResponse(response);
    }
    async parseErrorResponse(response) {
        let body;
        try {
            const text = await response.text();
            body = text ? JSON.parse(text) : {};
        }
        catch {
            body = {};
        }
        const obj = body;
        const error = obj.error;
        const code = error?.code ?? "UNKNOWN_ERROR";
        const message = error?.message ?? response.statusText ?? "Request failed";
        const status = error?.status ?? response.status;
        return this.createError(code, message, status);
    }
    createError(code, message, status) {
        return { code, message, status };
    }
    async parseJsonResponse(response) {
        const text = await response.text();
        if (!text) {
            return {};
        }
        try {
            return JSON.parse(text);
        }
        catch {
            throw this.createError("INVALID_RESPONSE", "Invalid JSON response", response.status);
        }
    }
}
exports.AuthvoraClient = AuthvoraClient;
//# sourceMappingURL=client.js.map