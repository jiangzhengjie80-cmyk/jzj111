const { readLocalizedCollection, CORS_HEADERS } = require("./shared");

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", CORS_HEADERS["Access-Control-Allow-Origin"]);
  
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  
  try {
    const movies = await readLocalizedCollection();
    res.json({ movies });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
