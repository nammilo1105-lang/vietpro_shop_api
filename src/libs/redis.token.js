const tokenModel = require("../apps/models/tokens")
const {jwtDecode} = require("jwt-decode")
const client = require("../common/init.redis")
exports.addTokenBacklist = async (customerId) => {
    const token = await tokenModel.findOne({customerId})
    if(!token) {
        const error = new Error("no token found this customer")
        error.statusError = 404;
        throw error;
    }
    const {accessToken, refreshToken} = token
    // accessToken
    const decodeAccessToken = jwtDecode(accessToken)
    if(decodeAccessToken.exp > Date.now() / 1000) {
        await client.set(`tb_${accessToken}`, "revoked", {
            EXAT: decodeAccessToken.exp
        })
    }
    // refresh token
    const decodeRefreshToken = jwtDecode(refreshToken)
    if(decodeRefreshToken.exp > Date.now() / 1000) {
        await client.set(`tb_${refreshToken}`, "revoked", {
            EXAT: decodeRefreshToken.exp
        })
    }
}