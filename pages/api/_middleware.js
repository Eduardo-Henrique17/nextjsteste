import Cors from 'cors';

// Inicializando o middleware CORS
const cors = Cors({
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  origin: 'http://localhost:3000', // Permite que o frontend do Next.js acesse a API
});

// Função para executar o middleware
const runMiddleware = (req, res, fn) =>
  new Promise((resolve, reject) => {
    fn(req, res, (result) => {
      if (result instanceof Error) {
        return reject(result);
      }
      return resolve(result);
    });
  });

export default async function handler(req, res) {
  // Executando o middleware
  await runMiddleware(req, res, cors);

  // Sua lógica da API
  res.json({ message: 'Hello from API with CORS enabled!' });
}
