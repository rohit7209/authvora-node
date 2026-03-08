import type { AuthResponse, MFARequiredResponse, RegisterParams, LoginParams, OAuthGoogleParams, TokenPair, User } from "./types.js";
import type { AuthvoraClient } from "./client.js";
export declare class AuthvoraAuth {
    private client;
    constructor(client: AuthvoraClient);
    register(params: RegisterParams): Promise<AuthResponse>;
    login(params: LoginParams): Promise<AuthResponse | MFARequiredResponse>;
    loginWithGoogle(params: OAuthGoogleParams): Promise<AuthResponse>;
    refreshToken(refreshToken: string): Promise<TokenPair>;
    logout(refreshToken: string): Promise<void>;
    verifyMFA(mfaToken: string, code: string): Promise<AuthResponse>;
    getUser(): Promise<User>;
    getUserById(userId: string): Promise<User>;
    getJWKS(): Promise<Record<string, unknown>>;
}
//# sourceMappingURL=auth.d.ts.map