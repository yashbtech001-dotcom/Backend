const Finance = require("../models/Finance");

exports.totalIncome = async (req, res) => {

    const result = await Finance.aggregate([
        { $match: { type: "income" } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    res.json({ totalIncome: result[0]?.total || 0 });
};

exports.totalExpense = async (req, res) => {

    const result = await Finance.aggregate([
        { $match: { type: "expense" } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    res.json({ totalExpense: result[0]?.total || 0 });
};

exports.netBalance = async (req, res) => {

    const income = await Finance.aggregate([
        { $match: { type: "income" } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const expense = await Finance.aggregate([
        { $match: { type: "expense" } },
        { $group: { _id: null, total: { $sum: "$amount" } } }
    ]);

    const totalIncome = income[0]?.total || 0;
    const totalExpense = expense[0]?.total || 0;

    res.json({
        totalIncome,
        totalExpense,
        netBalance: totalIncome - totalExpense
    });
};

exports.categorySummary = async (req, res) => {

    const result = await Finance.aggregate([
        {
            $group: {
                _id: "$category",
                total: { $sum: "$amount" }
            }
        }
    ]);

    res.json(result);
};

exports.recentActivity = async (req, res) => {

    const recent = await Finance.find()
        .sort({ createdAt: -1 })
        .limit(5);

    res.json(recent);
};