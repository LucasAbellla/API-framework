
import ElementBadge from './ElementBadge.jsx';

const CharacterModal = ({  personagem, onClose }) => {
  if (!personagem) return null;

  const renderStatBar = (label, value) => {
    return (
      <div style={{ marginBottom: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#8fa0b5', marginBottom: '4px' }}>
          <span>{label}</span>
          <span style={{ color: '#fff', fontWeight: 'bold' }}>{value}/100</span>
        </div>
        <div style={{ height: '8px', backgroundColor: 'rgba(9, 14, 23, 0.8)', borderRadius: '4px', overflow: 'hidden' }}>
          <div style={{
            height: '100%', width: `${value}%`, backgroundColor: '#c5a880',
            borderRadius: '4px', transition: 'width 0.5s ease-out'
          }} />
        </div>
      </div>
    );
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(5, 7, 12, 0.85)', display: 'flex', alignItems: 'center',
      justifyContent: 'center', zIndex: 1000, padding: '20px', backdropFilter: 'blur(5px)', boxSizing: 'border-box'
    }}
    onClick={onClose}
    >
      <div className="glass-panel card-animado" style={{
        borderRadius: '20px', maxWidth: '850px', width: '100%', maxHeight: '90vh',
        overflowY: 'auto', display: 'flex', flexWrap: 'wrap', position: 'relative'
      }}
      onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute', top: '15px', right: '15px', backgroundColor: 'rgba(0,0,0,0.5)',
            border: '1px solid #c5a880', color: '#c5a880', borderRadius: '50%', width: '35px',
            height: '35px', fontSize: '18px', cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center', zIndex: 10
          }}
        >
          ×
        </button>

        <div style={{ flex: '1 1 350px', height: '400px', backgroundColor: '#090e17' }}>
          <img 
            src={personagem.imagem} 
            alt={personagem.nome} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>

        <div style={{ flex: '1.2 1 400px', padding: '30px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ color: '#c5a880', fontWeight: 'bold', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {personagem.origem}
              </span>
              <ElementBadge elemento={personagem.elemento} />
            </div>
            <h2 style={{ color: '#fff', fontSize: '32px', margin: '0', fontFamily: 'Cinzel, Georgia, serif' }}>
              {personagem.nome}
            </h2>
          </div>

          <div>
            <h4 style={{ color: '#c5a880', margin: '0 0 5px 0', textTransform: 'uppercase', fontSize: '13px', letterSpacing: '1px' }}>
              Biografia & Lore
            </h4>
            <p style={{ color: '#b2c4db', fontSize: '15px', lineHeight: '1.6', margin: '0' }}>
              {personagem.descricao}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', borderTop: '1px solid rgba(197, 168, 128, 0.1)', borderBottom: '1px solid rgba(197, 168, 128, 0.1)', padding: '15px 0' }}>
            <div>
              <span style={{ color: '#8fa0b5', fontSize: '11px', display: 'block', textTransform: 'uppercase' }}>Título Oficial</span>
              <span style={{ color: '#c5a880', fontSize: '16px', fontWeight: 'bold' }}>{personagem.titulo}</span>
            </div>
            <div>
              <span style={{ color: '#8fa0b5', fontSize: '11px', display: 'block', textTransform: 'uppercase' }}>Assinatura Elemental</span>
              <span style={{ color: '#10b981', fontSize: '16px', fontWeight: 'bold' }}>{personagem.reacao_assinatura}</span>
            </div>
          </div>

          <div>
            <h4 style={{ color: '#c5a880', margin: '0 0 10px 0', textTransform: 'uppercase', fontSize: '13px', letterSpacing: '1px' }}>
              Atributos de Combate
            </h4>
            {renderStatBar("Ataque / Ofensiva", personagem.status.ataque)}
            {renderStatBar("Defesa / Resiliência", personagem.status.defesa)}
            {renderStatBar("Sinergia Elemental", personagem.status.sinergia)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CharacterModal;