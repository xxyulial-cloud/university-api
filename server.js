const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const db = new sqlite3.Database('./university.db');

app.use(cors());
app.use(express.json());

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS courses (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      teacher TEXT NOT NULL,
      code TEXT NOT NULL,
      category TEXT NOT NULL
    )
  `);

  db.get('SELECT COUNT(*) AS count FROM courses', (error, row) => {
    if (error) {
      console.error('Деректер базасын оқу қатесі:', error.message);
      return;
    }

    if (row.count === 0) {
      const insert = db.prepare(
        'INSERT INTO courses (title, teacher, code, category) VALUES (?, ?, ?, ?)'
      );

      insert.run('Web-бағдарламалау фреймворктары', 'А. Есимова', 'WBF-22', 'IT және Бағдарламалау');
      insert.run('Деректер қорын басқару', 'М. Қантөреұлы', 'DBM-19', 'IT және Бағдарламалау');
      insert.run('Микроэкономика', 'Л. Мұратова', 'MIC-21', 'Экономика');

      insert.finalize();
    }
  });
});

app.get('/api/courses', (req, res) => {
  db.all('SELECT * FROM courses', (error, courses) => {
    if (error) {
      console.error('Курстарды алу қатесі:', error.message);
      return res.status(500).json({ error: 'Курстарды алу мүмкін болмады' });
    }

    res.json(courses);
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(3000, '127.0.0.1', () => {
  console.log('API сервері іске қосылды: http://localhost:3000');
});