
const FilterBar = ({
  searchTerm, setSearchTerm,
  filterElement, setFilterElement,
  filterNation, setFilterNation
}) => {
  return (
    <div className="glass-panel" style={{
      borderRadius: '12px',
      padding: '20px',
      marginBottom: '30px',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '15px',
      alignItems: 'center',
      justifyContent: 'space-between',
      width: '100%',
      boxSizing: 'border-box'
    }}>
      <div style={{ flex: '1 1 300px' }}>
        <label style={{ display: 'block', color: '#8fa0b5', fontSize: '13px', marginBottom: '6px', fontWeight: 'bold', textTransform: 'uppercase' }}>
          Pesquisar Personagem
        </label>
        <input
          type="text"
          placeholder="Ex: Lyydnon..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%', backgroundColor: 'rgba(9, 14, 23, 0.6)', border: '1px solid #2e3b4e',
            borderRadius: '6px', padding: '10px 15px', color: '#fff', fontSize: '15px', outline: 'none', boxSizing: 'border-box'
          }}
        />
      </div>

      <div style={{ flex: '1 1 180px' }}>
        <label style={{ display: 'block', color: '#8fa0b5', fontSize: '13px', marginBottom: '6px', fontWeight: 'bold', textTransform: 'uppercase' }}>
          Nação / Origem
        </label>
        <select 
          value={filterNation} 
          onChange={(e) => setFilterNation(e.target.value)}
          style={{
            width: '100%', backgroundColor: 'rgba(9, 14, 23, 0.6)', border: '1px solid #2e3b4e',
            borderRadius: '6px', padding: '10px', color: '#fff', fontSize: '15px', outline: 'none', boxSizing: 'border-box'
          }}
        >
          <option value="todos">Todas as Nações</option>
          <option value="Sur'yaal">Sur'yaal</option>
          <option value="Sui-ryong">Sui-ryong</option>
          <option value="Jinsei">Jinsei</option>
          <option value="Lîngyù">Lîngyù</option>
          <option value="Py'aporã">Py'aporã</option>
          <option value="Praetorium">Praetorium</option>
          <option value="Jövirefolnr">Jövirefolnr</option>
          <option value="Moroyva">Moroyva</option>
          <option value="Aethelos">Aethelos</option>
          <option value="Fnerhyszostzer">Fnerhyszostzer</option>
        </select>
      </div>

      <div style={{ flex: '1 1 180px' }}>
        <label style={{ display: 'block', color: '#8fa0b5', fontSize: '13px', marginBottom: '6px', fontWeight: 'bold', textTransform: 'uppercase' }}>
          Elemento Ativo
        </label>
        <select 
          value={filterElement} 
          onChange={(e) => setFilterElement(e.target.value)}
          style={{
            width: '100%', backgroundColor: 'rgba(9, 14, 23, 0.6)', border: '1px solid #2e3b4e',
            borderRadius: '6px', padding: '10px', color: '#fff', fontSize: '15px', outline: 'none', boxSizing: 'border-box'
          }}
        >
          <option value="todos">Todos os Elementos</option>
          <option value="Flama">Flama (Fogo)</option>
          <option value="Aqua">Aqua (Água)</option>
          <option value="Eol">Eol (Vento)</option>
          <option value="Terrae">Terrae (Terra)</option>
          <option value="Crelix">Crelix (Gelo)</option>
          <option value="Fulmen">Fulmen (Raio)</option>
          <option value="Lux">Lux (Luz)</option>
          <option value="Umbra">Umbra (Sombra)</option>
          <option value="Vitae">Vitae (Vitalidade)</option>
          <option value="Toxi">Toxi (Toxina)</option>
          <option value="Vis">Vis (Energia)</option>
          <option value="Inzurvitus">Inzurvitus (Realidade)</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;