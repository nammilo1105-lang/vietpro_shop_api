

const badWord = ["tục", "bậy"];
module.exports = (req, res, next) => {
    if(req.body.content) {
        for (let word of badWord) {
            const regex = new RegExp(word, "gi");
            req.body.content = req.body.content.replace(regex, "***")
        }
    }
    next()
};