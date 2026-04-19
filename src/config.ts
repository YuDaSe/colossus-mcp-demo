import dotenv from 'dotenv';
dotenv.config({
  quiet: true,
});

const config = {
  mongo: {
    uri: process.env.MONGO_CONNECTION_STRING,
  },
} as const;
  
export default config;