import 'express-serve-static-core';

interface API_Meta {
  total_count: number;
  current_page: number;
  per_page: number;
  total_pages: number;
}

type JWTPayload = {
  sub: number;
  email: string;
};
declare module 'express-serve-static-core' {
  namespace Express {
    interface Request {
      user: JWTPayload;
    }
  }
}
