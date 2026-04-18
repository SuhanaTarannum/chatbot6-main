app.post('/api/predict', (req, res) => {
  console.log("REQUEST RECEIVED:", req.body);

  const { rank, category, gender, year, top_n } = req.body;

  console.log("TOTAL ROWS:", rows.length);

  const cat = String(category).toUpperCase();
  const gen = String(gender).toUpperCase();
  const yr = Number(year);

  const filtered = rows.filter(r =>
    String(r.Category).trim().toUpperCase() === cat &&
    String(r.Gender).trim().toUpperCase() === gen &&
    Number(r.Year) === yr
  );

  console.log("FILTERED ROWS:", filtered.length);

  const eligible = filtered.filter(r =>
    r.Closing_Rank >= Number(rank)
  );

  console.log("ELIGIBLE ROWS:", eligible.length);

  eligible.sort((a, b) => a.Closing_Rank - b.Closing_Rank);

  const top = eligible.slice(0, Number(top_n) || 5).map(r => ({
    college: r.College_Name,
    branch: r.Branch_Name,
    closing_rank: r.Closing_Rank
  }));

  console.log("FINAL OUTPUT:", top);

  res.json(top);
});