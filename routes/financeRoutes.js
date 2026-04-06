const express = require("express");
const router = express.Router();

const {
    createFinance,
    getFinances,
    updateFinance,
    deleteFinance
} = require("../controllers/financeController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post("/",
    auth,
    role(["admin"]),
    createFinance
);

router.get("/",
    auth,
    role(["admin", "analyst"]),
    getFinances
);

router.put("/:id",
    auth,
    role(["admin"]),
    updateFinance
);

router.delete("/:id",
    auth,
    role(["admin"]),
    deleteFinance
);

module.exports = router;