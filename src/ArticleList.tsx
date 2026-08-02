import { useEffect, useRef, useState } from "react";
import { fetchArticles, patchFavorite, type Article } from "./mockApi";

export const ArticleList = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const timers = useRef<Map<string, ReturnType<typeof setTimeout>>>(new Map());
    useEffect(() => {
        fetchArticles().then((data) => setArticles(data));
    }, []);
    const handleClick = (id: string, favorited: boolean) => {
        clearTimeout(timers.current.get(id));
        const timerId = setTimeout(() => {
            patchFavorite(id, !favorited).then((data) => {
            console.log('Success!');
            console.log(`after: ${data.favorited}`);
            }).catch((error) => {
                setArticles((prev) =>
                    prev.map((article) =>
                    article.id === id
                        ? { ...article, favorited: favorited }
                        : article
                    )
                );
                console.error(error);
                console.log(`after: ${favorited}`)
            });
        }, 1000);
        timers.current.set(id, timerId);
        console.log(`${id} is clicked!`);
        console.log(`before; ${favorited}`);
        setArticles((prev) =>
                prev.map((article) =>
                article.id === id
                    ? { ...article, favorited: !favorited }
                    : article
                )
            );
    };
    return (
        <div className="article-list-container">
            <ul className="article-list-items">
                {articles.map((article) => (
                    <li
                        key={article.id}
                        onClick={() => handleClick(article.id, article.favorited)}
                        className={`article-item ${article.favorited ? "is-favorited" : ""}`}
                    >
                        <span className="article-title">{article.title}</span>
                        <span className="article-star" aria-hidden="true">
                            {article.favorited ? '★' : '☆'}
                        </span>
                    </li>
                ))}
            </ul>
        </div>
    );
};