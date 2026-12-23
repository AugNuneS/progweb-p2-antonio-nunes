import { formatarCpf, formatarTelefone } from '../services/tutorRegras.js';

// Uma linha da tabela. Só lê o tutor recebido; para remover, avisa o pai com onRemover.
export default function ItemTutor({ tutor, onRemover }) {
  return (
    <tr>
      <td>{tutor.nome}</td>
      <td className="text-nowrap">{formatarCpf(tutor.cpf)}</td>
      <td className="text-nowrap">{formatarTelefone(tutor.telefone)}</td>
      <td className="text-end">
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() => onRemover(tutor)}
        >
          Remover
          {/* Problema 5 do relatório: o leitor de tela diz qual tutor vai ser removido. */}
          <span className="visually-hidden"> {tutor.nome}</span>
        </button>
      </td>
    </tr>
  );
}
