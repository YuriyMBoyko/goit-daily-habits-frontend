import Container from "@/components/layout/Container/Container";
import Popular from "@/components/home/Popular/Popular";

type ArticleProps = {
    params: Promise<{ articleId: string }>;
};

const ArticlePage = async ({ params }: ArticleProps) => {
    const { articleId } = await params;

    return <>
        <Container>{articleId}</Container>
        <Popular title='Популярні історії' isArticlePage/>
    
    </>
    
};

export default ArticlePage; 