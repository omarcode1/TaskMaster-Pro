"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const app_1 = require("./infrastructure/http/app");
const port = Number(process.env.PORT) || 3000;
const app = (0, app_1.createApp)();
app.listen(port, () => {
    console.log(`Server listening on http://localhost:${port}`);
});
//# sourceMappingURL=server.js.map