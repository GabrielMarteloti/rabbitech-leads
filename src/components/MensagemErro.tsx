interface MensagemErroProps {
  mensagem: string;
  onTentarDeNovo: () => void;
}

export function MensagemErro({ mensagem, onTentarDeNovo }: MensagemErroProps) {
  return (
    <div className="erro" role="alert">
      <p>{mensagem}</p>
      <button type="button" onClick={onTentarDeNovo}>
        Tentar de novo
      </button>
    </div>
  );
}
