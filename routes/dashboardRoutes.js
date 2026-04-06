const express = require("express");
const router = express.Router();

const {
    totalIncome,
    totalExpense,
    netBalance,
    categorySummary,
    recentActivity
} = require("../controllers/dashboardController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.get("/income",
    auth,
    role(["admin", "analyst", "viewer"]),
    totalIncome
);

router.get("/expense",
    auth,
    role(["admin", "analyst", "viewer"]),
    totalExpense
);

router.get("/balance",
    auth,
    role(["admin", "analyst", "viewer"]),
    netBalance
);

router.get("/category",
    auth,
    role(["admin", "analyst"]),
    categorySummary
);

router.get("/recent",
    auth,
    role(["admin", "analyst", "viewer"]),
    recentActivity
);

module.exports = router;