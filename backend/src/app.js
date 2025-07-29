const express = require('express');
const app = express();
const PORT = 5000;
const cors = require('cors');
const allowedOrigins = ['http://localhost:5173'];

// global middleware
// app.use(cookieParser());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
  })
);
app.use(express.json());

// global route
// app.use('/api', apiRoutes);

// error handler
// app.use(errorHandler);

// sinkronisasi database dan jalankan server setelahnya
// syncDatabase()
//   .then(() => {
//     app.listen(PORT, () => {
//       console.log(`server running in http://localhost:${PORT}`);
//     });
//   })
//   .catch((err) => {
//     console.log('gagal sinkronisasi database', err);
//   });

app.listen(PORT, () => {
  console.log(`server running in http://localhost:${PORT}`);
});
