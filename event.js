const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true
        },

        category: {
            type: String,
            enum: [
                "Technical",
                "Workshop",
                "Seminar",
                "Cultural",
                "Sports",
                "Other"
            ],
            default: "Technical"
        },

        venue: {
            type: String,
            required: true
        },

        date: {
            type: Date,
            required: true
        },

        startTime: {
            type: String,
            required: true
        },

        endTime: {
            type: String,
            required: true
        },

        registrationDeadline: {
            type: Date,
            required: true
        },

        maxParticipants: {
            type: Number,
            default: 100
        },

        registrationFee: {
            type: Number,
            default: 0
        },

        bannerImage: {
            type: String
        },

        organizer: {
            type: String,
            required: true
        },

        status: {
            type: String,
            enum: [
                "Upcoming",
                "Open",
                "Closed",
                "Completed"
            ],
            default: "Upcoming"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Event", eventSchema);