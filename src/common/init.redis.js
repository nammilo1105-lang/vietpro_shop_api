const {createClient} = require("redis")

const client = createClient({
  username: "default",
  password: "sLF61SJ8POTAomFew9X02bjmgKCAf7IQ",
  socket: {
    host: "redis-12243.c91.us-east-1-3.ec2.cloud.redislabs.com",
    port: 12243,
  },
});

client
  .on("error", (err) => console.log("Redis Client Error", err))
  .on("connect", () => console.log("redis connected"));

client.connect();
module.exports = client

// await client.set('foo', 'bar');
// const result = await client.get('foo');
// console.log(result)  // >>> bar
