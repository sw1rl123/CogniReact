import React from 'react';
import './ProfileMbtiDetails.css';
import { getMbtiIcon } from './mbtiIcons';

export default function ProfileMbtiDetails({ type }) {
    const code = String(type).trim().toUpperCase();
    const icon = getMbtiIcon(code);
    if (!icon) return null;
    return (
        <section className="mbti-details">
            <h2>Подробнее про <strong>{code}</strong>
                <img src={icon} alt="" />
            </h2>
            <p>Каждый тип личности имеет четыре когнитивные функции. Функции накладывают языки на то, как они воспринимают мир, принимают решения...</p>
            <button type="button" disabled>Читать дальше <span aria-hidden="true">→</span></button>
        </section>
    );
}
