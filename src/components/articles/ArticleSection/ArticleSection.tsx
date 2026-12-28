'use client'
import { useState } from "react";
import ArticleDetail from "../ArticleDetail/ArticleDetail";
import { ArticleDetailData } from "../ArticleDetail/ArticleDetail";
import ErrorWhileSavingModal from "@/components/common/ErrorWhileSavingModal/ErrorWhileSavingModal";

type ArticleSectionProps = {
    article: ArticleDetailData;
};


export default function ArticleSection({ article }: ArticleSectionProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return <>
        <ArticleDetail article={article} onGuestSave={() => setIsModalOpen(true)} />
        {isModalOpen && <ErrorWhileSavingModal onClose={() => setIsModalOpen(false)} />}
    </>
};
