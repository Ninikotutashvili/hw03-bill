// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
// work out each share here

const share = (bill - leftover) / friends; // თითოეული მეგობრის გადასახდელი თანხა


const isEven = friends % 2 === 0; // მეგობრების რაოდენობა ლუწია თუ კენტი


const canPay = wallet >= share && bill > 0; // ვამოწმებთ ორ პირობას


const isBillValid = bill === 87; // ვამოწმებთ ანგარიშს


const invalidNumber = Number("ten"); // Number("ten") ,ვამოწმებთ არასწორ ტექსტს

// შედეგების დაბეჭდვა

console.log("სრული ანგარიში:", bill);
console.log("მეგობრების რაოდენობა:", friends);
console.log("თითოეულის გადასახდელი:", share);
console.log("დარჩენილი თანხა:", leftover);
console.log("მეგობრების რაოდენობა ლუწია:", isEven);
console.log("საფულეში საკმარისი თანხაა:", canPay);
console.log("ანგარიში 87-ის ტოლია:", isBillValid);
console.log('Number("ten"):', invalidNumber);





