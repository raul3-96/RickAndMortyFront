export const FilterSelect = ({ value, onChange, options, placeholder }) => (
    <select 
        value={value} 
        onChange={onChange}
        aria-label={placeholder}
        style={{margin: '0 5px', width: 150,height: 25}}
    >
        {options.map((option) => (
            <option key={option.value} value={option.value}>
            {option.label}
            </option>
        ))}
    </select>
);
