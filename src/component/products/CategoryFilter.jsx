const CategoryFilter = ({ categories, selected, onChange }) => (
  <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
    {categories.map(c => (
      <button
        key={c}
        onClick={() => onChange(c)}
        style={{
          padding: '8px 20px',
          borderRadius: '30px',
          border: 'none',
          cursor: 'pointer',
          fontSize: '13px',
          fontWeight: 600,
          background: selected === c ? 'linear-gradient(135deg,#ff9966,#ff6b35)' : 'rgba(255,255,255,0.7)',
          color: selected === c ? 'white' : '#5a3e2b',
          transition: 'all 0.2s',
        }}
      >
        {c}
      </button>
    ))}
  </div>
);

export default CategoryFilter;