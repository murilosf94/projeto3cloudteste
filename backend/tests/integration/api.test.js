const request = require('supertest');
const { app, db } = require('../../index');

const queryAsync = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, results) => {
      if (err) return reject(err);
      resolve(results);
    });
  });

describe('Testes de Integração - API StonePedia + MySQL', () => {
  beforeAll(async () => {
    await queryAsync(
      'CREATE TABLE IF NOT EXISTS gemas (id INT AUTO_INCREMENT PRIMARY KEY, nome VARCHAR(50), cor VARCHAR(50));'
    );
    await queryAsync('DELETE FROM gemas;');
    await queryAsync(
      "INSERT INTO gemas (nome, cor) VALUES ('Rubi', 'Vermelho'), ('Esmeralda', 'Verde');"
    );
  });

  afterAll(async () => {
    await new Promise((resolve) => db.end(() => resolve()));
  });

  test('1. GET /gemas deve retornar 200 e a lista de gemas cadastradas no MySQL', async () => {
    const res = await request(app).get('/gemas');

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThanOrEqual(2);
    expect(res.body.some((g) => g.nome === 'Rubi')).toBe(true);
  });

  test('2. POST /gemas deve persistir uma nova gema formatada no MySQL', async () => {
    const postRes = await request(app)
      .post('/gemas')
      .send({ nome: '  safira ', cor: ' aZul ' });

    expect(postRes.statusCode).toBe(201);

    const getRes = await request(app).get('/gemas');
    const safira = getRes.body.find((g) => g.nome === 'Safira' && g.cor === 'Azul');
    expect(safira).toBeDefined();
  });

  test('3. DELETE /gemas/:id deve remover a gema do MySQL', async () => {
    const antes = await request(app).get('/gemas');
    const gemaParaDeletar = antes.body.find((g) => g.nome === 'Safira');
    expect(gemaParaDeletar).toBeDefined();

    const delRes = await request(app).delete(`/gemas/${gemaParaDeletar.id}`);
    expect(delRes.statusCode).toBe(200);

    const depois = await request(app).get('/gemas');
    const aindaExiste = depois.body.find((g) => g.id === gemaParaDeletar.id);
    expect(aindaExiste).toBeUndefined();
  });
});