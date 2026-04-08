module.exports = {
    port: process.env.PORT || "2222",
    prefixApiVersion: process.env.PREFIX_API_VERSION || "/api/v2",
    jwtAccessKey: process.env.JWT_ACCESS_KEY || "vietpro_shop_api",
    jwtRefreshKey: process.env.JWT_REFRESH_KEY || "vietpro_api",
    middlewaresTmp: `${__dirname}/../src/tmp`,
    tmpUpload: `${__dirname}/../src/public/upload/`,
    
}