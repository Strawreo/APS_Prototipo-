interface AuditToastProps {
  isOpen: boolean;
  onClose: () => void;
  acao: string;
  entidade: string;
  entidadeId: string;
  autor: string;
  sucesso: boolean;
}

export function AuditToast({ isOpen, onClose, acao, entidade, entidadeId, autor, sucesso }: AuditToastProps) {
  if (!isOpen) return null;
  return (
    <div className={`fixed bottom-4 right-4 z-50 p-4 rounded-lg shadow-lg border ${
      sucesso ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'
    } animate-in slide-in-from-bottom-4`}>
      <div className="flex items-start gap-3">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
          sucesso ? 'bg-green-600 text-white' : 'bg-red-600 text-white'
        }`}>
          {sucesso ? '✓' : '⚠'}
        </div>
        <div className="text-sm">
          <p className="font-medium text-gray-900">{sucesso ? 'Transação confirmada' : 'Erro na gravação'}</p>
          <p className="text-gray-600">{acao} • {entidade} #{entidadeId}</p>
          <p className="text-xs text-gray-500 mt-1">Autor: {autor} • ${new Date().toLocaleString()}</p>
        </div>
      </div>
      <button onClick={onClose} className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
