const authorize = require('./google-oauth-env.js');
const { google } = require('googleapis');
const fs = require('fs');

const SCOPES = ['https://www.googleapis.com/auth/youtube.upload'];

const auth = authorize(SCOPES);
uploadVideo(auth);

function uploadVideo(auth) {
  const service = google.youtube('v3')
  service.videos.insert({
    auth: auth,
    part: 'snippet,status',
    requestBody: {
      snippet: {
        title: 'gg',
        description: 'gg'
      },
      status: {
        privacyStatus: "private"
      },
    },
    media: {
      body: fs.createReadStream('./video.mp4'),
    },
  }, function(err, response) {
    if (err) {
      console.log('The API returned an error: ' + err);
      return;
    }
    console.log(response.data)
    console.log('Video uploaded')
  });
};