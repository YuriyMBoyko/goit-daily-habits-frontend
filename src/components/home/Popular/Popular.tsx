import Section from "@/components/layout/Section/Section";
import Container from "@/components/layout/Container/Container";
import css from "./Popular.module.css";
import Button from "@/components/ui/Button/Button"; 

type PopularProps = {
    title?: string;
    isArticlePage?: boolean;
}

//замінити на статті з бекенду, коли буде готовий запит
const articles = [
    { _id: '1', title: 'Як сформувати звичку ранкового підйому'},
    { _id: '2', title: 'Пиття води протягом дня' },
    { _id: '3', title: 'Ведення щоденника подяки' },
    {_id: '4', title: 'Цифровий детокс перед сном' }
]


export default function Popular({
    title = "Популярні статті",
    isArticlePage = false, 
}: PopularProps) {
    return <Section className={css.popular} id="popular">
        <Container>
            <h2 className={css.title}>{title}</h2>
            <ul className={`${ css.list } ${isArticlePage ? css.articleList : ''}`}>
                {articles.map(article => (
                    <li key={article._id} className={css.item}>
                        {/*замінити на <ArticlesCard article={article} /> після мерджа A23 */}
                        {article.title}
                    </li>))}
            </ul>
            <Button href={'/articles'} className={css.button}>Переглянути всі </Button>
        </Container>
    </Section>;
}