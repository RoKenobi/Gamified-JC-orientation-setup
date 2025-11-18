/**
 * Hashing text
 * @param {string} plainText 
 * @returns base64
 * @author @Rin-chan
 */
export function hashPassword(plainText) {
    return CryptoJS.SHA256(plainText).toString(CryptoJS.enc.Base64);
}

/**
 * Check if two text are the same
 * @param {string} databaseText 
 * @param {string} plainText 
 * @returns {boolean}
 * @author @Rin-chan
 */
export function matchPassword(databaseText, plainText) {
    const hashedText = hashPassword(plainText);
    return databaseText == hashedText
}