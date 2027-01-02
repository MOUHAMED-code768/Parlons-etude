// Empreinte d'un quiz : elle change dès qu'un mot change.
module.exports = (quiz) => require("node:crypto").createHash("sha256").update(JSON.stringify(quiz)).digest("hex").slice(0, 16);
