import path from 'path';

export const ENV = {
  PORT: process.env.PORT || 9999,
  DB_DIR: path.join(__dirname, '../../db')
};