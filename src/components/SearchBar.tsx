type SearchBarProps = {
  onSearch: (value: string) => void;
};

function SearchBar({ onSearch }: SearchBarProps) {
  return (
    <input
      type="text"
      placeholder="Search..."
      onChange={(e) => {
        onSearch(e.target.value);
      }}
    />
  );
}

export default SearchBar;
