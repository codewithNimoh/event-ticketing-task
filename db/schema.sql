-- Event Ticketing System Database Schema
-- Matches the in-memory store used by the Express API (task/data.js, task/db.json)

-- Users table
CREATE TABLE IF NOT EXISTS users (
    id       INTEGER PRIMARY KEY AUTO_INCREMENT,
    name     VARCHAR(100) NOT NULL,
    email    VARCHAR(150) NOT NULL UNIQUE
);

-- Events table
CREATE TABLE IF NOT EXISTS events (
    id        INTEGER PRIMARY KEY AUTO_INCREMENT,
    title     VARCHAR(150) NOT NULL,
    venue     VARCHAR(150) NOT NULL,
    date      DATE NOT NULL,
    price     DECIMAL(10, 2) NOT NULL,
    capacity  INTEGER NOT NULL
);

-- Tickets table
CREATE TABLE IF NOT EXISTS tickets (
    id        INTEGER PRIMARY KEY AUTO_INCREMENT,
    userId    INTEGER NOT NULL,
    eventId   INTEGER NOT NULL,
    quantity  INTEGER NOT NULL CHECK (quantity > 0),
    status    VARCHAR(20) NOT NULL CHECK (status IN ('booked', 'cancelled')),
    FOREIGN KEY (userId)  REFERENCES users(id)  ON DELETE CASCADE,
    FOREIGN KEY (eventId) REFERENCES events(id) ON DELETE CASCADE
);

-- Indexes for frequent lookups
CREATE INDEX IF NOT EXISTS idx_tickets_userId  ON tickets(userId);
CREATE INDEX IF NOT EXISTS idx_tickets_eventId ON tickets(eventId);

-- Seed data matching task/db.json
INSERT INTO users (id, name, email) VALUES
    (1, 'Amina Example', 'amina@example.com'),
    (2, 'Brian Example', 'brian@example.com'),
    (3, 'Carol Example', 'carol@example.com');

INSERT INTO events (id, title, venue, date, price, capacity) VALUES
    (1, 'Sample Tech Summit', 'Sample Conference Hall', '2027-02-20', 1500.00, 100),
    (2, 'Sample Music Night', 'Sample Gardens', '2027-03-05', 1000.00, 200),
    (3, 'Sample Startup Meetup', 'Sample Hub', '2027-03-18', 500.00, 50);

INSERT INTO tickets (id, userId, eventId, quantity, status) VALUES
    (1, 1, 1, 2, 'booked'),
    (2, 2, 2, 1, 'booked'),
    (3, 3, 1, 1, 'cancelled');
