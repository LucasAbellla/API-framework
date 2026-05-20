import ElementBadge from './ElementBadge.jsx';

const CharacterCard = ({ personagem, onVerDetalhes }) => {
  return (
    <div 
      className="card-animado glass-panel"
      style={{
        borderRadius: '16px',
        overflow: 'hidden',
        transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
        cursor: 'pointer',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        animationDelay: `${personagem.id * 0.1}s`
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
        e.currentTarget.style.boxShadow = '0 12px 28px rgba(197, 168, 128, 0.2)';
        e.currentTarget.style.borderColor = 'rgba(197, 168, 128, 0.5)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = '0 8px 32px 0 rgba(0, 0, 0, 0.3)';
        e.currentTarget.style.borderColor = 'rgba(197, 168, 128, 0.15)';
      }}
      onClick={() => onVerDetalhes(personagem)}
    >
      <div style={{ height: '240px', overflow: 'hidden', position: 'relative', backgroundColor: '#090e17' }}>
        <img
          src={personagem.imagem}
          alt={personagem.nome}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', top: '12px', right: '12px' }}>
          <ElementBadge elemento={personagem.elemento} />
        </div>
      </div>

      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <div style={{ fontSize: '12px', color: '#c5a880', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '4px', letterSpacing: '1px' }}>
          {personagem.origem}
        </div>
        <h3 style={{ color: '#fff', fontSize: '20px', margin: '0 0 10px 0', fontFamily: 'Cinzel, Georgia, serif' }}>
          {personagem.nome}
        </h3>
        <p style={{ color: '#8fa0b5', fontSize: '14px', margin: '0 0 15px 0', flexGrow: 1, lineHeight: '1.4' }}>
          {personagem.descricao.substring(0, 95)}...
        </p>

        <div style={{ borderTop: '1px solid rgba(197, 168, 128, 0.1)', paddingTop: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <span style={{ color: '#8fa0b5', fontSize: '11px', display: 'block', textTransform: 'uppercase' }}>Título</span>
            <span style={{ color: '#c5a880', fontSize: '13px', fontWeight: 'bold' }}>
              {personagem.titulo}
            </span>
          </div>
          <button style={{ 
            background: 'linear-gradient(45deg, transparent, rgba(197, 168, 128, 0.1))', 
            border: '1px solid #c5a880', 
            color: '#c5a880', 
            padding: '6px 16px', 
            borderRadius: '8px', 
            fontSize: '12px', 
            fontWeight: 'bold',
            textTransform: 'uppercase',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = '#c5a880'; e.currentTarget.style.color = '#090e17'; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = 'linear-gradient(45deg, transparent, rgba(197, 168, 128, 0.1))'; e.currentTarget.style.color = '#c5a880'; }}
          >
            Ficha
          </button>
        </div>
      </div>
    </div>
  );
};

export default CharacterCard;