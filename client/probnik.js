var items = [
    { name: "Edward", value: 21 },
    { name: "Sharpe", value: 37 },
    { name: "And", value: 45 },
    { name: "The", value: -12 },
    { name: "Zeros", value: 37 },
];
console.log(items.toSorted((a, b) => { return a.name.localeCompare(b.name)}))
