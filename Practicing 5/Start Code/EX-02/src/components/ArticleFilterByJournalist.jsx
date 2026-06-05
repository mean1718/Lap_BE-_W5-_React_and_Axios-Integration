import { useEffect, useState } from "react";

export default function ArticleFilterByJournalist() {
  const [articles, setArticles] = useState([]);
  const [filteredArticles, setFilteredArticles] = useState([]);
  const [journalists, setJournalists] = useState([]);
  const [selectedJournalist, setSelectedJournalist] = useState("");
  useEffect(() => {
    fetchArticles();
    fetchJournalists();
  }, []);

  const fetchArticles = async () => {
    // Fetch articles from the API
    const response = await fetch("http://localhost:5000/articles");
    const data = await response.json();
    setArticles(data);
    setFilteredArticles(data);
  };

  const fetchJournalists = async () => {
    // Fetch journalists from the API
    const response = await fetch("http://localhost:5000/journalists");
    const data = await response.json();
    setJournalists(data);
  };

  const applyFilters = () => {
    if (!selectedJournalist) {
      setFilteredArticles(articles);
      return;
    }

    setFilteredArticles(
      articles.filter(
        (article) => String(article.journalistId) === selectedJournalist,
      ),
    );
  };

  const resetFilters = () => {
    setSelectedJournalist("");
    setFilteredArticles(articles);
  };

  return (
    <div>
      <h2>Articles</h2>
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px" }}>
        <label htmlFor="journalistFilter">Filter by Journalist:</label>
        <select
          id="journalistFilter"
          value={selectedJournalist}
          onChange={(e) => setSelectedJournalist(e.target.value)}
        >
          <option value="">All Journalists</option>
          {/* Options for journalists */}
          {journalists.map((journalist) => (
            <option key={journalist.id} value={journalist.id}>
              {journalist.name}
            </option>
          ))}
        </select>

        <button
          onClick={() => {
            // Logic to apply filters
            {
              applyFilters();
            }
          }}
        >
          Apply Filters
        </button>
        <button
          onClick={() => {
            // Logic to reset filters
            {
              resetFilters();
            }
          }}
        >
          Reset Filters
        </button>
      </div>

      <ul>
        {filteredArticles.map((article) => (
          <li key={article.id}>
            <strong>{article.title}</strong> <br />
            <small>
              By Journalist #{article.journalistId} | Category #
              {article.categoryId}
            </small>
            <br />
            <button disabled>Delete</button>
            <button disabled>Update</button>
            <button disabled>View</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
