import ItemTutor from './ItemTutor.jsx';

export default function ListaTutores({ tutores, onRemover }) {
  if (tutores.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        Nenhum tutor ainda. Cadastre o primeiro no formulário.
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <caption className="visually-hidden">Tutores cadastrados</caption>
        <thead>
          <tr>
            <th scope="col">Nome</th>
            <th scope="col">CPF</th>
            <th scope="col">Telefone</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {tutores.map((tutor) => (
            <ItemTutor key={tutor.id} tutor={tutor} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
