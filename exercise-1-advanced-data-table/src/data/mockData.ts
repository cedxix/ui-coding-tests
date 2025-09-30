export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  role: string;
  salary: number;
  startDate: Date;
  location: string;
  status: 'active' | 'inactive' | 'pending';
  performance: number; // 1-5 rating
  lastLogin: Date;
  projects: string[];
}

const departments = [
  'Engineering', 'Marketing', 'Sales', 'HR', 'Finance', 'Operations',
  'Product', 'Design', 'Legal', 'Customer Success', 'Data Science', 'DevOps'
];

const roles = [
  'Software Engineer', 'Senior Engineer', 'Engineering Manager', 'Product Manager',
  'Designer', 'Data Analyst', 'Sales Representative', 'Marketing Specialist',
  'HR Generalist', 'Financial Analyst', 'Operations Manager', 'Customer Success Manager',
  'Director', 'VP', 'CTO', 'CEO', 'Intern', 'Consultant', 'Contractor'
];

const locations = [
  'San Francisco, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA', 'Chicago, IL',
  'Boston, MA', 'Los Angeles, CA', 'Denver, CO', 'Atlanta, GA', 'Miami, FL',
  'London, UK', 'Berlin, Germany', 'Toronto, Canada', 'Sydney, Australia',
  'Tokyo, Japan', 'Singapore', 'Amsterdam, Netherlands', 'Stockholm, Sweden'
];

const projects = [
  'Website Redesign', 'Mobile App', 'API Development', 'Data Pipeline',
  'Marketing Campaign', 'Customer Portal', 'Analytics Dashboard', 'Security Audit',
  'Performance Optimization', 'Feature Rollout', 'Integration Project', 'Research Initiative',
  'Training Program', 'Compliance Update', 'Infrastructure Upgrade', 'User Testing'
];

const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'David', 'Elizabeth', 'William', 'Barbara', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Christopher', 'Karen', 'Charles', 'Nancy', 'Daniel', 'Lisa',
  'Matthew', 'Betty', 'Anthony', 'Helen', 'Mark', 'Sandra', 'Donald', 'Donna',
  'Steven', 'Carol', 'Paul', 'Ruth', 'Andrew', 'Sharon', 'Joshua', 'Michelle',
  'Kenneth', 'Laura', 'Kevin', 'Sarah', 'Brian', 'Kimberly', 'George', 'Deborah',
  'Timothy', 'Dorothy', 'Ronald', 'Lisa', 'Jason', 'Nancy', 'Edward', 'Karen',
  'Jeffrey', 'Betty', 'Ryan', 'Helen', 'Jacob', 'Sandra', 'Gary', 'Donna'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
  'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill',
  'Flores', 'Green', 'Adams', 'Nelson', 'Baker', 'Hall', 'Rivera', 'Campbell',
  'Mitchell', 'Carter', 'Roberts', 'Gomez', 'Phillips', 'Evans', 'Turner', 'Diaz'
];

function getRandomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomItems<T>(array: T[], min: number = 1, max: number = 3): T[] {
  const count = Math.floor(Math.random() * (max - min + 1)) + min;
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function generateRandomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generateUser(index: number): User {
  const firstName = getRandomItem(firstNames);
  const lastName = getRandomItem(lastNames);
  const department = getRandomItem(departments);

  // Generate realistic salary based on role and department
  const role = getRandomItem(roles);
  let baseSalary = 50000;

  if (role.includes('Senior') || role.includes('Manager')) baseSalary = 100000;
  if (role.includes('Director') || role.includes('VP')) baseSalary = 150000;
  if (role.includes('CEO') || role.includes('CTO')) baseSalary = 200000;
  if (role.includes('Intern')) baseSalary = 30000;

  const salary = baseSalary + Math.floor(Math.random() * 50000);

  // Generate realistic dates
  const startDate = generateRandomDate(
    new Date('2020-01-01'),
    new Date('2024-01-01')
  );

  const lastLogin = generateRandomDate(
    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
    new Date()
  );

  return {
    id: `user-${index.toString().padStart(6, '0')}`,
    firstName,
    lastName,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@company.com`,
    department,
    role,
    salary,
    startDate,
    location: getRandomItem(locations),
    status: getRandomItem(['active', 'inactive', 'pending'] as const),
    performance: Math.floor(Math.random() * 5) + 1,
    lastLogin,
    projects: getRandomItems(projects, 0, 4)
  };
}

// Generate different sized datasets for testing
export function generateMockData(count: number = 10000): User[] {
  console.log(`Generating ${count} users...`);
  const users: User[] = [];

  for (let i = 0; i < count; i++) {
    users.push(generateUser(i));
  }

  console.log(`Generated ${users.length} users`);
  return users;
}

// Pre-generated smaller datasets for development
export const smallDataset = generateMockData(100);
export const mediumDataset = generateMockData(1000);
export const largeDataset = generateMockData(10000);

// For testing performance - generate on demand
export const generateLargeDataset = () => generateMockData(50000);

// Export default dataset
export default mediumDataset;