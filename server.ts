import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route: Server-side Gemini intelligence proxy
  app.post("/api/gemini/analyze", async (req, res) => {
    try {
      const { province, historyData } = req.body;
      if (!province || !historyData) {
        res.status(400).json({ error: "Missing province or historyData" });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        res.status(500).json({ error: "GEMINI_API_KEY is not configured on the server." });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const dataString = historyData.map((d: any) => 
        `- ${d.year}年: 年降雨量 💦 ${d.rainfall} mm | 农作物受灾 🌾 ${d.affected} 千公顷 | 农作物绝收 🍂 ${d.destroyed} 千公顷 | 房屋倒塌 🏠 ${d.collapsed} 万间`
      ).join("\n");

      // Professional analysis prompt framing
      const prompt = `您是资深的气象科学与减灾管理专家。请根据以下【${province}】省份 2019-2024 年的实测数据，提供一份深度降雨洪涝关系科研级分析：

省份历史观测：
${dataString}

请撰写一份 Markdown 格式的专业简明报告，要求：
1. **雨洪关联逻辑**：深度剖析降水量波动与灾害损失（受灾面积、房屋倒塌）之间的耦合紧密程度。指出是否存在明显的“滞后效应”、“突变阈值”或“复合型损失”。
2. **韧性强弱测度**：评估该地区在应对极端降雨（比如降雨量接近或超过 1500mm，或特定干燥/湿润省份的阈值）时的基建工程、农田排灌及社会防灾基础设施的抗灾韧性表现。
3. **治本防御对策**：针对该省数据中显现的核心痛点（例如，农田连年遭受强绝收；或是房屋倒塌基数偏高），提供 2 条切合该省地理环境（如山地、平原、沿海）与经济特征的精准减灾避险长效战略。

注意：
- 严格遵循专业、精炼的学者语调，不讲客套话、假话。
- 排版美观高档，适度使用小标题及数据引用来佐证论点。`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
      });

      res.json({ analysis: response.text });
    } catch (error: any) {
      console.error("Express server Gemini API error:", error);
      res.status(500).json({ error: error.message || "Failed to process analytical request" });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Vite development middleware vs Static Production bundle server
  if (process.env.NODE_ENV !== "production") {
    console.log("Loading Vite in development mode...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving build outputs in production mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Environmental Server Manager] Dispatching at http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Critical: Failed to boot micro-service backend:", err);
});
