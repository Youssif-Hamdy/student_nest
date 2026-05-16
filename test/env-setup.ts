process.env.MONGODB_URI ||= 'mongodb://127.0.0.1:27017/my-nest-2-e2e';
process.env.JWT_SECRET ||=
  'test-jwt-secret-at-least-thirty-two-characters-long';
process.env.JWT_EXPIRES_IN ||= '15m';
process.env.JWT_REFRESH_SECRET ||=
  'test-jwt-refresh-secret-thirty-two-characters-long';
process.env.JWT_REFRESH_EXPIRES_IN ||= '7d';
process.env.PORT ||= '3001';
