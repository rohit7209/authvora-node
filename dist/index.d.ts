import type { AuthvoraConfig } from "./types.js";
import { AuthvoraAuth } from "./auth.js";
export declare class Authvora {
    auth: AuthvoraAuth;
    private client;
    constructor(config: AuthvoraConfig);
    middleware(): (req: {
        headers?: {
            authorization?: string;
        };
        authvora?: unknown;
    }, res: {
        status: (code: number) => {
            json: (body: unknown) => void;
        };
    }, next: () => void) => Promise<void>;
}
export { AuthvoraAuth } from "./auth.js";
export { AuthvoraClient } from "./client.js";
export { authvoraMiddleware } from "./middleware.js";
export * from "./types.js";
//# sourceMappingURL=index.d.ts.map