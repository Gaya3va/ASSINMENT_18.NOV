const categories = [
  "electronics",
  "clothing",
  "electronics",
  "toys",
  "clothing",
  "toys",
  "toys"
];

function countCategories(list) {
  const counts = list.reduce((acc, category) => {
    acc[category] = (acc[category] || 0) + 1;
    return acc;
    }, {});
  return counts;
}

const categoryCounts = countCategories(categories);
console.log(categoryCounts);

const sortedCategories = Object.entries(categoryCounts)
  .sort((a, b) => b[1] - a[1])
  .map(entry => entry[0]);

console.log(sortedCategories);
