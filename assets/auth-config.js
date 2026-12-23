// PalmModding GitHub OAuth configuration
// SETUP (site owner):
// 1. GitHub > PalmModding org > Settings > Developer settings > OAuth Apps > New OAuth App.
// 2. Homepage URL: https://palmmodding.github.io/
// 3. Authorization callback URL: https://palmmodding.github.io/auth-callback.html
// 4. Copy the Client ID into clientId below. NEVER put the Client Secret in this repo:
//    GitHub Pages is static, so exchanging the code for a token requires a small backend
//    (e.g. a Cloudflare Worker / serverless function) that holds the secret.
// 5. Deploy that backend and set tokenExchangeUrl to its HTTPS endpoint. It should accept
//    POST {code, redirectUri} and return {access_token} or a session, using the secret server-side.
window.PALMMODDING_AUTH = {
  clientId: "YOUR_GITHUB_OAUTH_CLIENT_ID",
  redirectUri: "https://palmmodding.github.io/auth-callback.html",
  scopes: "read:user user:email",
  tokenExchangeUrl: "YOUR_BACKEND_TOKEN_EXCHANGE_URL"
};
function palmAuthConfigured(){var c=window.PALMMODDING_AUTH;return c.clientId && c.clientId.indexOf("YOUR_")!==0;}
function startGitHubLogin(){
  var c=window.PALMMODDING_AUTH, msg=document.getElementById("auth-status");
  if(!palmAuthConfigured()){ if(msg){msg.textContent="GitHub login is not configured yet: the site owner must create a GitHub OAuth App and add its Client ID in assets/auth-config.js (see setup instructions on this page).";} return; }
  var state=(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now())+Math.random();
  sessionStorage.setItem("palm_oauth_state",state);
  var u=new URL("https://github.com/login/oauth/authorize");
  u.searchParams.set("client_id",c.clientId);
  u.searchParams.set("redirect_uri",c.redirectUri);
  u.searchParams.set("scope",c.scopes);
  u.searchParams.set("state",state);
  location.href=u.toString();
}
async function handleGitHubCallback(){
  var el=document.getElementById("auth-status"); var q=new URLSearchParams(location.search);
  var code=q.get("code"), state=q.get("state"), err=q.get("error_description")||q.get("error");
  if(err){el.textContent="GitHub sign-in was cancelled or failed: "+err;return;}
  if(!code){el.textContent="No authorization code was returned by GitHub. Start again from the Log in page.";return;}
  if(state!==sessionStorage.getItem("palm_oauth_state")){el.textContent="Sign-in state check failed. Please start again from the Log in page.";return;}
  sessionStorage.removeItem("palm_oauth_state");
  var c=window.PALMMODDING_AUTH;
  if(!c.tokenExchangeUrl||c.tokenExchangeUrl.indexOf("YOUR_")===0){
    el.textContent="GitHub authorization succeeded, but token exchange is not configured yet. The site owner must deploy a backend that holds the OAuth Client Secret and set tokenExchangeUrl in assets/auth-config.js. No login session was created.";
    return;
  }
  el.textContent="Completing sign-in…";
  try{
    var r=await fetch(c.tokenExchangeUrl,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({code:code,redirectUri:c.redirectUri})});
    if(!r.ok) throw new Error("Token exchange failed ("+r.status+")");
    var data=await r.json();
    if(data.access_token){
      var u=await fetch("https://api.github.com/user",{headers:{Authorization:"Bearer "+data.access_token,Accept:"application/vnd.github+json"}});
      var user=await u.json();
      sessionStorage.setItem("palm_github_user",JSON.stringify({login:user.login,avatar_url:user.avatar_url,html_url:user.html_url}));
      el.innerHTML="Signed in as <strong>@"+user.login+"</strong>. <a href='index.html'>Continue to PalmModding →</a>";
    } else { el.textContent="Sign-in completed by the backend. Continue to the home page."; }
  }catch(e){ el.textContent="Could not complete sign-in: "+e.message; }
}
