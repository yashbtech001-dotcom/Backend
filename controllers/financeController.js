const Finance = require("../models/Finance");

exports.createFinance = async (req, res) => {
    try {
        const { amount, type, category, date, notes } = req.body;

        const finance = await Finance.create({
            amount,
            type,
            category,
            date,
            notes,
            createdBy: req.user.id
        });

        res.status(201).json(finance);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getFinances = async (req, res) => {

    try {

        const { type, category, date, page = 1, limit = 10 } = req.query;

        let filter = {};

        if (type) filter.type = type;
        if (category) filter.category = category;
        if (date) filter.date = date;

        const finances = await Finance.find(filter)
            .skip((page - 1) * limit)
            .limit(Number(limit))
            .sort({ date: -1 });

        res.json(finances);

    } catch (error) {

        res.status(500).json({ message: error.message });
    }
};

exports.updateFinance = async (req, res) => {

    try {

        const finance = await Finance.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(finance);

    } catch (error) {

        res.status(500).json({ message: error.message });
    }
};

exports.deleteFinance = async (req, res) => {

    try {

        await Finance.findByIdAndDelete(req.params.id);

        res.json({ message: "Finance record deleted" });

    } catch (error) {

        res.status(500).json({ message: error.message });
    }
};