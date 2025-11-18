let cachedToken: string | null = null;
let tokenExpiry: number | null = null;
import { AuthResponse } from "../interface/common";

const fallbackToken = 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiI1ZjQzMzJkZWMxZDg4MWM0NDQzZDIxMGJmOWI5YmQyNCIsImlzcyI6Imh0dHA6Ly9pbnRlcm5hbC1hbGItb20tcHJkZXppdC1pdC1uZXctMTYzMzc5OTU0Mi5hcC1zb3V0aGVhc3QtMS5lbGIuYW1hem9uYXdzLmNvbS9hcGkvdjIvdXNlci9zZXNzaW9uIiwiaWF0IjoxNzQyNjI5OTY2LCJleHAiOjE3NDI4ODkxNjYsIm5iZiI6MTc0MjYyOTk2NiwianRpIjoiVW5Ud0lFdlo0SFdZdGJUeSIsInVzZXJfaWQiOjYzNzUsImZvcmV2ZXIiOmZhbHNlfQ.H2vvCCp1dwwR1VkoeUAlsx7qfORIg0nDFyu0aYelmLo';


async function getOneMapToken(): Promise<AuthResponse> {
  const url = "https://www.onemap.gov.sg/api/auth/post/getToken";
  
  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: process.env.ONEMAP_USERNAME,
        password: process.env.ONEMAP_PASSWORD
      }),
    });

    if (!response.ok) {
      throw new Error(`OneMap authentication failed with status: ${response.status}`);
    }

    const data = await response.json() as AuthResponse;
    return data;
  } catch (error) {
    console.error('Error fetching OneMap token:', error);
    throw error;
  }
}
export async function refreshOneMapToken(): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  
  if (!cachedToken || !tokenExpiry || now >= tokenExpiry) {
    try {
      const authResponse = await getOneMapToken();
      cachedToken = authResponse.access_token;
      tokenExpiry = parseInt(authResponse.expiry_timestamp, 10);
      console.log('OneMap token refreshed successfully');
    } catch (error) {
      console.error('Failed to refresh OneMap token:', error);
      if (!cachedToken) {
        cachedToken = fallbackToken;
        console.warn('Using fallback token due to API failure');
      } else {
        console.warn('Using existing token despite refresh failure');
      }
    }
  }
  
  return cachedToken;
}


export async function getAuthorizationToken(): Promise<string> {
  return refreshOneMapToken();
}

(async () => {
  try {
    await refreshOneMapToken();
  } catch (error) {
    console.error('Failed to initialize OneMap token:', error);
  }
})();
