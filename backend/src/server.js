import 'dotenv/config';
import app from './app.js'; // Note: You must include the .js extension in ESM!

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`NEBULA API running on port ${PORT}`));