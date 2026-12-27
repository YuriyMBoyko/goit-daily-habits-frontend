import Container from "@/components/layout/Container/Container";
import css from "./Popular.module.css";
import Link from 'next/link'; 

type PopularProps = {
    title?: string;
}; 
//замінити на статті з бекенду, коли буде готовий запит
const articles = [
    { _id: '1', title: 'Як сформувати звичку ранкового підйому'},
    { _id: '2', title: 'Пиття води протягом дня' },
    { _id: '3', title: 'Ведення щоденника подяки' },
    {_id: '4', title: 'Цифровий детокс перед сном' }
]


export default function Popular({ title ='Популярні статті'}:PopularProps) {
    return <Container className={css.popular}>
        <h2 className={css.title}>{title}</h2>
        <ul className= {css.list}>
            {articles.map(article => (
                <li key={article._id} className={css.item}>
                    {/*замінити на <ArticlesCard article={article} /> після мерджа A23 */ }
                {article.title}
                </li>))}  
        </ul>
        <Link href={'/articles'} className={`button-primary ${css.button}`}>Переглянути всі </Link>
    </Container>;
}