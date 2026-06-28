const router = require('express').Router();
const ctrl   = require('../controllers/playerController');

router.post('/',      ctrl.createPlayer);
router.get('/',       ctrl.getAllPlayers);
router.get('/:id',    ctrl.getPlayerById);
router.put('/:id',    ctrl.updatePlayer);
router.delete('/:id', ctrl.deletePlayer);

module.exports = router;