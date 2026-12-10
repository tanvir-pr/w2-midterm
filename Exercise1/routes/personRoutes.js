const express = require("express");
const router = express.Router();
const controller = require("../controllers/personController");

router.get("/", controller.index);
router.get("/newperson", controller.newForm);
router.post("/insert", controller.insert);
router.get("/modify/:id", controller.editForm);
router.post("/update/:id", controller.update);
router.get("/delete/:id", controller.remove);

module.exports = router;
