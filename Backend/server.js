const dotenv = require("dotenv").config();
const app = require("../Backend/src/app");
const Connectdatabase = require("../Backend/src/config/db");
Connectdatabase();

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
