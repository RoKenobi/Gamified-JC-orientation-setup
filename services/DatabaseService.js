import secrets from '../secrets.json' with { type: 'json' };
const baseURL = "https://sc2006-rin.documents.azure.com:443/";
const databaseID = "SC2006";
const keyType = "master";
const ver = "1.0"

let time = new Date().toUTCString();
let headers = {
    "x-ms-version": "2018-12-31",
    "Content-Type": "application/query+json",
    "x-ms-date": time
}

/**
 * Generate header for authorization
 * @param {string} verb 
 * @param {string} resourceType 
 * @param {string} resourceLink 
 * @param {string} date 
 * @returns authorization Header
 * @author @Rin-chan
 */
function authorization(verb, resourceType, resourceLink, date) {
    let payload = `${verb}\n${resourceType}\n${resourceLink}\n${date}\n\n`;
    let decodedMasterKey = CryptoJS.enc.Base64.parse(secrets.CosmosDB_Key);
    let hashed = CryptoJS.HmacSHA256(payload, decodedMasterKey);
    let sig = hashed.toString(CryptoJS.enc.Base64);
    let headerValue = encodeURIComponent(`type=${keyType}&ver=${ver}&sig=${sig}`);
    return headerValue;
}

/**
 * Get all Database from account
 * @returns list of database
 * @author @Rin-chan
 */
/** Testing
export async function getAllDatabases() {
    let verb = "GET";
    let resourceType = "dbs";
    let resourceLink = "";
    headers["authorization"] = authorization(verb.toLowerCase(), resourceType, resourceLink, time.toLowerCase());
    
    let url = baseURL + "dbs";

    return fetch(url, {
        method: verb,
        headers: headers
    })
    .then(res => res.json());
}
*/

/**
 * Get database details
 * @returns database
 * @author @Rin-chan
 */
export async function getDatabase() {
    let verb = "GET";
    let resourceType = "dbs";
    let resourceLink = "dbs/" + databaseID;
    headers["authorization"] = authorization(verb.toLowerCase(), resourceType, resourceLink, time.toLowerCase());
    
    let url = baseURL + resourceLink;

    return fetch(url, {
        method: verb,
        headers: headers
    })
    .then(res => res.json());
}

/**
 * Get all containers in database
 * @returns list of containers
 * @author @Rin-chan
 */
/** Testing
export async function getAllContainers() {
    let verb = "GET";
    let resourceType = "colls";
    let resourceLink = "dbs/" + databaseID;
    headers["authorization"] = authorization(verb.toLowerCase(), resourceType, resourceLink, time.toLowerCase());
    
    let url = baseURL + resourceLink + "/" + resourceType;

    return fetch(url, {
        method: verb,
        headers: headers
    })
    .then(res => res.json());
}
*/

/**
 * Get container details
 * @returns container
 * @author @Rin-chan
 */
export async function getContainer() {
    let verb = "GET";
    let resourceType = "colls";
    let resourceLink = "dbs/" + databaseID + "/colls/" + containerID;
    headers["authorization"] = authorization(verb.toLowerCase(), resourceType, resourceLink, time.toLowerCase());
    
    let url = baseURL + resourceLink;

    return fetch(url, {
        method: verb,
        headers: headers
    })
    .then(res => res.json());
}

/**
 * Get container by ID
 * @param {string} containerID 
 * @returns container
 * @author @Rin-chan
 */
export async function getAllDocuments(containerID) {
    let verb = "GET";
    let resourceType = "docs";
    let resourceLink = "dbs/" + databaseID + "/colls/" + containerID;
    headers["authorization"] = authorization(verb.toLowerCase(), resourceType, resourceLink, time.toLowerCase());
    
    let url = baseURL + resourceLink + "/" + resourceType;

    return fetch(url, {
        method: verb,
        headers: headers
    })
    .then(res => res.json());
}

/**
 * Get document by container id and document id
 * @param {string} containerID 
 * @param {string} id 
 * @returns document
 * @author @Rin-chan
 */
export async function getDocument(containerID, id) {
    let verb = "GET";
    let resourceType = "docs";
    let resourceLink = "dbs/" + databaseID + "/colls/" + containerID + "/docs/" + id;
    headers["authorization"] = authorization(verb.toLowerCase(), resourceType, resourceLink, time.toLowerCase());
    headers["x-ms-documentdb-partitionkey"] = `["${id}"]`;
    
    let url = baseURL + resourceLink;

    return fetch(url, {
        method: verb,
        headers: headers
    })
    .then(res => res.json());
}

/**
 * Create document
 * @param {string} containerID 
 * @param {string} id 
 * @param {string} body 
 * @returns response
 * @author @Rin-chan
 */
export async function createDocument(containerID, id, body) {
    let verb = "POST";
    let resourceType = "docs";
    let resourceLink = "dbs/" + databaseID + "/colls/" + containerID;
    headers["authorization"] = authorization(verb.toLowerCase(), resourceType, resourceLink, time.toLowerCase());
    headers["x-ms-documentdb-partitionkey"] = `["${id}"]`;
    headers["Content-Type"] = "application/json";
    headers["Accept"] = "*/*";

    let url = baseURL + resourceLink + "/" + resourceType;

    return fetch(url, {
        method: verb,
        headers: headers,
        body: JSON.stringify(body)
    }).then(res => res.json());
}

/**
 * Replace document by container id and document id
 * @param {string} containerID 
 * @param {string} id 
 * @param {string} body 
 * @returns response
 * @author @Rin-chan
 */
export async function replaceDocument(containerID, id, body) {
    let verb = "PUT";
    let resourceType = "docs";
    let resourceLink = "dbs/" + databaseID + "/colls/" + containerID + "/docs/" + id;
    headers["authorization"] = authorization(verb.toLowerCase(), resourceType, resourceLink, time.toLowerCase());
    headers["x-ms-documentdb-partitionkey"] = `["${id}"]`;

    let url = baseURL + resourceLink;

    return fetch(url, {
        method: verb,
        headers: headers,
        body: JSON.stringify(body)
    }).then(res => res.json());
}

/**
 * Patch document by container id and document id
 * @param {string} containerID 
 * @param {string} id 
 * @param {string} body 
 * @returns response
 * @author @Rin-chan
 */
export async function patchDocument(containerID, id, body) {
    let verb = "PATCH";
    let resourceType = "docs";
    let resourceLink = "dbs/" + databaseID + "/colls/" + containerID + "/docs/" + id;
    headers["authorization"] = authorization(verb.toLowerCase(), resourceType, resourceLink, time.toLowerCase());
    headers["x-ms-documentdb-partitionkey"] = `["${id}"]`;

    let url = baseURL + resourceLink;

    return fetch(url, {
        method: verb,
        headers: headers,
        body: JSON.stringify(body)
    }).then(res => res.json());
}

/**
 * Delete document by container id and document id
 * @param {string} containerID 
 * @param {string} id 
 * @author @Rin-chan
 */
export async function deleteDocument(containerID, id) {
    let verb = "DELETE";
    let resourceType = "docs";
    let resourceLink = "dbs/" + databaseID + "/colls/" + containerID + "/docs/" + id;
    headers["authorization"] = authorization(verb.toLowerCase(), resourceType, resourceLink, time.toLowerCase());
    headers["x-ms-documentdb-partitionkey"] = `["${id}"]`;

    let url = baseURL + resourceLink;

    // It returns 204 No Content
    fetch(url, {
        method: verb,
        headers: headers
    });
}