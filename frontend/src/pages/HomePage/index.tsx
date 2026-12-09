import { Link } from "react-router-dom";
import { useCategories } from "../../context/CategoriesContext";

function HomePage() {
  const { categories } = useCategories();
  const topCategories = categories.filter(
    ({ categoryParent }) => !categoryParent,
  );

  return (
    <div className="page">
      <h2>Welcome</h2>
      <p>
        This blog is my collection of coding examples and notes. Explore the
        categories below or use the sidebar to find walkthroughs, code snippets
        and reference notes on the topics I am learning and working with.
      </p>
      <h3>Categories</h3>
      {!topCategories.length && <p>No categories yet.</p>}
      <ul className="directory">
        {topCategories.map((category) => (
          <li key={category._id} className="directory-folder">
            {category.hasPage ? (
              <Link to={`/c/${category._id}`}>{category.name}</Link>
            ) : (
              category.name
            )}
            {category.description && (
              <span className="hint"> - {category.description}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HomePage;
