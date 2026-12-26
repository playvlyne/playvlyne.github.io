// Three different wrong options, chosen the same way every time
export const pick = (list, n, banned) => {
    const pool = [...new Set(list)].filter(x => !banned.includes(x));
    const found = new Set();
    for (let i = n * 7; found.size < 3 && found.size < pool.length; i++) found.add(pool[(i + found.size * 18) % pool.length]);
    return [...found];
};
