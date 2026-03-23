import { useState, useEffect, useCallback } from "react";

function News({ category }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const fetchData = useCallback((query = "") => {
    setError("");

    let url;
    if (query) {
      url = `https://newsapi.org/v2/everything?q=${query}&from=2024-03-20&sortBy=publishedAt&apiKey=852744e4910741c28bf85b8d6e4ac959`;
    } else {
      url = `https://newsapi.org/v2/top-headlines?category=${category}&country=us&apiKey=852744e4910741c28bf85b8d6e4ac959`;
    }

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "ok") {
          setNews(data.articles || []);
        } else {
          setError(data.message || "Failed to load news");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load the news");
        setLoading(false);
      });
  }, [category]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    fetchData();
  }, [fetchData]);

  const handleSearch = () => {
    if (search.trim() !== "") {
      setLoading(true);
      fetchData(search);
    }
  };

  if (loading) return <h2 className="text-center text-xl mt-8">Loading...</h2>;
  if (error) return <h2 className="text-center text-xl mt-8 text-red-500">{error}</h2>;

  return (
    <div className="container mx-auto p-4">
      <h3 className="text-2xl font-bold mb-4">Latest News</h3>

      <div className="mb-4 flex">
        <input
          type="text"
          placeholder="Search News..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 p-2 border border-gray-300 rounded-l"
        />
        <button 
          onClick={handleSearch}
          className="px-4 py-2 bg-blue-500 text-white rounded-r hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {news.length === 0 ? (
        <p className="text-center text-gray-500">No news available.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {news.map((article, index) => (
            <div key={article.url || index} className="bg-white rounded-lg shadow-md p-4">
              {article.urlToImage && (
                <img 
                  src={article.urlToImage} 
                  alt={article.title} 
                  className="w-full h-48 object-cover rounded mb-4" 
                />
              )}
              <h2 className="text-xl font-bold mb-2">{article.title || 'No Title'}</h2>
              <p className="text-gray-700 mb-4">{article.description || 'No Description'}</p>
              <p className="text-sm text-gray-500 mb-2">
                By {article.author || 'Unknown'} on {new Date(article.publishedAt).toLocaleDateString()}
              </p>
              <a 
                href={article.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-blue-500 hover:underline"
              >
                Read more
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default News;