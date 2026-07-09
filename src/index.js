// si-didy-cascade-api · Express HTTP wrapper around si-didy-cascade-sdk · MIT · AI-Native Solutions
import express from 'express';

const app = express();
app.use(express.json({ limit: '10mb' }));

app.get('/health', (_req, res) => res.json({ ok: true, tool: 'si-didy-cascade', version: '1.0.0' }));

app.post('/fmtMs', async (req, res) => {
  try {
    const { fmtMs } = await import('@ai-native-solutions/si-didy-cascade-sdk');
    const out = typeof fmtMs === 'function' ? await fmtMs(req.body) : { error: 'fmtMs not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/renderStats', async (req, res) => {
  try {
    const { renderStats } = await import('@ai-native-solutions/si-didy-cascade-sdk');
    const out = typeof renderStats === 'function' ? await renderStats(req.body) : { error: 'renderStats not callable' };
    res.json(out);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('si-didy-cascade-api listening on :' + PORT));
