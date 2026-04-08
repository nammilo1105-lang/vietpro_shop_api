module.exports = {
    mailHost: process.env.MAIL_HOST || "smtp.ethereal.email",
    mailPort: process.env.MAIL_PORT || 465,
    mailSecure: process.env.MAIL_SECURE || true,
    mailUser: process.env.MAIL_USER || "nammilo1105@gmail.com",
    mailPass: process.env.MAIL_PASS || "ftho dzlu ebxc ejei",
    mailFrom: process.env.MAIL_FROM || "vietpro shop <nammilo1105@gmail.com>",
    mailTemplate: `${__dirname}/../src/emails/templates`
}