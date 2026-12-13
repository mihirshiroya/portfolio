// Step 1: Get your Spotify credentials
// - Go to https://developer.spotify.com/dashboard
// - Create an app to get Client ID and Client Secret
// - Set redirect URI (e.g., http://localhost:3000/callback)

const CLIENT_ID = '1cd2ce44f6f24bac9397c8db38b229e9';
const CLIENT_SECRET = 'ecd79fffd2d340e0ae850b1a6d142a80';
const REDIRECT_URI = 'http://localhost:3000/callback'; // Change this to your redirect URI

// Step 2: Function to get authorization code
function getAuthorizationCode() {
  const scope = 'user-read-recently-played';
  const authUrl = `https://accounts.spotify.com/authorize?client_id=${CLIENT_ID}&response_type=code&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${encodeURIComponent(scope)}`;
  
  window.location.href = authUrl;
}

// Step 3: After user authorizes, get access token from authorization code
async function getAccessToken(authCode) {
  const auth = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString('base64');
  
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: new URLSearchParams({
      code: authCode,
      redirect_uri: REDIRECT_URI,
      grant_type: 'authorization_code'
    })
  });
  
  const data = await response.json();
  console.log('Access Token:', data.access_token);
  return data.access_token;
}

// Step 4: Fetch recently played songs
async function getRecentlyPlayed(accessToken, limit = 10) {
  try {
    const response = await fetch(
      `https://api.spotify.com/v1/me/player/recently_played?limit=${limit}`,
      {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Content-Type': 'application/json'
        }
      }
    );
    
    const data = await response.json();
    return data.items;
  } catch (error) {
    console.error('Error fetching recently played:', error);
  }
}

// Step 5: Get the last played song
async function getLastPlayedSong(accessToken) {
  const recentSongs = await getRecentlyPlayed(accessToken, 1);
  
  if (recentSongs && recentSongs.length > 0) {
    const lastSong = recentSongs[0];
    return {
      name: lastSong.track.name,
      artist: lastSong.track.artists[0].name,
      album: lastSong.track.album.name,
      playedAt: lastSong.played_at,
      imageUrl: lastSong.track.album.images[0]?.url,
      externalUrl: lastSong.track.external_urls.spotify
    };
  }
  
  return null;
}

// Step 6: Display results
async function displayRecentlyPlayed(accessToken) {
  const songs = await getRecentlyPlayed(accessToken, 10);
  
  if (songs) {
    songs.forEach((item, index) => {
      const song = item.track;
      console.log(`${index + 1}. ${song.name} - ${song.artists[0].name}`);
      console.log(`   Album: ${song.album.name}`);
      console.log(`   Played at: ${item.played_at}\n`);
    });
  }
}

// Usage example:
// 1. Call getAuthorizationCode() to start the auth flow
// 2. User will be redirected to Spotify login and grant permissions
// 3. Spotify will redirect back to your REDIRECT_URI with 'code' parameter
// 4. Extract the 'code' from URL and use it with getAccessToken()
// 5. Use the access token to call getRecentlyPlayed() or getLastPlayedSong()

// Example for Node.js/backend:
// const authCode = 'code_from_redirect_url';
// getAccessToken(authCode).then(token => {
//   getLastPlayedSong(token).then(song => console.log(song));
// });