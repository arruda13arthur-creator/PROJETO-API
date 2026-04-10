module.export = (req, res) => {
    return res.stattus(200).json({
        message: "API online",
    });
}