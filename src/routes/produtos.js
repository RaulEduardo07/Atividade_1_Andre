import { Router } from 'express';

const router = Router();


let produtos = [

];
let nextId = 1;

function isValidIdParam(req, res, next) {
  const { id } = req.params;
  const idNum = Number(id);
  if (!Number.isInteger(idNum) || idNum <= 0) {
    return res.status(400).json({ error: 'ID inválido (deve ser um inteiro positivo)' });
  }
  req.idNum = idNum;
  next();
}

function findIndexById(id) {
  return produtos.findIndex(p => p.id === id);
}

function validateBodyCreate(req, res, next) {
  const { nome, preco } = req.body;
  if (typeof nome !== 'string' || nome.trim().length === 0) {
    return res.status(400).json({ error: 'Campo "nome" é obrigatório e deve ser string não vazia' });
  }
  if (typeof preco !== 'number' || Number.isNaN(preco)) {
    return res.status(400).json({ error: 'Campo "preco" é obrigatório e deve ser numérico' });
  }
  if (preco < 0) {
    return res.status(400).json({ error: 'Campo "preco" deve ser >= 0' });
  }
  next();
}

function validateBodyPut(req, res, next) {
  const { nome, preco } = req.body;
  if (typeof nome !== 'string' || nome.trim().length === 0) {
    return res.status(400).json({ error: 'Campo "nome" é obrigatório e deve ser string não vazia' });
  }
  if (typeof preco !== 'number' || Number.isNaN(preco)) {
    return res.status(400).json({ error: 'Campo "preco" é obrigatório e deve ser numérico' });
  }
  if (preco < 0) {
    return res.status(400).json({ error: 'Campo "preco" deve ser >= 0' });
  }
  next();
}

function validateBodyPatch(req, res, next) {
  const { nome, preco } = req.body;

  if (nome !== undefined) {
    if (typeof nome !== 'string' || nome.trim().length === 0) {
      return res.status(400).json({ error: 'Se informado, "nome" deve ser string não vazia' });
    }
  }
  if (preco !== undefined) {
    if (typeof preco !== 'number' || Number.isNaN(preco)) {
      return res.status(400).json({ error: 'Se informado, "preco" deve ser numérico' });
    }
    if (preco < 0) {
      return res.status(400).json({ error: '"preco" deve ser >= 0' });
    }
  }
  next();
}

router.post('/', validateBodyCreate, (req, res) => {
  const { nome, preco } = req.body;
  const novo = { id: nextId++, nome: nome.trim(), preco };
  produtos.push(novo);

  res.status(201)
     .location(`/produtos/${novo.id}`)
     .json(novo);
});

router.get('/', (req, res) => {
  res.json(produtos);
});

router.get('/:id', isValidIdParam, (req, res) => {
  const idx = findIndexById(req.idNum);
  if (idx === -1) {
    return res.status(404).json({ error: 'Produto não encontrado' });
  }
  res.json(produtos[idx]);
});

router.put('/:id', isValidIdParam, validateBodyPut, (req, res) => {
  const idx = findIndexById(req.idNum);
  if (idx === -1) {
    return res.status(404).json({ error: 'Produto não encontrado' });
  }
  const { nome, preco } = req.body;
  produtos[idx] = { id: req.idNum, nome: nome.trim(), preco };
  res.json(produtos[idx]);
});

router.patch('/:id', isValidIdParam, validateBodyPatch, (req, res) => {
  const idx = findIndexById(req.idNum);
  if (idx === -1) {
    return res.status(404).json({ error: 'Produto não encontrado' });
  }

  const atual = produtos[idx];
  const { nome, preco } = req.body;

  if (nome !== undefined) atual.nome = nome.trim();
  if (preco !== undefined) atual.preco = preco;

  res.json(atual);
});

router.delete('/:id', isValidIdParam, (req, res) => {
  const idx = findIndexById(req.idNum);
  if (idx === -1) {
    return res.status(404).json({ error: 'Produto não encontrado' });
  }
  produtos.splice(idx, 1);

  res.status(204).send();
});

export default router;
