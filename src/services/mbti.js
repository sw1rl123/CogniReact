const groups = {
    nf: ['ENFJ', 'ENFP', 'INFJ', 'INFP'],
    sp: ['ISFP', 'ESFP', 'ISTP', 'ESTP'],
    nt: ['ENTJ', 'ENTP', 'INTJ', 'INTP'],
    sj: ['ISFJ', 'ESFJ', 'ISTJ', 'ESTJ'],
};

export function getMbtiGroup(type) {
    const code = String(type).trim().toUpperCase();
    return Object.keys(groups).find(group => groups[group].includes(code));
}
