const db = require('../config/db');

async function sf_create_post(body) {
    const {user_id, content} = body;
    let sql = `INSERT INTO posts (user_id, content, created_at VALUES (?,?,?)`;
    const [result] = db.query(sql, [user_id, content, null])
    return result;
}

async function sf_update_post(body) {
    const { user_id, content } = body;
    let sql = `UPDATE posts SET user_id = ?, content = ? WHERE id = ?`;
    const [result] = await db.query(sql, [user_id, content, id]);
    return result;
}

module.exports = {
    sf_create_post,
    sf_update_post
}

