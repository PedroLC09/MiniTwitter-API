const express = require('express');
const router = express.Router();
const {cadastrarPost, atualizarPost} = require('../controllers/posts.controller');

router.get('/get', (req,res) => {
    res.send(req.body)
})

router.post('/post', cadastrarPost);
router.put('/post/:id', atualizarPost);

module.exports = router;