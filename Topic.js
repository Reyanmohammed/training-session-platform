const mongoose = require("mongoose");

const topicSchema = new mongoose.Schema({

  title: {
    type: String,
    required: true,
  },

  description: {
    type: String,
    required: true,
  },

  requester: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  speaker: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null,
  },

  status: {
    type: String,
    enum: [
      "Open",
      "Claimed",
      "Scheduled",
      "Completed",
      "Cancelled",
    ],
    default: "Open",
  },

  recommendations: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],

  scheduledAt: Date,

  duration: Number,

  location: String,

  capacity: Number,

}, {
  timestamps: true,
});

module.exports = mongoose.model(
  "Topic",
  topicSchema
);