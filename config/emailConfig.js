/**
 * Email configuration for the Event Ticketing System.
 *
 * Centralizes all SMTP/email settings used for sending
 * booking confirmations, ticket notifications, etc.
 */

const config = {
    // SMTP settings
    host: process.env.SMTP_HOST || 'smtp.example.com',
    port: process.env.SMTP_PORT || 587,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for 587
    auth: {
        user: process.env.SMTP_USER || 'your-email@example.com',
        pass: process.env.SMTP_PASS || 'your-email-password',
    },

    // Default sender
    from: process.env.EMAIL_FROM || 'Event Ticketing <noreply@example.com>',

    // Email templates (subjects)
    subjects: {
        bookingConfirmation: 'Your Event Ticket Booking Confirmation',
        bookingCancelled: 'Your Event Ticket Booking Cancelled',
        eventReminder: 'Upcoming Event Reminder',
    },
};

module.exports = config;