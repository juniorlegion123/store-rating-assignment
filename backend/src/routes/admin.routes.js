const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const controller = require("../controllers/admin.controller");

router.use(auth, role(["ADMIN"]));

router.get("/stats", controller.stats);
router.post("/user", controller.addUser);
router.post("/store", controller.addStore);

module.exports = router;
