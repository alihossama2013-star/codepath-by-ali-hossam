import type { ApiRequest, ApiResponse } from '../../../server/lib/http.js';
import { handleGoogleAuthUrl } from '../../../server/lib/googleOAuth.js';

export default function handler(req: ApiRequest, res: ApiResponse) {
  handleGoogleAuthUrl(req, res);
}
