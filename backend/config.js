import "dotenv/config";

console.log("MONGO_URI =", process.env.MONGO_URI);

export const PORT = process.env.PORT || 5555;
export const mongoDBURL = process.env.MONGO_URI;