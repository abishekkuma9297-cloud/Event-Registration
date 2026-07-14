const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema(
    {
        registrationId: {
            type: String,
            unique: true,
            required: true
        },

        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Student",
            required: true
        },

        event: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Event",
            required: true
        },

        paymentStatus: {
            type: String,
            enum: [
                "Pending",
                "Paid",
                "Free"
            ],
            default: "Free"
        },

        attendanceStatus: {
            type: String,
            enum: [
                "Registered",
                "Present",
                "Absent"
            ],
            default: "Registered"
        },

        qrCode: {
            type: String,
            default: ""
        },

        certificateIssued: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate registration
registrationSchema.index(
    {
        student: 1,
        event: 1
    },
    {
        unique: true
    }
);

module.exports = mongoose.model("Registration", registrationSchema);