const express = require('express');
const app = express();
const PORT = 3000;
app.get('/status', (req, res) => {
res.json({ state: 'operational', layer: 'node' });
});
app.listen(PORT, () => console.log(`Listening on ${PORT}`));
