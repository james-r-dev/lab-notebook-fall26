// Add your code here
const calculateAge = function (birthDate) 
{
  //check  input format
  if (
    typeof birthDate !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}$/.test(birthDate)
  ) 
  {
    return 'Error: Invalid date format';
  }

  const [year, month, day] = birthDate.split('-').map(Number);
  const birth = new Date(`${birthDate}T00:00:00`);

  //check that the date exists
  if (
    birth.getFullYear() !== year ||
    birth.getMonth() !== month - 1 ||
    birth.getDate() !== day
  ) 
  {
    return 'Error: Invalid date format';
  }

  const today = new Date(2026, 4, 18);

  if (birth > today) 
  {
    return 'Error: Birth date cannot be in the future';
  }

  let age = today.getFullYear() - year;
  const monthDifference = today.getMonth() - birth.getMonth();

  //subtract one if the birthday has not happened yet
  if (
    monthDifference < 0 ||
    (monthDifference === 0 && today.getDate() < day)
  ) 
  {
    age -= 1;
  }

  if (age > 125) 
  {
    return 'Are you sure you are more than 125 years old?';
  }

  return `You are ${age} years old`;
};
console.log(calculateAge('2000-07-01'));
// You are 25 years old
console.log(calculateAge('1988-05-18'));
// You are 38 years old
console.log(calculateAge('2190-01-01'));
// Error: Birth date cannot be in the future
console.log(calculateAge('1800-01-01'));
// Are you sure you are more than 125 years old?
console.log(calculateAge('invalid-date'));
// Error: Invalid date format

// Note: These calculations were done on May 18, 2026.
