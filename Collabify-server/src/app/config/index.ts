import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file
dotenv.config({ path: path.join(process.cwd(), '.env') });

export default {
  port: process.env.PORT || 5000, 
  default_pass: process.env.DB_PASSWORD,
  NODE_ENV: process.env.NODE_ENV,
  DB_URL: process.env.DB_URL as string,
  bycrypt_pass: process.env.DEFAULT_PASSWORD as string,
 
  

};
