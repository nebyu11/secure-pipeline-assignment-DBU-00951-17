// REMEDIATED (Part 1 - Deliverable 2): Load secrets from environment variables
const AWS_KEY = process.env.AWS_KEY;
const DB_PASSWORD = process.env.DB_PASSWORD;

module.exports = { AWS_KEY, DB_PASSWORD };
