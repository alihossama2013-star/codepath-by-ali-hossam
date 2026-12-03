import type { ApiRequest, ApiResponse } from '../../../server/lib/http.js';
import { handleGoogleAuthCallback } from '../../../server/lib/googleOAuth.js';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  await handleGoogleAuthCallback(req, res);
}
