import jwt from 'jsonwebtoken';

// Secret key for signing the token
const secret = process.env.JWT_SECRET || 'mysecretkey';

// Example user info (manually provided)
const username = 'Youssef';
const userId = 1;
const roles = ['USER', 'ADMIN']; // optional roles

// Create payload
const payload = {
  sub: username,          // username
  uid: userId,            // user id
  scope: roles.join(' '), // space-separated roles
};

// Generate token (valid for 1 hour)
const token = jwt.sign(payload, secret, { expiresIn: '1h' });

console.log('Generated JWT token:');
console.log(token);
