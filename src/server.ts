// src/server.ts
import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import axios from 'axios';

const app = express();
const port = 3000;

app.use(bodyParser.json());

// Enable CORS for all routes
app.use(cors());

app.get('/', (_req, res) => {
  const codespaceName = process.env.CODESPACE_NAME;
  const forwardingDomain = process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN;

  if (codespaceName && forwardingDomain) {
    const clientUrl = `https://${codespaceName}-8080.${forwardingDomain}`;
    res.redirect(clientUrl);
    return;
  }

  res.status(200).send('API server is running. Open the frontend on port 8080.');
});

app.post('/ollama', async (req, res) => {
    const ollamaResponse = await axios.post('http://localhost:11434/api/generate', {
        model: "mistral",
        prompt: req.body.message,
        context: req.body.context,
        stream: false
    });
    res.json({ message: ollamaResponse.data.response, context: ollamaResponse.data.context });
});

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

