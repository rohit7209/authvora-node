export declare function authvoraMiddleware(_config: {
    baseUrl: string;
    tenantId: string;
}): (req: {
    headers?: {
        authorization?: string;
    };
    authvora?: unknown;
}, res: {
    status: (code: number) => {
        json: (body: unknown) => void;
    };
}, next: () => void) => Promise<void>;
//# sourceMappingURL=middleware.d.ts.map