import type { AuthvoraConfig } from "./types.js";
export declare class AuthvoraClient {
    private readonly _baseUrl;
    private readonly _tenantId;
    private readonly apiKey?;
    private accessToken?;
    private refreshToken?;
    private tokenExpiresAt?;
    readonly baseUrl: string;
    readonly tenantId: string;
    constructor(config: AuthvoraConfig);
    setTokens(accessToken: string, refreshToken: string, expiresIn: number): void;
    clearTokens(): void;
    getAccessToken(): Promise<string | null>;
    private refreshTokens;
    request<T>(method: string, path: string, options?: {
        body?: unknown;
        headers?: Record<string, string>;
        authenticated?: boolean;
        query?: Record<string, string>;
    }): Promise<T>;
    private parseErrorResponse;
    private createError;
    private parseJsonResponse;
}
//# sourceMappingURL=client.d.ts.map