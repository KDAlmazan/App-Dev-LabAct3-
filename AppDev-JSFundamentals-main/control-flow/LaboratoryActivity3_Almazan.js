
let base_num = 2;

// Problem Set 1: Grade Calculator
console.log('If base =', base_num, '-> score =', calculateScore(base_num), '-> Grade =', calculateGrade(base_num), '\n');

function calculateGrade(mark)
{
  const score = calculateScore(mark)
  
    if (score >= 90) return 'A';   // 90–100
    if (score >= 80) return 'B';   // 80–89
    if (score >= 70) return 'C';   // 70–79
    if (score >= 60) return 'D';   // 60–69
    return 'F';                    // 0–59
}

function calculateScore(base_num)
{
    let score = 0;

    return base_num * 10 + 5;
}

//Problem Set 2: Star Pattern
console.log('If base =', base_num, '-> rows =', base_num + 2);
showStars(base_num + 2);

function showStars(rows)
{
    for (let i = 1; i <= rows; i++)
    {
        let pattern = '';
        for (let j = 0; j < i; j++)
        {
            pattern += '* ';
        }
        console.log(pattern);
    }
}

//Problem Set 3: Prime number Checker
console.log('\nIf base =', base_num, '-> check', base_num + 10, '->', isPrime(base_num + 10) ? 'is' : 'is not', 'prime');
isPrime (base_num + 10);

function isPrime(num)
{
    for (let factor = 2; factor <= num; factor++)
    {
        if (num % factor === 0)
        {
            return false;
        }
        return true;
    }
}

//Probelem Set 4: Multiplication Table
console.log('\nIf base =', base_num, '-> print multiplication table of', base_num);
console.log('Multiplication table of', base_num);
console.log(multiplicationTable(base_num));

function multiplicationTable(base_num)
{
    for (let i = 1; i <= 10; i++)
    {
        let result = i * base_num;
        console.log (base_num, 'x', i, '=', result);
    }
}
