const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

// Routes will be added above this section

app.use(notFound);

app.use(errorHandler);