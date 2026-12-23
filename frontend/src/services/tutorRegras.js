// Regras do tutor do lado do front (as mesmas do tutorService.js do Projeto 1).
// Funções puras: não conhecem React, DOM nem fetch.

export function formatarCpf(cpf) {
  return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
}

export function formatarTelefone(telefone) {
  if (!telefone) return '—';
  return telefone
    .replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3')
    .replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
}

// O erro guarda o campo que falhou, para o formulário mostrar a mensagem ao lado dele.
export function erroDeCampo(campo, mensagem) {
  const e = new Error(mensagem);
  e.campo = campo;
  return e;
}

// Limpa e valida o que veio do formulário. Se algo estiver errado, lança um Error.
export function prepararTutor({ nome, cpf, telefone }) {
  const dados = {
    nome: (nome ?? '').trim(),
    cpf: (cpf ?? '').replace(/\D/g, ''),
    telefone: (telefone ?? '').replace(/\D/g, '') || null,
  };
  if (!dados.nome) throw erroDeCampo('nome', 'Informe o nome do tutor.');
  if (dados.cpf.length !== 11) throw erroDeCampo('cpf', 'O CPF precisa ter 11 dígitos.');
  if (dados.telefone && ![10, 11].includes(dados.telefone.length)) {
    throw erroDeCampo('telefone', 'O telefone precisa ter DDD e 8 ou 9 dígitos.');
  }
  return dados;
}
