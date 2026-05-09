const services = {
  auth: process.env.AUTH_SERVICE_URL ?? 'http://localhost:3001',
  users: process.env.USER_SERVICE_URL ?? 'http://localhost:3002',
  courses: process.env.COURSE_SERVICE_URL ?? 'http://localhost:3003',
} as const;

export default services;