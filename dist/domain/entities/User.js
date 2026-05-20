"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
class User {
    constructor(id, name, createdAt = new Date()) {
        this.id = id;
        this.name = name;
        this.createdAt = createdAt;
    }
}
exports.User = User;
//# sourceMappingURL=User.js.map