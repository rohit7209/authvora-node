"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authvoraMiddleware = exports.AuthvoraClient = exports.AuthvoraAuth = exports.Authvora = void 0;
const client_js_1 = require("./client.js");
const auth_js_1 = require("./auth.js");
const middleware_js_1 = require("./middleware.js");
class Authvora {
    auth;
    client;
    constructor(config) {
        this.client = new client_js_1.AuthvoraClient(config);
        this.auth = new auth_js_1.AuthvoraAuth(this.client);
    }
    middleware() {
        return (0, middleware_js_1.authvoraMiddleware)({
            baseUrl: this.client.baseUrl,
            tenantId: this.client.tenantId,
        });
    }
}
exports.Authvora = Authvora;
var auth_js_2 = require("./auth.js");
Object.defineProperty(exports, "AuthvoraAuth", { enumerable: true, get: function () { return auth_js_2.AuthvoraAuth; } });
var client_js_2 = require("./client.js");
Object.defineProperty(exports, "AuthvoraClient", { enumerable: true, get: function () { return client_js_2.AuthvoraClient; } });
var middleware_js_2 = require("./middleware.js");
Object.defineProperty(exports, "authvoraMiddleware", { enumerable: true, get: function () { return middleware_js_2.authvoraMiddleware; } });
__exportStar(require("./types.js"), exports);
//# sourceMappingURL=index.js.map