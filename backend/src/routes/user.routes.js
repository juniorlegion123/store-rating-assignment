const router = require("express").Router();
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const controller = require("../controllers/user.controller");

router.use(auth, role(["USER"]));

router.get("/stores", controller.getStores);
router.post("/rate", controller.rateStore);

module.exports = router;
