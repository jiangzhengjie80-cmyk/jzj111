const { searchDirectors, CORS_HEADERS } = require("../shared");

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", CORS_HEADERS["Access-Control-Allow-Origin"]);
  
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  
  try {
    const query = req.query.q || "";
    if (!query.trim()) {
      res.json({ results: [] });
      return;
    }
    const results = await searchDirectors(query.trim());
    res.json({ results });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
