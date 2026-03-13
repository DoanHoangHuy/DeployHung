const express = require('express');
const cors = require('cors');
require('dotenv').config();
const userRouters = require('./routes/userRoute');

const app = express();

app.use(cors()); //Dùng cors để cho phép FE gọi API thoải mái

app.use(express.json()); //Đọc json từ body request

app.use('/users', userRouters);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server đang chạy ở cổng ${PORT}`);
});