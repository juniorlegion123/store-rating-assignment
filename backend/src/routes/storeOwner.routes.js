const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const controller = require("../controllers/storeOwner.controller"); 

router.get(
  "/ratings",
  auth,
  role(["STORE_OWNER"]),
  controller.myStoreRatings
);

module.exports = router;
