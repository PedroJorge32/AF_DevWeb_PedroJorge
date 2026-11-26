// API REST do Gestor Financeiro Pessoal.
// Mesma base da AulaApi (Express + Mongoose + .env); só troca o modelo Aluno por Transacao.
import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import morgan from 'morgan';

const app = express();
app.use(express.json());
app.use(cors());          // libera o Angular (porta 4200) para chamar a API
app.use(morgan('dev'));   // mostra cada requisição no terminal


// Conexão com o MongoDB (igual à AulaApi: string vem do .env)
mongoose.connect(process.env.MONGODB_URI, {dbName: 'Aula'})
 .then(() => console.log('Conectando ao MongoDB'))
 .catch(err => console.error('Erro na conexão: ', err.message))


// Categorias aceitas (o front usa a mesma lista para cores e filtro)
const CATEGORIAS = ['Salário', 'Alimentação', 'Moradia', 'Transporte', 'Lazer', 'Saúde', 'Educação', 'Outros'];

// Modelo de uma movimentação financeira (entrada ou saída)
const TransacaoSchema = new mongoose.Schema({

  descricao: {type: String, required: true, trim: true, minlength: 2},
  valor: {type: Number, required: true, min: 0.01},
  tipo: {type: String, required: true, enum: ['entrada', 'saida']},
  categoria: {type: String, required: true, enum: CATEGORIAS},
  data: {type: Date, required: true}
}, {collection: 'Transacoes', timestamps: true});

const Transacao = mongoose.model('Transacoes', TransacaoSchema, 'Transacoes');

// Rota inicial
app.get('/', (req, res) => res.json({ msg: 'API rodando' }));

// Lista de categorias
app.get('/categorias', (req, res) => res.json(CATEGORIAS));

// Criar transação
app.post('/transacoes', async (req, res) => {
  try {
    const transacao = await Transacao.create(req.body);
    res.status(201).json(transacao);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Listar transações (mais recentes primeiro); aceita ?categoria=X para filtrar
app.get('/transacoes', async (req, res) => {
  const filtro = req.query.categoria ? { categoria: req.query.categoria } : {};
  const transacoes = await Transacao.find(filtro).sort({ data: -1 });
  res.json(transacoes);
});

// Saldo: soma das entradas menos soma das saídas
app.get('/saldo', async (req, res) => {
  const totais = await Transacao.aggregate([
    { $group: { _id: '$tipo', total: { $sum: '$valor' } } }
  ]);
  const entradas = totais.find(t => t._id === 'entrada')?.total || 0;
  const saidas = totais.find(t => t._id === 'saida')?.total || 0;
  res.json({ entradas, saidas, saldo: entradas - saidas });
});

// Buscar uma transação pelo id
app.get('/transacoes/:id', async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ error: 'ID inválido' });
  }
  const transacao = await Transacao.findById(req.params.id);
  if (!transacao) return res.status(404).json({ error: 'Transação não encontrada' });
  res.json(transacao);
});

// Atualizar transação
app.put('/transacoes/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const transacao = await Transacao.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true, overwrite: true }
    );
    if (!transacao) return res.status(404).json({ error: 'Transação não encontrada' });
    res.json(transacao);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Excluir transação
app.delete('/transacoes/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const transacao = await Transacao.findByIdAndDelete(req.params.id);
    if (!transacao) return res.status(404).json({ error: 'Transação não encontrada' });
    res.json({ ok: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Iniciar servidor
app.listen(process.env.PORT, () =>
  console.log(`Servidor rodando em http://localhost:${process.env.PORT}`)
);
