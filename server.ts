import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Add middleware to parse JSON
  app.use(express.json());

  // API constraints check
  const apiKey = process.env.COINMARKETCAP_API_KEY || 'd138c15bdc5e4c83b84a90eb75fc6995'; // Using user's provided key as fallback
  
  // Endpoint to fetch latest crypto prices
  app.get("/api/crypto", async (req, res) => {
    try {
      // Free tier allows listing latest
      const response = await fetch("https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?limit=20&convert=USD", {
        headers: {
          'X-CMC_PRO_API_KEY': apiKey,
          'Accept': 'application/json'
        }
      });
      
      const data = await response.json();
      
      if (!response.ok) {
        return res.status(response.status).json({ error: data.status?.error_message || 'Failed to fetch from CoinMarketCap' });
      }

      res.json(data.data);
    } catch (error) {
      console.error('Error fetching crypto data:', error);
      res.status(500).json({ error: 'Internal server error while fetching crypto data' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
