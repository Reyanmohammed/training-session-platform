const Topic = require("../models/Topic");

exports.createTopic = async (req, res) => {

  try {

    const topic = await Topic.create({
      title: req.body.title,
      description: req.body.description,
      requester: req.user.id,
    });

    res.status(201).json(topic);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

exports.getTopics = async (req, res) => {

  try {

    const topics = await Topic.find()
      .populate("requester", "name")
      .populate("speaker", "name");

    res.json(topics);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};


exports.recommendTopic = async (req, res) => {

  try {

    const topic = await Topic.findById(req.params.id);

    if (
      topic.requester.toString() === req.user.id
    ) {
      return res.status(400).json({
        message: "Cannot recommend own topic",
      });
    }

    const alreadyRecommended =
      topic.recommendations.includes(req.user.id);

    if (alreadyRecommended) {

      topic.recommendations =
        topic.recommendations.filter(
          (id) => id.toString() !== req.user.id
        );

    } else {

      topic.recommendations.push(req.user.id);
    }

    await topic.save();

    res.json(topic);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};

exports.claimTopic = async (req, res) => {

  try {

    const topic = await Topic.findById(req.params.id);

    if (topic.status !== "Open") {
      return res.status(400).json({
        message: "Topic not open",
      });
    }

    topic.status = "Claimed";

    topic.speaker = req.user.id;

    await topic.save();

    res.json(topic);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });
  }
};