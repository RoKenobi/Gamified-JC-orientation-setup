/**
 * Generate a hashID using username and azureID
 * @param {string} username 
 * @param {string} rid 
 * @returns base64 hash
 * @author @Rin-chan
 */
function hashID(username, rid) {
    return CryptoJS.SHA256(username + rid)
}

/**
 * Get all session cookie associated with this webpage
 * @returns list of cookies in browser
 * @author @Rin-chan
 */
export function getSessionCookie() {
    return document.cookie;
}

/**
 * Set session cookie for the session and the username
 * @param {string} username 
 * @param {string} rid 
 * @author @Rin-chan
 */
export function setSessionCookie(username, rid) {
    const d = new Date();
    d.setTime(d.getTime() + (1*24*60*60*1000));
    let expires = "expires="+ d.toUTCString();
    
    let sessionID = hashID(username, rid).toString(CryptoJS.enc.Base64);

    document.cookie = `sessionID=${sessionID}; expires=${expires}; path=/`;
    document.cookie = `username=${username}; expires=${expires}; path=/`;
}

/**
 * Clear all session cookie on this website
 * @author @Rin-chan
 */
export function clearSessionCookie() {
  const d = new Date();
  d.setTime(d.getTime());
  let expires = "expires="+ d.toUTCString();
  document.cookie = `sessionID=${null}; expires=${expires}; path=/`;
  document.cookie = `username=${null}; expires=${expires}; path=/`;
}

/**
 * Get cookie value based on key
 * @param {string} cname 
 * @returns value or empty string
 * @author @Rin-chan
 */
export function getCookieValue(cname) {
    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for(let i = 0; i <ca.length; i++) {
      let c = ca[i];
      while (c.charAt(0) == ' ') {
        c = c.substring(1);
      }
      if (c.indexOf(name) == 0) {
        return c.substring(name.length, c.length);
      }
    }
    return "";
}

/**
 * Check if session is valid by checking whether if the values matches the database
 * @param {string} username 
 * @param {string} rid 
 * @returns {boolean}
 * @author @Rin-chan
 */
export function checkValidSessionCookie(username, rid) {
    let sessionIDCookie = getCookieValue("sessionID");
    if (sessionIDCookie == null) return false;
    return (sessionIDCookie == hashID(username, rid).toString(CryptoJS.enc.Base64));
}