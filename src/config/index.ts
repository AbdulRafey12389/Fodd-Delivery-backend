// CUSTOM MODULES...
import dotenv from 'dotenv';

// INITIALIZE ENV...
dotenv.config();


// GLOBEL VARIABLE...
const config = {
  PORT: process.env.PORT!,
};

export default config;
