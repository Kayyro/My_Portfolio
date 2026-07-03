import './FilterButton.scss';

function FilterButton({ label, isActive, onClick }) {
  return (
    <button
      type="button"
      className={`filter-btn ${isActive ? 'filter-btn--active' : ''}`}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

export default FilterButton;