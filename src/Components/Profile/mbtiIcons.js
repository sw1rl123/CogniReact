import infp from './img/mbti/INFP.svg';
import infj from './img/mbti/INFJ.svg';
import enfp from './img/mbti/ENFP.svg';
import intj from './img/mbti/INTJ.svg';
import istp from './img/mbti/ISTP.svg';
import entj from './img/mbti/ENTJ.svg';
import entp from './img/mbti/ENTP.svg';
import enfj from './img/mbti/ENFJ.svg';
import isfp from './img/mbti/ISFP.svg';
import isfj from './img/mbti/ISFJ.svg';
import intp from './img/mbti/INTP.svg';
import istj from './img/mbti/ISTJ.svg';
import esfp from './img/mbti/ESFP.svg';
import esfj from './img/mbti/ESFJ.svg';
import estp from './img/mbti/ESTP.svg';
import estj from './img/mbti/ESTJ.svg';

const icons = {
    INFP: infp,
    INFJ: infj,
    ENFP: enfp,
    INTJ: intj,
    ISTP: istp,
    ENTJ: entj,
    ENTP: entp,
    ENFJ: enfj,
    ISFP: isfp,
    ISFJ: isfj,
    INTP: intp,
    ISTJ: istj,
    ESFP: esfp,
    ESFJ: esfj,
    ESTP: estp,
    ESTJ: estj,
};

export function getMbtiIcon(type) {
    return icons[String(type).trim().toUpperCase()];
}
