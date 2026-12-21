import { useContext, useEffect, useState } from "react";
import { Context } from "../..";
import { ReactComponent as StarIcon } from "./img/star.svg";
import Placeholder from "./img/placeholder.png";

const LOAD_ERROR = "Не удалось загрузить совместимость.";

function compareInterests({ profile, viewer, catalog }, choice) {
    if (!(profile.categoryIds.length || profile.tagIds.length) ||
        !(viewer.categoryIds.length || viewer.tagIds.length)) return null;

    const sharedCategories = new Set(profile.categoryIds.filter(id => viewer.categoryIds.includes(id)));
    const sharedTags = new Set(profile.tagIds.filter(id => viewer.tagIds.includes(id)));
    const categories = catalog.flatMap(hobby => hobby.categories ?? []);
    const examples = [
        ...categories.filter(category => sharedCategories.has(category.id)).map(category => category.name),
        ...categories.flatMap(category => category.tags ?? [])
            .filter(tag => sharedTags.has(tag.id)).map(tag => tag.nameTag),
    ].filter(Boolean);

    return {
        example: examples[Math.floor(choice * examples.length)],
        sharedCount: sharedCategories.size + sharedTags.size,
    };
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

    const [choice] = useState(Math.random);
    const shared = interests && compareInterests(interests, choice);
    const score = result?.score;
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
                            title="Оценка по MBTI"
                        >{score}%</p>
                        <p className="addons__compatibility-badge">{badge}</p>
                    </>
                ) : (
                    <p className="addons__compatibility-status" role="status">{result?.message ?? "Загрузка…"}</p>
                )}
            </div>
            <div className="addons__compatibility-details">
                <CompatibilityMetric label="Типология MBTI" percent={score} />
                {hint && <p className="addons__compatibility-hint">{hint}</p>}
            </div>
        </section>
    );
}
