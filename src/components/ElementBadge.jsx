

const ElementBadge = ({ elemento }) => {
  const cores = {
    Flama: { bg: 'rgba(239, 68, 68, 0.2)', texto: '#ef4444', borda: '#ef4444' },
    Aqua: { bg: 'rgba(59, 130, 246, 0.2)', texto: '#3b82f6', borda: '#3b82f6' },
    Eol: { bg: 'rgba(16, 185, 129, 0.2)', texto: '#10b981', borda: '#10b981' },
    Terrae: { bg: 'rgba(180, 83, 9, 0.2)', texto: '#b45309', borda: '#b45309' },
    Crelix: { bg: 'rgba(6, 182, 212, 0.2)', texto: '#06b6d4', borda: '#06b6d4' },
    Fulmen: { bg: 'rgba(168, 85, 247, 0.2)', texto: '#a855f7', borda: '#a855f7' },
    Lux: { bg: 'rgba(234, 179, 8, 0.2)', texto: '#eab308', borda: '#eab308' },
    Umbra: { bg: 'rgba(99, 102, 241, 0.2)', texto: '#6366f1', borda: '#6366f1' },
    Vitae: { bg: 'rgba(236, 72, 153, 0.2)', texto: '#ec4899', borda: '#ec4899' },
    Toxi: { bg: 'rgba(132, 204, 22, 0.2)', texto: '#84cc16', borda: '#84cc16' },
    Vis: { bg: 'rgba(244, 63, 94, 0.2)', texto: '#f43f5e', borda: '#f43f5e' },
    Inzurvitus: { bg: 'rgba(217, 70, 239, 0.2)', texto: '#d946ef', borda: '#d946ef' }
  };

  const estilo = cores[elemento] || { bg: '#333', texto: '#fff', borda: '#555' };

  return (
    <span style={{
      backgroundColor: estilo.bg,
      color: estilo.texto,
      border: `1px solid ${estilo.borda}`,
      padding: '4px 10px',
      borderRadius: '12px',
      fontSize: '12px',
      fontWeight: 'bold',
      letterSpacing: '1px',
      textTransform: 'uppercase',
      display: 'inline-block'
    }}>
      {elemento}
    </span>
  );
};

export default ElementBadge;