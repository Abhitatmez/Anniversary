const normalizeCode = (str) => {
    if (!str) return "";
    return str.replace(/[^a-zA-Z0-9+\/]/g, "").toLowerCase();
};

const rawCode = "26Q5+49Q, Soundarapandian St, Zaffarkhanpet, Kalinga Colony, Ashok Nagar, Chennai, Tamil Nadu 600083enzooreopumpkin73019/09/2024";
const TARGET = normalizeCode(rawCode);

console.log("TARGET:", TARGET);
console.log("TARGET len:", TARGET.length);

const testStr1 = "26Q5+49Q, Soundarapandian St, Zaffarkhanpet, Kalinga Colony, Ashok Nagar, Chennai, Tamil Nadu 600083enzooreopumpkin73019/09/2024";
console.log("MATCH 1:", normalizeCode(testStr1) === TARGET);

const testStrIntentionallyDifferent = "26q5+49qsoundarapandianstzaffarkhanpetkalingacolonyashoknagarchennaitamilnadu600083enzooreopumpkin73019/09/2024";
console.log("MATCH 2:", normalizeCode(testStrIntentionallyDifferent) === TARGET);
