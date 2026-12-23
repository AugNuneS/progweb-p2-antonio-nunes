// Um campo do formulário com rótulo e, se houver, a mensagem de erro logo abaixo.
// Problema 3 do relatório: o erro aparece junto do campo, e não no topo da página.
export default function Campo({ id, rotulo, erro, ...props }) {
  const idErro = `${id}-erro`;
  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">{rotulo}</label>
      <input
        id={id}
        className={`form-control${erro ? ' is-invalid' : ''}`}
        aria-invalid={erro ? 'true' : undefined}
        aria-describedby={erro ? idErro : undefined}
        {...props}
      />
      {erro && (
        <div id={idErro} className="invalid-feedback">
          {erro}
        </div>
      )}
    </div>
  );
}
