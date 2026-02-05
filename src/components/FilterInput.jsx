export const FilterInput = ({ value, onChange, placeholder }) => (
    <input 
        placeholder={placeholder} 
        value={value} 
        onChange={onChange}
        aria-label={placeholder}
        style={{margin: '0 5px', width: 150,height: 13}}
    />
);
