let arr = [
  {
    id: 1,
    name: "Waleed",
    category: "Electronics",
    status: "active",
  },
  {
    id: 2,
    name: "Ahmad",
    category: "Cloth",
    status: "active",
  },
  {
    id: 3,
    name: "Azeem",
    category: "Electronics",
    status: "inactive",
  },
];

let query = "A";
let result = [];

for (let i = 0; i < arr.length; i++) {
  if (arr[i].name[0].toLowerCase() === query.toLowerCase()) {
    result.push(arr[i]);
  }
}

console.log(result);
