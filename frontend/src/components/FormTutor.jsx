import { useEffect, useState } from 'react';
import Campo from './Campo.jsx';

// Formulário controlado: cada campo mora no estado.
// Quem decide se o cadastro deu certo é o App (onCadastrar); o erro volta pela prop erro.
export default function FormTutor({ onCadastrar, erro }) {
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const [telefone, setTelefone] = useState('');

  // Quando aparece um erro, o foco vai para o campo que precisa ser corrigido.
  useEffect(() => {
    if (erro) document.getElementById(`tutor-${erro.campo}`)?.focus();
  }, [erro]);

  function handleSubmit(evento) {
    evento.preventDefault();
    const deuCerto = onCadastrar({ nome, cpf, telefone });
    if (deuCerto) {
      setNome('');
      setCpf('');
      setTelefone('');
    }
  }

  const erroDo = (campo) => (erro?.campo === campo ? erro.texto : null);

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Campo
        id="tutor-nome"
        rotulo="Nome"
        type="text"
        autoComplete="name"
        value={nome}
        onChange={(evento) => setNome(evento.target.value)}
        erro={erroDo('nome')}
      />
      <Campo
        id="tutor-cpf"
        rotulo="CPF"
        type="text"
        inputMode="numeric"
        placeholder="000.000.000-00"
        value={cpf}
        onChange={(evento) => setCpf(evento.target.value)}
        erro={erroDo('cpf')}
      />
      <Campo
        id="tutor-telefone"
        rotulo="Telefone (opcional)"
        type="tel"
        autoComplete="tel"
        placeholder="(83) 99999-0000"
        value={telefone}
        onChange={(evento) => setTelefone(evento.target.value)}
        erro={erroDo('telefone')}
      />
      <button type="submit" className="btn btn-primary">Cadastrar tutor</button>
    </form>
  );
}
