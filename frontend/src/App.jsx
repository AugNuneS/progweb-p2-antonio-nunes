import { useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormTutor from './components/FormTutor.jsx';
import ListaTutores from './components/ListaTutores.jsx';
import { tutoresIniciais } from './data/tutores.js';
import { erroDeCampo, prepararTutor } from './services/tutorRegras.js';

export default function App() {
  // A lista mora aqui porque o formulário e a tabela precisam dela.
  const [tutores, setTutores] = useState(tutoresIniciais);
  const [aviso, setAviso] = useState(null); // null ou { tipo, texto }
  const [erroForm, setErroForm] = useState(null); // null ou { campo, texto }

  // Devolve true se cadastrou e false se não, para o formulário saber se pode limpar.
  function cadastrar(campos) {
    try {
      const dados = prepararTutor(campos);
      if (tutores.some((t) => t.cpf === dados.cpf)) {
        throw erroDeCampo('cpf', 'Já existe um tutor cadastrado com este CPF.');
      }
      const id = Math.max(0, ...tutores.map((t) => t.id)) + 1;
      setTutores([...tutores, { id, ...dados }]);
      setErroForm(null);
      setAviso({ tipo: 'sucesso', texto: `tutor ${dados.nome} cadastrado.` });
      return true;
    } catch (e) {
      setErroForm({ campo: e.campo ?? 'nome', texto: e.message });
      setAviso(null);
      return false;
    }
  }

  function remover(tutor) {
    if (!confirm(`Remover o tutor ${tutor.nome}? Esta ação não pode ser desfeita.`)) return;
    setTutores(tutores.filter((t) => t.id !== tutor.id));
    setAviso({ tipo: 'sucesso', texto: `tutor ${tutor.nome} removido.` });
  }

  return (
    <>
      <Cabecalho
        titulo="Clínica Veterinária · Painel"
        subtitulo="Cadastro de tutores"
      />
      <main className="container pb-4">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-form" className="h5 mb-0">Novo tutor</h2>
              </div>
              <div className="card-body">
                <FormTutor onCadastrar={cadastrar} erro={erroForm} />
              </div>
            </div>
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-lista" className="h5 mb-0">
                  Tutores ({tutores.length})
                </h2>
              </div>
              <div className="card-body">
                <ListaTutores tutores={tutores} onRemover={remover} />
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
