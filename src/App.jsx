import { useState, useEffect } from 'react';
import personagensData from './data/personagens.json';
import FilterBar from './components/FilterBar.jsx';
import CharacterCard from './components/CharacterCard.jsx';
import CharacterModal from './components/CharacterModal.jsx';

function App() {
  const [personagens, setPersonagens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCharacter, setSelectedCharacter] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterElement, setFilterElement] = useState('todos');
  const [filterNation, setFilterNation] = useState('todos');

  useEffect(() => {
    const carregarPersonagens = async () => {
      setLoading(true);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setPersonagens(personagensData);
      setLoading(false);
    };

    carregarPersonagens();
  }, []);

  const personagensFiltrados = personagens.filter(p => {
    const matchBusca = p.nome.toLowerCase().includes(searchTerm.toLowerCase());
    const matchElemento = filterElement === 'todos' || p.elemento === filterElement;
    const matchNacao = filterNation === 'todos' || p.origem === filterNation;
    return matchBusca && matchElemento && matchNacao;
  });

  return (
    <div style={{ minHeight: '100vh', color: '#fff', padding: '40px 20px', boxSizing: 'border-box' }}>
      
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Inter:wght@300;400;600&display=swap');
        
        body { 
          margin: 0; 
          background: radial-gradient(circle at 50% 0%, #1a1525 0%, #090e17 60%, #05070a 100%);
          background-attachment: fixed;
          font-family: 'Inter', sans-serif;
        }

        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: rgba(9, 14, 23, 0.5); }
        ::-webkit-scrollbar-thumb { background: linear-gradient(180deg, #c5a880, #7a5e3b); border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #d4b892; }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .card-animado {
          animation: fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }

        .glass-panel {
          background: rgba(22, 29, 42, 0.6) !important;
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(197, 168, 128, 0.15) !important;
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3) !important;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        <header style={{ textAlign: 'center', marginBottom: '40px', borderBottom: '2px solid rgba(197, 168, 128, 0.15)', paddingBottom: '30px' }}>
          <h1 style={{ 
            fontFamily: 'Cinzel, Georgia, serif', 
            fontSize: '3.2rem', 
            color: '#c5a880', 
            margin: '0 0 10px 0',
            letterSpacing: '2px',
            textShadow: '0 0 15px rgba(197, 168, 128, 0.3)'
          }}>
            Compêndio de Gionyyl
          </h1>
        </header>

        <FilterBar 
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterElement={filterElement}
          setFilterElement={setFilterElement}
          filterNation={filterNation}
          setFilterNation={setFilterNation}
        />

        {loading ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '300px' }}>
            <div style={{ border: '4px solid rgba(197, 168, 128, 0.1)', borderTop: '4px solid #c5a880', borderRadius: '50%', width: '50px', height: '50px', animation: 'spin 1s linear infinite' }} />
            <p style={{ marginTop: '20px', color: '#c5a880', fontWeight: 'bold', letterSpacing: '1px' }}>Sincronizando banco de dados...</p>
          </div>
        ) : (
          <>
            {personagensFiltrados.length === 0 ? (
              <div className="glass-panel" style={{ textAlign: 'center', padding: '60px 20px', borderRadius: '12px' }}>
                <h3 style={{ color: '#c5a880', margin: '0 0 10px 0' }}>Nenhum herói encontrado</h3>
                <p style={{ color: '#8fa0b5', margin: 0 }}>Tente reajustar seus critérios de busca de elementos ou nações.</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '30px' }}>
                {personagensFiltrados.map((personagem) => (
                  <CharacterCard 
                    key={personagem.id} 
                    personagem={personagem} 
                    onVerDetalhes={setSelectedCharacter}
                  />
                ))}
              </div>
            )}
          </>
        )}

        {selectedCharacter && (
          <CharacterModal 
            personagem={selectedCharacter}
            onClose={() => setSelectedCharacter(null)}
          />
        )}

        <footer style={{ marginTop: '60px', borderTop: '1px solid rgba(197, 168, 128, 0.15)', paddingTop: '20px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '15px', color: '#8fa0b5', fontSize: '14px' }}>
          <div>
            <span>Lucas A. Abella Macedo</span>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;