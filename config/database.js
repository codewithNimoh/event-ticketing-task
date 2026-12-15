/**
 * Database configuration for the Event Ticketing System.
 *
 * This file centralizes all database-related settings.
 * Currently the API uses an in-memory JSON store (task/data.js loads task/db.json),
 * but this config is ready to be used if you switch to a SQL database (MySQL/PostgreSQL).
 */

const config = {
    // Connection settings
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'event_ticketing',

    // Connection pool settings
    connectionLimit: process.env.DB_CONNECTION_LIMIT || 10,

    // Table names (mirror the JSON store collections)
    tables: {
        users: 'users',
        events: 'events',
        tickets: 'tickets',
    },

    // Whether to use the JSON file store instead of SQL
    useJsonStore: process.env.USE_JSON_STORE !== 'false',
};

module.exports = config;