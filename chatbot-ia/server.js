import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/chat", async (req, res) => {
  try {
    const { mensagem } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: mensagem,
    });

    res.json({
      resposta: response.text,
    });
  } catch (erro) {
    console.error(erro);

    res.status(500).json({
      resposta: "Erro ao consultar a IA.",
    });
  }
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});