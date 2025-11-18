import { getAllDocuments, getDocument, createDocument, replaceDocument, patchDocument, deleteDocument } from "./DatabaseService.js";
import Bookmark from '../models/Bookmark.js';

const containerID = "Player";

const stdBody = {
    "id": null,
    "name": null,
    "password": null,
    "gender": null,
    "bookmarkSchools": null
}

const patchBody = {
    "operations": [
        {
            "op": "set",
            "path": null,
            "value": null
        }
    ]
}

/**
 * Get all players
 * @returns list of players
 * @author @Rin-chan
 */
export async function getAllPlayers() {
    return (await getAllDocuments(containerID)).Documents;
}

/**
 * Get player by id
 * @param {string} id 
 * @returns player
 * @author @Rin-chan
 */
export async function getPlayer(id) {
    return await getDocument(containerID, id);
}

/**
 * Create player
 * @param {string} id 
 * @param {string} name 
 * @param {string}| password 
 * @param {string} gender 
 * @param {Array<Bookmark>} bookmarkSchools 
 * @returns response
 * @author @Rin-chan
 */
export async function createPlayer(id, name, password, gender, bookmarkSchools) {
    let player = stdBody;
    player.id = id;
    player.name = name;
    player.password = password;
    player.gender = gender;
    player.bookmarkSchools = bookmarkSchools;

    return await createDocument(containerID, id, player);
}

/**
 * Replace player information
 * @param {string} id 
 * @param {string} name 
 * @param {string} password 
 * @param {string} gender 
 * @param {string} bookmarkSchools 
 * @returns response
 * @author @Rin-chan
 */
export async function replacePlayer(id, name, password, gender, bookmarkSchools) {
    let player = stdBody;
    player.id = id;
    player.name = name;
    player.password = password;
    player.gender = gender;
    player.bookmarkSchools = bookmarkSchools;

    return await replaceDocument(containerID, id, player);
}

/**
 * Patch player with specific key values
 * @param {string} id 
 * @param {string} path 
 * @param {string} value 
 * @returns response
 * @author @Rin-chan
 */
export async function patchPlayer(id, path, value) {
    let player = patchBody;
    player.operations[0].path = path;
    player.operations[0].value = value;

    return await patchDocument(containerID, id, player);
}

/**
 * Delete player by id
 * @param {string} id 
 * @returns null
 * @author @Rin-chan
 */
export async function deletePlayer(id) {
    return await deleteDocument(containerID, id);
}