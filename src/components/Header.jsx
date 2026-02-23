export default function Header({ search, setSearch }) {
    return (
        <header className="header">
            <h1>Школа йоги та медитації</h1>
            <input
                type="text"
                placeholder="Пошук подій..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />
        </header>
    )
}