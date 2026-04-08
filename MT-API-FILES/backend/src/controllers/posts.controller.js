const {sf_create_post, sf_update_post} = require('../models/posts.model.js')

function cadastrarPost(req, res) {
    let body = req.body;
    sf_create_post(body);
    res.send('Post cadastrado');
}