const express = require('express');
const app = express();
const articleRoutes = require('./routes/articles');

// תמיכה בקריאת נתוני JSON שנשלחים בגוף הבקשה (עבור יצירה ועדכון)
app.use(express.json());

// חיבור הראוטר לנתיב ה-API הראשי
app.use('/api/articles', articleRoutes);

app.listen(3000, () => {
    console.log('REST API Server is running on port 3000');
});