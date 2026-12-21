import { useContext, useEffect, useState } from "react";
import { Context } from "../..";
import { ReactComponent as StarIcon } from "./img/star.svg";
import Placeholder from "./img/placeholder.png";

const MBTI_WEIGHT = 0.75;
const LOAD_ERROR = "Не удалось загрузить совместимость.";

function compareInterests({ profile, viewer, catalog }) {
    const profileSize = new Set(profile.categoryIds).size + new Set(profile.tagIds).size;
    const viewerCategories = new Set(viewer.categoryIds);
    const viewerTags = new Set(viewer.tagIds);
    const viewerSize = viewerCategories.size + viewerTags.size;
    if (profileSize === 0 || viewerSize === 0) return null;

    const sharedCategories = new Set(profile.categoryIds.filter(id => viewerCategories.has(id)));
    const sharedTags = new Set(profile.tagIds.filter(id => viewerTags.has(id)));
    const sharedCount = sharedCategories.size + sharedTags.size;
    const unionSize = profileSize + viewerSize - sharedCount;
    const categories = catalog.flatMap(hobby => hobby.categories ?? []);
    const example = categories.flatMap(category => category.tags ?? [])
        .find(tag => sharedTags.has(tag.id))?.nameTag
        ?? categories.find(category => sharedCategories.has(category.id))?.name;

    return { percent: Math.round(sharedCount / unionSize * 100), example, sharedCount };
}

function CompatibilityMetric({ label, percent }) {
    return (
        <div className="addons__compatibility-metric">
            <span>{label}</span>
            <strong>{percent != null ? percent + "%" : "—"}</strong>
            {percent != null && (
                <progress className="addons__compatibility-meter" aria-label={label} value={percent} max={100} />
            )}
        </div>
    );
}

export default function ProfileCompatibility({ targetUserId, viewerId, targetAvatar, interests }) {
    const { store } = useContext(Context);
    const [result, setResult] = useState(null);
    const [viewerAvatar, setViewerAvatar] = useState(null);

    useEffect(() => {
        const controller = new AbortController();
        store.getCompatibilityWithUser(targetUserId, controller.signal)
            .then(score => {
                if (controller.signal.aborted) return;

                if (!Number.isInteger(score) || score < 0 || score > 100) {
                    setResult({ message: LOAD_ERROR });
                    return;
                }

                setResult({ score });
            })
            .catch(error => {
                if (controller.signal.aborted) return;

                const message = error.response?.status === 400
                    ? "Совместимость по MBTI недоступна, если один из пользователей не указал свой тип."
                    : LOAD_ERROR;
                setResult({ message });
            });
        return () => controller.abort();
    }, [store, targetUserId]);

    useEffect(() => {
        let active = true;
        store.userInfo(viewerId)
            .then(user => {
                if (active) setViewerAvatar(user?.activeAvatar ?? null);
            })
            .catch(() => {
                if (active) setViewerAvatar(null);
            });
        return () => { active = false; };
    }, [store, viewerId]);

    const shared = interests && compareInterests(interests);
    const mbtiScore = result?.score;
    const hasOverallScore = mbtiScore != null && shared != null;
    const score = hasOverallScore
        ? Math.round(mbtiScore * MBTI_WEIGHT + shared.percent * (1 - MBTI_WEIGHT))
        : mbtiScore;
    const badge = score >= 75 ? "Высокий коннект" : score >= 50 ? "Средний коннект" : "Низкий коннект";
    const hint = shared?.example
        ? "Общая тема — «" + shared.example + "». Спросите, что собеседник посоветовал бы по этой теме."
        : shared?.sharedCount === 0 ? "Совпадений в выбранных увлечениях пока нет." : null;

    return (
        <section className="addons__compatibility" aria-label="Совместимость">
            <div className="addons__compatibility-summary">
                <h2>Совместимость</h2>
                <div className="addons__compatibility-people">
                    <img className="addons__compatibility-avatar" src={viewerAvatar || Placeholder} alt="Ваш аватар" />
                    <span className="addons__compatibility-connection" aria-hidden="true"><StarIcon /></span>
                    <img className="addons__compatibility-avatar" src={targetAvatar || Placeholder} alt="Аватар собеседника" />
                </div>
                {score != null ? (
                    <>
                        <p
                            className="addons__compatibility-score"
                            title={hasOverallScore ? "75% оценки по MBTI и 25% совпадения увлечений" : "Оценка по MBTI"}
                        >{score}%</p>
                        <p className="addons__compatibility-badge">{hasOverallScore ? badge : "По типам MBTI"}</p>
                    </>
                ) : (
                    <p className="addons__compatibility-status" role="status">{result?.message ?? "Загрузка…"}</p>
                )}
            </div>
            <div className="addons__compatibility-details">
                <CompatibilityMetric label="Типология MBTI" percent={mbtiScore} />
                <CompatibilityMetric label="Общие увлечения" percent={shared?.percent} />
                {hint && <p className="addons__compatibility-hint">{hint}</p>}
            </div>
        </section>
    );
}
