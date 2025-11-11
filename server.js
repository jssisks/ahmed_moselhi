const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); // ← أضف السطر ده

const app = express();
const port = 3000;

app.use(cors()); // ← أضف السطر ده لتفعيل CORS
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.post('/login', (req, res) => {
  const { username, password } = req.body;
  console.log('يوزر جديد سجل:');
  console.log('اسم المستخدم:', username);
  console.log('كلمة المرور:', password);
  res.send('تم استلام البيانات بنجاح');
});

app.listen(port, '0.0.0.0', () => {
  console.log(`السيرفر شغال على http://localhost:${port}`);
});