function Header({ category, setCategory }){

  const categories = ["general", "sports", "technology", "entertainment", "politics"];

  return (
    <div className="bg-blue-600 text-white p-4">
      <h1 className="text-3xl font-bold mb-4">News App</h1>
      <nav className="flex justify-center space-x-4">
        {categories.map(cat => (
          <a 
            key={cat} 
            href="#" 
            className={`px-4 py-2 rounded ${category === cat ? 'bg-blue-800' : 'hover:bg-blue-700'}`}
            onClick={(e) => { e.preventDefault(); setCategory(cat); }}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </a>
        ))}
      </nav>
    </div>
  )
}
export default Header;