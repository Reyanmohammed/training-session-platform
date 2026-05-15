const router = require("express").Router();

const auth = require("../middleware/authMiddleware");

const {
  createTopic,
  getTopics,
  recommendTopic,
  claimTopic,
} = require("../controllers/topicController");

router.post("/", auth, createTopic);

router.get("/", auth, getTopics);

router.post("/:id/recommend",
  auth,
  recommendTopic
);

router.post("/:id/claim",
  auth,
  claimTopic
);

module.exports = router;