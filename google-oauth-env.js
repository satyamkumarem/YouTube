const fs = require('fs');
const readline = require('readline');
const { google } = require('googleapis');
const OAuth2 = google.auth.OAuth2;

module.exports = function authorize(scope) {
  const ccru = process.env['CREDENTIALS-CLIENT-REDIRECT-URIS']
  const cci = process.env['CREDENTIALS-CLIENT-ID']
  const ccs = process.env['CREDENTIALS-CLIENT-SECRET']
  var auth = new OAuth2(cci, ccs, ccru);

  if (!process.env['GOOGLEAPIS-OAUTH-TOKEN']) {
    getNewToken(auth, scope);
  } else {
    auth.credentials = JSON.parse(process.env['GOOGLEAPIS-OAUTH-TOKEN']);
    return auth
  };
};

function getNewToken(auth, scope) {
  const authUrl = auth.generateAuthUrl({
    access_type: 'offline',
    scope: scope
  });
  console.log('Authorize this app by visiting this url: ', authUrl);
  var rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  rl.question('Enter the code from that page here: ', function(code) {
    rl.close();
    auth.getToken(code, function(err, token) {
      if (err) {
        console.log('Error while trying to retrieve access token', err);
        return;
      }
      auth.credentials = token;
      storeToken(token);
      return auth
    });
  });
};

function storeToken(TOKEN) {
  fs.writeFile('./token.txt', JSON.stringify(TOKEN), (err) => {
    if (err) throw err;
    console.log({"GOOGLEAPIS-OAUTH-TOKEN":TOKEN});
  });
};