require('dotenv').config();

const connectdb = require("./config/database.js");
const app = require("./src/app.js");
const PORT = process.env.PORT || 3000;

connectdb();
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
