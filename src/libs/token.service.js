const tokenModel = require("../apps/models/tokens")
const {addTokenBacklist} = require("../libs/redis.token")
exports.storeCustomerToken = async (customerId, accessToken, refreshToken) => {
    const token = await tokenModel.findOne({customerId})
    if(token) this.deleteCustomerToken(customerId)
    await tokenModel({
        customerId,
        accessToken,
        refreshToken
    }).save()
}
exports.deleteCustomerToken = async (customerId) => {
    const token = await tokenModel.findOne({customerId})
    if(!token) {
        const error = new Error("no token found for this customer");
        error.statusError = 404;
        throw error;
    }
    // move token to redis
    addTokenBacklist(customerId)
    // delete token in database
    await tokenModel.deleteOne({customerId})
}