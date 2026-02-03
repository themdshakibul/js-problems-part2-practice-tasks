//! # js-problems-part2-practice-tasks

/**
 * 
//! ### Task -1: 
Find the lowest number in the array below.
 * 
 */
//! Ans:

const heights2 = [167, 190, 120, 165, 137];

function lowest(number) {
  let min = number[0];
  for (const num of number) {
    if (num < min) {
      min = num;
    }
  }
  return min;
}

const heightsNumber = lowest(heights2);
console.log("Min value is :", heightsNumber);

/**
 * 
 * ### Task -2: 
   Find the friend with the smallest name.
* 
*/

//! Ans:

const friend = ["rahim", "robin", "rafi", "ron", "rashed"];

function smallestName(smallest) {
  let min = smallest[0];
  for (const name of smallest) {
    if (name.length < min.length) {
      min = name;
    }
  }
  return min;
}

const minName = smallestName(friend);
console.log("The smaller Name is :", minName);

/**
 * 
 * ### Task-3: 
Your task is to calculate the `total budget` required to buy electronics:

        laptop = 35000 tk
        tablet = 15000 tk
        mobile = 20000 tk

Write a JavaScript function named `calculateElectronicsBudget` that takes in the number of `laptop, tablets, and mobile` and returns the `total money required`.
 * 
 */

//! Ans:

function calculateElectronicsBudget(laptop, tablet, mobile) {
  const laptopPrice = 35000;
  const tabletPrice = 15000;
  const mobilePrice = 20000;

  const totalLaptopPrice = laptop * laptopPrice;
  const totalTabletPrice = tablet * tabletPrice;
  const totalMobilePrice = mobile * mobilePrice;

  const totalMoney = totalLaptopPrice + totalTabletPrice + totalMobilePrice;
  return totalMoney;
}

const total = calculateElectronicsBudget(3, 1, 3);
console.log("Total Budget :", total);

/**
 * 
//  * // ### Task-4: 

// You are `given an array of phone objects`, each containing information about the `model, brand, and price`. Your task is to write a JavaScript function named `findAveragePhonePrice` that takes this `array as input` and returns the `average price of phone`.

**Input

* 
*/

const phones = [
  { model: "PhoneA", brand: "Iphone", price: 95000 },
  { model: "PhoneB", brand: "Samsung", price: 40000 },
  { model: "PhoneC", brand: "Oppo", price: 26000 },
  { model: "PhoneD", brand: "Nokia", price: 35000 },
  { model: "PhoneE", brand: "Iphone", price: 105000 },
  { model: "PhoneF", brand: "HTC", price: 48000 },
];

function findAveragePhonePrice(phones) {
  let total = 0;
  for (const phone of phones) {
    total = total + phone.price;
  }
  const average = total / phones.length;
  return average;
}

const averagePrice = findAveragePhonePrice(phones);
console.log("Average Price Phone Price is :", averagePrice.toFixed(2)); // to toFixed last 2 number show Hobe

/**
 * 
 * ### Task -5: (Hard)
For each employee their current salary is calculated by multiplying yearly increment with experience then adding the result to the starting salary. Now calculate is the total salary has to be provided by the company in a month.
```
 const employees = [
            { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
            { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
            { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
            { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
        ];
 * 
 */

const employees = [
  { name: "shahin", experience: 5, starting: 20000, increment: 5000 },
  { name: "shihab", experience: 3, starting: 15000, increment: 7000 },
  { name: "shikot", experience: 9, starting: 30000, increment: 1000 },
  { name: "shohel", experience: 0, starting: 29000, increment: 4000 },
];

function currentSalary(employees) {
  let totalSalary = 0;
  for (let emp of employees) {
    const yearlySelary = emp.starting + emp.experience * emp.increment;
    const monthlySelary = yearlySelary / 12;
    totalSalary = totalSalary + monthlySelary;
    console.log(`${emp.name}: ${monthlySelary.toFixed(2)}`);
  }
  return totalSalary;
}

const totalSalary = currentSalary(employees);
console.log("Total Selary is :", totalSalary.toFixed(2));
